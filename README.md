# Centralized Observability & Service Reliability Platform

## 1. Project Overview

An end-to-end DevOps and SRE project designed to provide centralized metrics, logs, distributed traces, service health monitoring, automated alerting and incident investigation for a containerized three-tier application. The platform will combine Kubernetes-based deployment, OpenTelemetry instrumentation, centralized dashboards, load testing and reliability engineering practices.


## 2. What Problem Are We Solving?

Imagine a company running a frontend, backend API and database inside Kubernetes. Suddenly, users experience slow responses, failed requests and intermittent service outages.

The DevOps engineer needs to determine:

- Which application component is failing, and when did the failure begin?
- How many requests are affected, and how much has latency increased?
- Is the root cause application code, networking, database connectivity, CPU or memory pressure?
- Can the engineering team be notified automatically?
- How can the service be restored, and how can we prevent the incident from recurring?

The platform will provide centralized visibility and a repeatable investigation workflow by combining application telemetry, infrastructure monitoring and service reliability indicators.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Docker | Containerize the application components |
| Docker Compose | Build, run and validate the multi-container environment locally |
| Kubernetes | Deploy and manage containerized services |
| Kind | Run a local Kubernetes cluster |
| Helm | Install and manage Kubernetes monitoring components |
| React / Vite | Develop the frontend application |
| Node.js / Express | Develop and instrument the backend REST API |
| PostgreSQL | Provide persistent application storage |
| OpenTelemetry | Instrument application requests and export telemetry |
| OpenTelemetry Collector | Receive, process and route telemetry |
| Prometheus | Collect and query application and infrastructure metrics |
| Grafana | Visualize and correlate metrics, logs and traces |
| Loki | Store and query centralized logs |
| Jaeger | Store and investigate distributed traces |
| Alertmanager | Group, route and deliver alert notifications |
| Node Exporter | Monitor Kubernetes node CPU, memory and disk resources |
| Kube State Metrics | Monitor Kubernetes resource states |
| Kubelet / cAdvisor | Monitor pod and container resource usage |
| PostgreSQL Exporter | Monitor database connections and health metrics |
| k6 | Generate traffic and test service performance |
| GitHub Actions | Automate testing, image builds and validation |
| Git / GitHub / GHCR | Version control, documentation and container image storage |

## 4. Complete Project Architecture (Target)

![Complete Project Architecture](./architecture.png)

**Application flow:** User → Frontend → Backend API → PostgreSQL.

**Observability flow:** Prometheus scrapes metrics; OpenTelemetry Collector routes application logs to Loki and traces to Jaeger; Grafana queries all three data sources. Infrastructure and database exporters provide additional metrics. Alertmanager delivers notifications based on Prometheus alerting rules.

**Incident response flow:** Detect → Investigate → Identify root cause → Recover → Verify → Document.

## 5. Complete Project Implementation

### Phase 1 — Containerization
- Create secure Dockerfiles for frontend and backend.
- Configure non-root users and file permissions.
- Implement Docker Compose, isolated networks, health checks and persistent volumes.
### Phase 2 — Kubernetes Deployment
- Create a local Kubernetes cluster using Kind.
- Configure Deployments, Services, ConfigMaps and Secrets.
- Implement resource limits, health probes and persistent storage.
### Phase 3 — Application Instrumentation
- Integrate OpenTelemetry with Node.js and PostgreSQL.
- Expose request count, error rate and latency metrics.
- Implement structured logging and trace context propagation.
### Phase 4 — Telemetry Collection
- Deploy the OpenTelemetry Collector.
- Configure log and trace pipelines.
- Route logs to Loki and traces to Jaeger.
### Phase 5 — Metrics Monitoring
- Deploy Prometheus using Helm.
- Configure application metrics collection.
- Integrate Node Exporter, Kube State Metrics, cAdvisor and PostgreSQL Exporter.
### Phase 6 — Centralized Logging
- Deploy and configure Loki.
- Collect application and container logs.
- Implement log filtering and service-level investigation.
### Phase 7 — Distributed Tracing
- Deploy and configure Jaeger.
- Trace API requests and database operations.
- Identify request failures and performance bottlenecks.
### Phase 8 — Centralized Visualization
- Deploy Grafana and configure data sources.
- Create application, infrastructure and database dashboards.
- Correlate metrics, logs and traces.
### Phase 9 — Alerting and Notifications
- Configure Prometheus alerting rules.
- Integrate Alertmanager.
- Configure automated notifications and incident runbook links.
### Phase 10 — Service Reliability Engineering
- Define Service Level Indicators (SLIs).
- Establish Service Level Objectives (SLOs).
- Monitor error budgets and service availability.
### Phase 11 — Performance Testing and Incident Response
- Generate application traffic using k6.
- Simulate service failures, high latency and database unavailability.
- Perform root cause analysis, service recovery and incident documentation.
### Phase 12 — CI/CD Automation
- Configure GitHub Actions workflows.
- Automate application testing, Docker image builds and vulnerability scanning.
- Publish versioned images to GitHub Container Registry (GHCR).
- Automate Kubernetes deployment validation.

### Final outcome

A centralized observability dashboard for application and Kubernetes infrastructure, with metrics, logs, traces, service health, alert notifications, measurable reliability objectives and documented incident-response exercises.


