# Caelus — Datacenter Siting & Multi-Risk GIS Platform (Public Demo)

> Interactive geospatial feasibility dashboard for evaluating datacenter sites across France—combining **BRGM Georisques** hazard layers, **infrastructure proximity**, and **parcel-level risk analysis**.

**Live Demo:** https://mahdi-abd-rahmen-madi.github.io/caelus-demo/

[![Deploy to GitHub Pages](https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo/actions/workflows/deploy-pages.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19-61dafb)
![MapLibre GL](https://img.shields.io/badge/MapLibre_GL-4.5-396cb0)

> **Note on Scope:** This public repository hosts the **standalone interactive frontend demo** using sanitized Avignon sample data and a mock API/tile layer. The production **Django/DRF + PostGIS backend**, **Go vector tile server**, **Celery processing pipelines**, and **proprietary scoring models** remain private.

---

## Full System Architecture *(Production Design)*

```mermaid
flowchart LR
  User["Analyst / Browser"] --> UI["React 19 + MapLibre GL + MUI"]
  UI -->|"Vector Tiles"| TileServer["Go Vector Tile Server"]
  UI -->|"WMS Risk Layers"| BRGM["BRGM Georisques WMS (Seismic / Flood / Soil / Industrial)"]
  UI -->|"REST API"| API["Django / DRF Backend"]
  API --> DB["PostgreSQL / PostGIS (Materialized Views)"]
  API --> Queue["Celery Workers (Async Risk & Parcel Pipelines)"]
  Caddy["Caddy Reverse Proxy (Docker Compose)"] --> UI & TileServer & API
```

---

## Capabilities Demonstrated

- **Multi-Hazard GIS Layer Engine:** Unified `BRGMWMSLayer` integration across seismic (`SIS_INTENSITE`, `PPRN_SEISME`), flood (`SUP_INOND`, `PPRN_PERIMETRE_INOND`), ground stability (`ALEARG`, `MVT_LOCALISE`, `CAVITE_LOCALISEE`), and industrial/polluted sites (`INSTALLATIONS_CLASSEES_SIMPLIFIE`, `CANALISATIONS`, `SSP_*`).
- **Datacenter Feasibility & Siting:** Vacant parcel screening, power/transport infrastructure proximity (railways, Enedis), PLU urban zoning, and multi-risk overlays.
- **High-Performance Tile & Query Pipeline *(Private Backend)*:** Pre-aggregated PostGIS materialized views, Python EDIGEO/parcelle ETL, and a custom Go vector tile server behind Caddy.

---

## Tech Stack

- **Public Demo:** TypeScript, React 19, MapLibre GL, Material-UI, i18next, Vite
- **Full Production Stack:** Django / DRF, Celery, PostgreSQL / PostGIS, Go (Vector Tiles), Python ETL, Docker, Caddy

---

## Local Development

```bash
pnpm install
pnpm run dev:demo
```

Open `http://localhost:3001` (or see [README-demo.md](README-demo.md) for demo configuration details).
