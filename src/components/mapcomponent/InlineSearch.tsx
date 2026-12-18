import HistoryIcon from '@mui/icons-material/History';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SearchIcon from '@mui/icons-material/Search';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Collapse,
  Divider,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import type { GeocodeResponse, GeocodedLocation } from '../../types/dashboard';

interface InlineSearchProps {
  handleSearch: (event: React.FormEvent) => void;
  setSearchQuery: (query: string) => void;
  onLocationSelect?: (location: [number, number], type?: string) => void;
  onSearchTrigger?: (location: [number, number]) => void;
  expanded?: boolean;
  onToggleExpanded?: () => void;
  variant?: 'sidebar' | 'navbar';
}

const SEARCH_HISTORY_KEY = 'caelus_search_history';

export const InlineSearch = memo(({
  handleSearch,
  setSearchQuery,
  onLocationSelect,
  onSearchTrigger,
  expanded = false,
  onToggleExpanded,
  variant = 'sidebar'
}: InlineSearchProps) => {
  const [selectedLocation, setSelectedLocation] = useState<GeocodedLocation | null>(null);
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<GeocodedLocation[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchHistory, setSearchHistory] = useState<GeocodedLocation[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    const handleFocusSearch = () => {
      if (onToggleExpanded && !expanded) {
        onToggleExpanded();
      }
      window.setTimeout(() => {
        const input = containerRef.current?.querySelector('input');
        if (input) {
          input.focus();
          input.select();
        }
      }, 50);
    };

    window.addEventListener('caelus:focusSearch', handleFocusSearch as EventListener);
    return () => window.removeEventListener('caelus:focusSearch', handleFocusSearch as EventListener);
  }, [expanded, onToggleExpanded]);

  useEffect(() => {
    try {
      const history = localStorage.getItem(SEARCH_HISTORY_KEY);
      if (history) {
        setSearchHistory(JSON.parse(history));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveToHistory = useCallback((location: GeocodedLocation) => {
    setSearchHistory((prev) => {
      const newHistory = [location, ...prev.filter((h) => h.address !== location.address)].slice(0, 5);
      try {
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
      } catch {
        // Ignore storage errors
      }
      return newHistory;
    });
  }, []);

  const geocodeSearch = async (
    searchQuery: string,
    limit: number = 5,
    autocomplete: boolean = true
  ): Promise<GeocodeResponse> => {
    const apiUrl = 'https://data.geopf.fr/geocodage/search';
    const params = new URLSearchParams({
      q: searchQuery,
      limit: limit.toString(),
      autocomplete: autocomplete.toString()
    });

    const response = await fetch(`${apiUrl}?${params}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    const transformedResults: GeocodedLocation[] = [];
    for (const feature of data.features || []) {
      const geometry = feature.geometry || {};
      const properties = feature.properties || {};
      const coordinates = geometry.coordinates || [];

      if (coordinates.length >= 2) {
        transformedResults.push({
          address: properties.label || '',
          name: properties.name || '',
          city: properties.city || '',
          postcode: properties.postcode || '',
          context: properties.context || '',
          type: properties.type || '',
          importance: properties.importance || 0,
          lat: coordinates[1],
          lng: coordinates[0],
          score: properties.score || 1.0,
          bbox: geometry.bbox || []
        });
      }
    }

    return {
      results: transformedResults,
      query: searchQuery,
      count: transformedResults.length,
      api_source: 'geoplateforme'
    };
  };

  const handleGeocodeSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await geocodeSearch(searchQuery, 5, true);
      setResults(response.results);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInputChange = useCallback((newInputValue: string) => {
    setQuery(newInputValue);

    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
    }

    if (newInputValue.length >= 3) {
      debounceRef.current = window.setTimeout(() => {
        handleGeocodeSearch(newInputValue);
      }, 300);
    } else if (newInputValue.length === 0) {
      setResults([]);
    }
  }, [handleGeocodeSearch]);

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleLocationSelect = useCallback((location: GeocodedLocation) => {
    setSelectedLocation(location);
    setQuery(location.address || location.name || '');
    setSearchQuery(location.address || location.name || '');
    setResults([]);
    saveToHistory(location);

    const coordinates: [number, number] = [location.lng, location.lat];
    onLocationSelect?.(coordinates, location.type);
    onSearchTrigger?.(coordinates);
    handleSearch?.(undefined as unknown as React.FormEvent);
  }, [onLocationSelect, onSearchTrigger, handleSearch, saveToHistory, setSearchQuery]);

  const handleSearchWithCriteria = (event?: React.FormEvent) => {
    if (event) {
      event.preventDefault();
    }

    if (selectedLocation && selectedLocation.lat && selectedLocation.lng) {
      const newLocation: [number, number] = [selectedLocation.lng, selectedLocation.lat];
      onLocationSelect?.(newLocation, selectedLocation.type);
      onSearchTrigger?.(newLocation);
      handleSearch?.(event as React.FormEvent);
    }
  };

  return (
      <Box ref={containerRef} className="tour-search" sx={{ width: variant === 'navbar' ? { xs: '100%', sm: 400 } : '100%' }}>
        {variant === 'sidebar' && (
          <Box
            sx={{
              p: 1.5,
              borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
            onClick={onToggleExpanded}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <SearchIcon sx={{ fontSize: 16, color: '#6366f1' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                Rechercher
              </Typography>
            </Box>
            {onToggleExpanded && (
              <IconButton size="small" onClick={(e) => { e.stopPropagation(); onToggleExpanded(); }}>
                {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </IconButton>
            )}
          </Box>
        )}

        <Collapse in={variant === 'navbar' ? true : expanded} timeout="auto" unmountOnExit>
          <Box sx={{ p: variant === 'navbar' ? 0 : 1.5 }}>
            <Box sx={{ mb: variant === 'navbar' ? 0 : 2 }}>
              <Autocomplete
                freeSolo
                options={results}
                getOptionLabel={(option) => {
                  if (typeof option === 'string') return option;
                  return option.address || option.name;
                }}
                renderOption={(props, option) => {
                  const { key, ...otherProps } = props;
                  return (
                    <Box key={key} component="li" {...otherProps} sx={{ cursor: 'pointer' }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, py: 0.5 }}>
                        <LocationOnIcon sx={{ fontSize: 14, color: '#64748b', mt: 0.5 }} />
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '12px', wordBreak: 'break-word', color: '#0f172a' }}>
                            {option.address}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b', display: 'block', fontSize: '10.5px' }}>
                            {option.city} {option.postcode ? `• ${option.postcode}` : ''}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Entrez une localisation"
                    size="small"
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <InputAdornment position="start">
                          {loading ? (
                            <CircularProgress size={16} />
                          ) : (
                            <SearchIcon sx={{ color: '#64748b', fontSize: 17 }} />
                          )}
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                        fontSize: '13.5px',
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        '& fieldset': {
                          borderColor: 'rgba(203, 213, 225, 0.9)',
                        },
                        '&:hover fieldset': {
                          borderColor: '#94a3b8',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#6366f1',
                          borderWidth: '1.5px',
                        },
                      },
                      '& input::placeholder': {
                        color: '#94a3b8',
                        opacity: 1,
                      },
                    }}
                  />
                )}
                onInputChange={(_, newInputValue) => handleInputChange(newInputValue)}
                onChange={(_, value) => {
                  if (typeof value === 'object' && value !== null) {
                    handleLocationSelect(value);
                  } else if (value === null) {
                    setSelectedLocation(null);
                    setQuery('');
                    setResults([]);
                  }
                }}
                loading={loading}
                noOptionsText={query ? 'Aucune localisation trouvée' : 'Tapez pour rechercher (ex: Avignon)'}
                filterOptions={(options) => options}
                value={selectedLocation}
              />
            </Box>

            {variant === 'sidebar' && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  type="button"
                  variant="contained"
                  size="small"
                  disabled={!selectedLocation}
                  onClick={handleSearchWithCriteria}
                  sx={{ fontSize: '11px', px: 2, py: 0.5 }}
                >
                  Rechercher
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedLocation(null);
                  }}
                  disabled={!selectedLocation}
                  sx={{ fontSize: '11px', px: 2, py: 0.5 }}
                >
                  Effacer
                </Button>
              </Box>
            )}
          </Box>
        </Collapse>

        {variant === 'sidebar' && expanded && searchHistory.length > 0 && (
          <>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ p: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <HistoryIcon sx={{ fontSize: 14, mr: 1, color: '#64748b' }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#1e293b' }}>
                  Récentes
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                {searchHistory.slice(0, 3).map((location, index) => (
                  <Box
                    key={index}
                    sx={{
                      p: 0.5,
                      borderRadius: 1,
                      cursor: 'pointer',
                      backgroundColor: 'rgba(248, 250, 252, 0.8)',
                      '&:hover': { backgroundColor: 'rgba(248, 250, 252, 1)' }
                    }}
                    onClick={() => handleLocationSelect(location)}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 500, display: 'block' }}>
                      {location.address}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {location.city}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </>
        )}
      </Box>
      );
});

      export default InlineSearch;
