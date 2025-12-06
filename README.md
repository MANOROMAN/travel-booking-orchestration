<div align="center">

# ✈️ Travel Booking Orchestration System

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Microservices](https://img.shields.io/badge/Microservices-Architecture-blue?style=for-the-badge&logo=docker&logoColor=white)](https://microservices.io/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](./LICENSE)

**A resilient API Orchestration implementation simulating a distributed Travel Booking System, featuring Circuit Breaker patterns and Composite Endpoints.**

</div>

---

## 📖 Overview

In distributed microservice architectures, managing communication between services and handling failures gracefully is critical. This project demonstrates a robust implementation of **API Orchestration** to solve these challenges.

Instead of the client (frontend) calling multiple services individually, a central **Orchestrator** manages the workflow, aggregates data, and provides resilience against service failures using **Circuit Breakers**.

## ✨ Key Features

- **🛡️ API Orchestration:** Centralized management of Flight, Hotel, Car, and Payment services.
- **🔌 Composite Endpoint:** Aggregates data from 4 different microservices into a single `GET /trips/:id` response.
- **⚡ Circuit Breaker (Resilience):** Prevents cascading failures. If a service (e.g., Car Rental) is down, the system continues to function by returning partial data.
- **🔍 Distributed Tracing:** Full observablity with `X-Correlation-ID` tracking across all microservices.
- **🏎️ High Performance:** Parallel execution of service calls using `Promise.allSettled`.

---

## 🏗️ Architecture

The system consists of 5 main components:

| Service | Port | Description |
| :--- | :--- | :--- |
| **Trip Orchestrator** | `3000` | **Gateway & Orchestrator.** The entry point for the client. |
| **Flight Service** | `3001` | Provides mockup flight data. |
| **Hotel Service** | `3002` | Provides mockup hotel booking data. |
| **Payment Service** | `3003` | Simulates payment processing. |
| **Car Service** | `3004` | Provides car rental options (Simulates failures). |
| **Client** | `8080` | HTML/JS Frontend dashboard. |

---

## 🚀 Installation & Usage

### Prerequisites
- Node.js (v16 or higher)
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/MANOROMAN/travel-booking-orchestration.git
cd travel-booking-orchestration
```

### 2. Install Dependencies
Run in the root directory:
```bash
npm install
```

### 3. Run the System
You can start all microservices simultaneously using the provided script:

**Windows (PowerShell):**
```powershell
.\baslat.ps1
```

**Manual Start:**
If you prefer, open 5 separate terminals and run:
`npm run start:flight`
`npm run start:hotel`
`npm run start:payment`
`npm run start:car`
`npm run start:orchestrator`

### 4. Open the Client
Open `client/index.html` in your browser (or use Live Server).

---

## 🧪 Demo Scenarios

### ✅ Scenario A: Success Path
1.  Ensure all services are running.
2.  Click **"ARA" (Search)** on the frontend.
3.  **Result:** All cards (Flight, Hotel, Car, Payment) are populated. Status is "Success".

### ⚠️ Scenario B: Partial Failure (Resilience)
1.  Stop the **Car Service** (Ctrl+C in its terminal).
2.  Click **"ARA" (Search)** again.
3.  **Result:** The system waits for the timeout (2s), then the **Circuit Breaker** opens.
4.  Flight and Hotel data is displayed. Car card shows an **"Unavailable"** error state. The system does not crash.

---

## 📂 Project Structure

```
travel-booking-system/
├── apps/
│   ├── trip-orchestrator/   # Main Gateway Logic
│   ├── flight-service/      # Microservice 1
│   ├── hotel-service/       # Microservice 2
│   ├── car-service/         # Microservice 3
│   └── payment-service/     # Microservice 4
├── client/                  # Frontend (HTML/CSS)
├── libs/                    # Shared code (Middleware, etc.)
└── package.json             # Dependencies
```

---

<div align="center">

**Developed with ❤️ using NestJS**

</div>
