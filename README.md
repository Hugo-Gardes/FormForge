# FormForge

**FormForge** is a Visual Infrastructure-as-Code (IaC) Platform designed to empower developers, junior engineers, and business profiles to effortlessly design cloud architectures. By simply dragging and dropping cloud resources onto a canvas, users can automatically generate secure, production-ready Terraform code in real-time.

Built for the **Dev Season of Code (DSOC) – Summer Edition 2026** under **Track 2: Software Engineering & Digital Platforms**.

## Features
- **Node-based UI:** Visually design your cloud architecture (AWS, GCP).
- **Real-Time Terraform Generation:** See your infrastructure code write itself as you design.
- **Static Security Validation:** Instantly catch security flaws (e.g., open ports) before running any code.
- **Decoupled Architecture:** High-performance React frontend communicating with a FastAPI backend.
- **Scalable Design:** Ready to integrate asynchronous workers (like Celery) for deep CLI validation.

## Tech Stack
- **Frontend:** React, TypeScript, Vite, TailwindCSS, React Flow (@xyflow/react).
- **Backend:** Python, FastAPI, Pydantic (Static Analysis & Mock CLI Validation).
- **Deployment:** Docker & Docker Compose.

## How to Run locally

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop) and Docker Compose installed.

### Start the Application

1. Clone the repository and navigate to the root directory.
2. Run the following command:
```bash
docker-compose up --build
```
3. Open your browser and navigate to:
   - **Frontend:** http://localhost:5173
   - **Backend API Docs:** http://localhost:8000/docs

## Project Structure
- `frontend/`: Vite + React frontend for the visual editor.
- `backend/`: FastAPI backend for Terraform generation and static validation.
- `docker-compose.yml`: Orchestration file to launch the entire stack seamlessly.

---
