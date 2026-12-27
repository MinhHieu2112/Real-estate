<div align="center">
  <div>
    <img src="https://img.shields.io/badge/-Next.js_16-black?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/-NestJS_11-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
    <img src="https://img.shields.io/badge/-TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS_3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <br />
    <img src="https://img.shields.io/badge/-Amazon_Cognito-DD344C?style=for-the-badge&logo=amazonaws&logoColor=white" alt="Amazon Cognito" />
    <img src="https://img.shields.io/badge/-Prisma_7_%26_PostGIS-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma & PostGIS" />
    <img src="https://img.shields.io/badge/-Amazon_Location_Service-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="Amazon Location Service" />
    <img src="https://img.shields.io/badge/-Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />
    <br />
    <img src="https://img.shields.io/badge/-AWS_EC2_%26_RDS-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS" />
    <img src="https://img.shields.io/badge/-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
    <img src="https://img.shields.io/badge/-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions" />
    <img src="https://img.shields.io/badge/-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </div>

  <h1 align="center">Rentiful | Full-Stack Real Estate Rental Platform</h1>

  <p align="center">
    End-to-end property discovery, geospatial map search, real-time messaging, and digital lease signing built on a decoupled Vercel &amp; AWS VPC cloud architecture.
  </p>
</div>

## <a name="table">Table of Contents</a>

