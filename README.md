# Caelus — Datacenter Siting & Multi-Risk GIS Platform (Public Demo)

> Interactive geospatial feasibility dashboard for evaluating datacenter sites in France—combining **BRGM Georisques** hazard layers, **power & rail infrastructure proximity**, and **parcel-level risk analysis**.

**Live Demo:** https://mahdi-abd-rahmen-madi.github.io/caelus-demo/

[![Deploy to GitHub Pages](https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo/actions/workflows/deploy-pages.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19-61dafb)
![MapLibre GL](https://img.shields.io/badge/MapLibre_GL-4.5-396cb0)

> **Why a Public Demo Repo?** Evaluating datacenter sites requires combining multi-hazard geological data with sensitive grid/parcel constraints. This repository hosts the **standalone interactive frontend** using sanitized Avignon sample data and a mocked API/tile layer, while keeping the production **Django/DRF + PostGIS backend**, **Go vector tile server**, **Celery pipelines**, and **proprietary scoring weights** private.

---

## Full System Architecture *(Production Design)*

```mermaid
flowchart LR
  User["Analyst / Browser"] --> UI["React 19 + MapLibre GL + MUI"]
  UI -->|"Vector Tiles (MVT + Zstd)"| TileServer["Go Vector Tile Server"]
  UI -->|"WMS Risk Layers"| BRGM["BRGM Georisques WMS (Seismic / Flood / Soil / Industrial)"]
  UI -->|"REST API"| API["Django / DRF Backend"]
  API --> DB["PostgreSQL / PostGIS (Materialized Views)"]
  API --> Queue["Celery Workers (Async Risk & Parcel Pipelines)"]
  Caddy["Caddy Reverse Proxy (Docker Compose)"] --> UI & TileServer & API
```

---

## Demo vs. Production Scope

| Capability | Public Demo (`caelus-demo`) | Production Stack *(Private)* |
|---|---|---|
| **Interactive Map & Layer Engine** | MapLibre GL + direct BRGM WMS + Avignon parcels | MapLibre GL + custom Go MVT server + nationwide parcels |
| **Hazard & Risk Overlays** | Seismic, Flood, Soil (`ALEARG`), Industrial (`ICPE`, `SSP`), Nuclear | Full BRGM Georisques + automated background PDF risk reports |
| **Infrastructure & Siting** | Railways, Enedis, RTE, PLU zoning, measurement & buffer tools | Multi-criteria datacenter feasibility scoring & polygon analysis |
| **Backend & Data Pipeline** | Mock API interceptor + Vite mock tile server | Django/DRF, PostgreSQL/PostGIS materialized views, Celery, Python EDIGEO ETL |

---

## Engineering Highlights

- **Centralized BRGM WMS Engine (`src/utils/brgmWMSLayer.tsx`):** Manages multiple BRGM endpoints, CRS/SRS negotiation, preconnection hints, and clean layer lifecycle.
- **Performance-First Frontend:** Route-level `React.lazy` code splitting, manual Vite vendor/MapLibre/MUI/Geo chunks, `zstd-wasm` vector-tile decoding, `proj4` coordinate transforms, and Web Vitals telemetry.
- **Bilingual UI:** Full English/French localization via `i18next`.

---

## Local Development

```bash
pnpm install
pnpm run dev:demo
```

Open `http://localhost:3001` (or see [README-demo.md](README-demo.md) for demo configuration details).


---

## Author

Built by **Mahdi M.** — connect on [LinkedIn](https://www.linkedin.com/in/mahdi-m-a835a0188/) or explore the code on [GitHub](https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo).