1. [Introduction](#introduction)
2. [System Architecture & Cloud Infrastructure](#architecture)
3. [Tech Stack](#tech-stack)
4. [Key Features](#features)
5. [Quick Start](#quick-start)
6. [CI/CD Deployment Pipeline](#cicd)
7. [Author](#author)

---

## <a name="introduction">Introduction</a>

**Rentiful** is a full-stack real estate rental platform designed as a `pnpm` monorepo connecting **Tenants** and **Property Managers** across the complete leasing lifecycle. From geospatial property discovery and rental applications to real-time messaging, automated PDF contract generation with digital signatures, and payment tracking, Rentiful streamlines every step of residential renting.

Built around a **decoupled hybrid cloud architecture**, the interactive Next.js frontend is served globally via Vercel while the containerized NestJS API, WebSocket gateways, and PostGIS-enabled PostgreSQL database run inside a segmented AWS VPC with automated HTTPS reverse proxying.

---

## <a name="architecture">System Architecture & Cloud Infrastructure</a>

<img src="Document/rentiful-architecture.png" alt="Rentiful Architecture" />

Rentiful separates the client-facing web application from the core backend services and managed AWS infrastructure inside a VPC:

* **Frontend Delivery (Vercel):** The Next.js 16 application is hosted on Vercel over HTTPS, handling authentication UI via AWS Amplify, interactive MapLibre GL maps, Redux Toolkit (RTK Query) state management, and real-time Socket.IO clients.
* **Authentication Layer (AWS Amplify & Amazon Cognito):** Users authenticate directly with **Amazon Cognito** via Amplify and receive JWTs verified on the NestJS backend with `aws-jwt-verify` for role-based access control (`Tenant` / `Manager`).
* **Public Subnet (DuckDNS + Caddy + EC2):**
  * **DuckDNS** maps a dynamic domain to the EC2 public IP.
  * **Caddy** terminates HTTPS traffic on port `443`, handles automatic TLS certificate issuance/renewal, and reverse-proxies requests to the **NestJS** container running on port `8080`.
* **Private Subnet (Amazon RDS):** **PostgreSQL with PostGIS** runs isolated in a private subnet to store relational entities and geospatial `geography` coordinates safely away from public internet exposure.
* **Compute, Storage & Messaging Services:**
  * **Amazon S3:** Stores optimized property photos and PDF lease contracts, serving sensitive agreements securely via short-lived presigned URLs.
  * **Amazon Location Service:** Powers place autocomplete, geocoding (`GeoPlaces`), routing/directions (`GeoRoutes`), and interactive map rendering.
  * **SMTP Service (Nodemailer):** Sends automated transactional emails for application updates, contract workflows, and payment notifications.
* **Security & Observability:** Managed via **AWS IAM**, **AWS Secrets Manager**, **Security Groups**, and **AWS CloudWatch** monitoring.

### Request Flow

1. Client accesses the Next.js frontend hosted on **Vercel**.
2. Frontend authenticates via **AWS Amplify / Amazon Cognito** and receives a JWT.
3. Frontend sends authenticated API requests to the **DuckDNS** domain.
4. **DuckDNS** resolves the domain to the **EC2** instance's public IP.
5. **Caddy** accepts HTTPS on port `443`, auto-issues/renews TLS certificates, and reverse-proxies traffic to **NestJS** on port `8080`.
6. Backend reads and writes relational and geospatial data on **Amazon RDS** in the private subnet.
7. Backend uploads images/contracts and generates presigned URLs via **Amazon S3**.
8. Backend queries **Amazon Location Service** for search, geocoding, and route directions.
9. Backend dispatches automated email notifications through the **SMTP Service**.

> Additional module-level diagrams (Cognito Auth, Property/Tenant/Manager flows, Digital Signatures, S3 Storage, Amazon Location, and CloudWatch Monitoring) are available in [`Document/`](Document/).

---

## <a name="tech-stack">Tech Stack</a>

### Frontend Layer (`apps/client`)
* **[Next.js 16](https://nextjs.org/) & React 19** — App Router architecture with `standalone` output, route groups for auth/public/dashboard views, and optimized image delivery.
* **[TypeScript 5](https://www.typescriptlang.org/)** — End-to-end type safety sharing enums and contracts from the `@shared/types` workspace package.
* **[Redux Toolkit (RTK Query)](https://redux-toolkit.js.org/)** — Centralized API caching, automatic Cognito Bearer token injection, and optimistic UI updates.
* **[MapLibre GL](https://maplibre.org/) & [Amazon Location Service](https://aws.amazon.com/location/)** — Interactive geospatial property maps, clustering, autocomplete search, and directions.
* **[Tailwind CSS 3](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)** — Accessible, responsive interface with Framer Motion animations.
* **[React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/), [FilePond](https://pqina.nl/filepond/) & `react-signature-canvas`** — Validated multi-step forms, image upload previews, and in-browser handwritten signature capture.
* **[Socket.IO Client](https://socket.io/)** — Real-time bidirectional chat and notification updates.

### Backend & Data Layer (`apps/server`)
* **[NestJS 11](https://nestjs.com/)** — Modular REST API and WebSocket gateway architecture (`Auth`, `Property`, `Location`, `Application`, `Lease`, `Payment`, `Message`, `Notify`, `Tenant`, `Manager`).
* **[Prisma 7](https://www.prisma.io/) & PostgreSQL + PostGIS** — Type-safe ORM (`@prisma/adapter-pg`) paired with geospatial `geography` queries for location-based property filtering.
* **[AWS SDK v3](https://aws.amazon.com/sdk-for-javascript/)** — Integrations with Amazon S3 (`@aws-sdk/s3-request-presigner`), Location Service (`GeoPlaces` & `GeoRoutes`), Secrets Manager, and Cognito JWT verification (`aws-jwt-verify`).
* **[`pdf-lib`](https://pdf-lib.js.org/) & `@pdf-lib/fontkit`** — Dynamic server-side PDF lease generation with custom Noto Sans fonts (Unicode/Vietnamese support) and embedded dual-party digital signatures.
* **[`sharp`](https://sharp.pixelplumbing.com/)** — Server-side image optimization prior to S3 upload.
* **[Nodemailer](https://nodemailer.com/)** — Configurable SMTP email delivery for lifecycle notifications.
* **[`openapi-typescript`](https://openapi-ts.dev/)** — Automated DTO/type synchronization between backend OpenAPI specs and `packages/types`.

### Infrastructure & DevOps Layer
* **[AWS Cloud](https://aws.amazon.com/)** — VPC (Public & Private subnets), EC2, RDS (PostgreSQL + PostGIS), S3, Cognito, Amplify, Location Service, IAM, Secrets Manager, and CloudWatch.
* **[Caddy](https://caddyserver.com/) & [DuckDNS](https://www.duckdns.org/)** — Automatic HTTPS reverse proxy and dynamic DNS routing to EC2.
* **[Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)** — Multi-stage `node:22-alpine` image running as a non-root user with automated Prisma migrations via `docker-entrypoint.sh`.
* **[GitHub Actions](https://github.com/features/actions) & [Docker Hub](https://hub.docker.com/)** — Automated image builds and SSH rolling container restarts on EC2.
* **[Vercel](https://vercel.com/)** — Zero-config continuous deployment for the Next.js frontend.

---

## <a name="features">Key Features</a>

* **Geospatial Property Discovery:** Search listings on an interactive MapLibre GL map powered by Amazon Location Service autocomplete, route directions, and PostGIS coordinate filtering (price, beds/baths, amenities, highlights, property type, pets, parking).
* **Role-Based Workspaces (Cognito RBAC):** Dedicated dashboards for **Tenants** (favorites, applications, active residences, settings) and **Managers** (property CRUD with multi-photo upload, application reviews, contracts, payment tracking, settings).
* **Digital Lease & E-Signature Workflow:** Generates Vietnamese-ready PDF contracts via `pdf-lib`, captures handwritten Manager & Tenant signatures on canvas with IP/timestamp audit trails, stores documents on S3, and shares time-limited presigned URLs.
* **Real-Time Chat & Notifications:** Socket.IO gateways enable instant messaging between tenants and managers alongside live in-app notifications backed by automated SMTP email alerts.
* **Rental Application & Payment Lifecycle:** End-to-end state management from `Pending` application → `Approved` lease (`Draft` → `Pending_signature` → `Pending_payment` → `Active`) → tracked `Payment` records (`Pending`, `Paid`, `PartiallyPaid`, `Overdue`).
* **Type-Safe Monorepo Architecture:** Shared enums, labels, and generated OpenAPI DTOs inside `packages/types` keep client and server contracts synchronized.

---

## <a name="quick-start">Quick Start</a>

### Prerequisites
* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (v22+ recommended)
* [pnpm](https://pnpm.io/) (v10.2.0+)
* [PostgreSQL](https://www.postgresql.org/) with the [PostGIS](https://postgis.net/) extension (e.g., local install or Amazon RDS)
* [Docker & Docker Compose](https://www.docker.com/) *(optional, for running the containerized backend)*

### 1. Clone the Repository

```bash
git clone https://github.com/MinhHieu2112/Real-estate.git
cd Real-estate
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create `.env` files for both the backend (`apps/server/.env`) and frontend (`apps/client/.env`). You can also refer to [`.env.production.example`](.env.production.example) as a baseline template.

**Backend (`apps/server/.env`):**

```env
NODE_ENV=development
PORT=8080
CLIENT_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# ── Database (PostgreSQL + PostGIS) ──────────────────────────────────────────
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/real_estate?schema=public"

# ── Authentication (AWS Cognito & JWT) ───────────────────────────────────────
JWT_SECRET=your_long_random_jwt_secret
AWS_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
AWS_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx

# ── AWS Services (S3 & Location) ─────────────────────────────────────────────
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_S3_BUCKET_NAME=your_s3_bucket_name

# ── SMTP Email Service (Nodemailer) ──────────────────────────────────────────
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_16_digit_app_password
```

**Frontend (`apps/client/.env`):**

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# ── AWS Cognito & Amplify ────────────────────────────────────────────────────
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
NEXT_PUBLIC_AWS_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_AWS_COGNITO_IDENTITY_POOL_ID=us-east-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx

# ── Amazon Location Service ──────────────────────────────────────────────────
NEXT_PUBLIC_AWS_LOCATION_MAP_NAME=RealEstateMap
NEXT_PUBLIC_AWS_LOCATION_API_KEY=your_aws_location_api_key
```

### 4. Generate Prisma Client & Seed Database

```bash
cd apps/server
pnpm prisma:generate
npx prisma migrate deploy
pnpm seed
cd ../..
```

### 5. Run Locally

**Option A — Standard Development Servers:**
```bash
# Terminal 1: Start the NestJS backend server (http://localhost:8080)
pnpm --filter backend start:dev

# Terminal 2: Start the Next.js web client (http://localhost:3000)
pnpm --filter frontend dev
```

**Option B — Docker Compose (Backend Server):**
```bash
docker compose up -d
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access Rentiful.

---

## <a name="cicd">CI/CD Deployment Pipeline</a>

This repository automates deployment independently for frontend and backend services:

1. **Frontend (`Vercel`):** Connected directly to the GitHub repository to build and deploy the Next.js application in `apps/client` with automatic HTTPS and preview URLs (whitelisted in NestJS CORS via `*.vercel.app`).
2. **Backend (`GitHub Actions` → `Docker Hub` → `EC2`):** Pushing to the `master` branch (or manually triggering `workflow_dispatch` in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) executes two jobs:
   * **`build-and-push`:** Builds the multi-stage production image from `apps/server/Dockerfile` using Docker Buildx and pushes `latest` to Docker Hub (`${DOCKERHUB_USERNAME}/real-estate-server:latest`).
   * **`deploy-ec2`:** Connects to the EC2 host via SSH (`appleboy/ssh-action`), runs `docker compose pull server`, recreates the container (`docker compose up -d --force-recreate server`), automatically applies Prisma migrations on startup via `docker-entrypoint.sh`, and prunes dangling images.

---

## <a name="author">Author</a>

**Nguyễn Võ Minh Hiếu**
* Contact: minhhieusgu@gmail.com
* LinkedIn: [Minh Hiếu](https://www.linkedin.com/in/minh-hiếu-471659299/)
* Focus: Full-Stack Development & Cloud-Native Infrastructure (AWS)
