# NxKafka - Microservices Event-Driven Architecture

A NestJS + Nx monorepo that demonstrates an event-driven microservices architecture using Apache Kafka for asynchronous communication between services.

## Project Overview

This project consists of multiple NestJS microservices that communicate via Kafka events:

- **Gateway**: HTTP API entry point that orchestrates requests to other services
- **Notification**: Consumes Kafka events (order_created, payment_processed) and handles notifications
- **Order Service**: (Optional) Manages order operations and publishes order_created events
- **Payment Service**: (Optional) Processes payments and publishes payment_processed events

## Architecture

```
┌─────────────┐
│   Gateway   │ (HTTP)
└──────┬──────┘
       │
       ├──> Kafka Topic: order_created
       │
       ├──> Kafka Topic: payment_processed
       │
       └──> Other HTTP calls

┌──────────────────┐
│  Notification    │ (Microservice)
│  - Consumes      │
│    order_created │
│    payment_proc. │
└──────────────────┘
```

## Prerequisites

- Node.js >= 16
- npm or yarn
- Apache Kafka (running locally or remotely)
- Docker (optional, for running Kafka)

## Quick Start

### 1. Install Dependencies

```sh
npm install
```

### 2. Set Up Kafka

Just start Kafka:

```sh
docker-compose up -d
```

### 3. Run the Services

**Gateway (HTTP Server)**:
```sh
npx nx serve gateway
```
Runs on `http://localhost:3000`

**Notification (Microservice)**:
```sh
npx nx serve notification
```
Connects to Kafka and listens for events on configured topics.

## Available Commands

### Development

```sh
# Serve gateway with hot reload
npx nx serve gateway

# Serve notification service
npx nx serve notification

# Serve order service
npx nx serve order

# Serve payment service
npx nx serve payment

# Run all services in watch mode
npx nx run-many --target=serve --all
```

### Visualization

```sh
# View the project dependency graph
npx nx graph
```

## Kafka Topics & Events

### order_created
- **Producer**: Gateway / Order Service
- **Consumers**: Notification Service
- **Payload**:
  ```json
  {
    "orderId": "string",
    "product": "string",
    "quantity": "number"
  }
  ```

### payment_processed
- **Producer**: Payment Service
- **Consumers**: Notification Service
- **Payload**:
  ```json
  {
    "orderId": "string",
    "status": "string"
  }
  ```

## File Structure

```
.
├── apps/
│   ├── gateway/              # HTTP API Gateway
│   │   └── src/
│   │       ├── main.ts       # Entry point
│   │       ├── app.module.ts
│   │       └── app.controller.ts
│   ├── notification/         # Kafka Consumer Microservice
│   │   └── src/
│   │       ├── main.ts       # Kafka microservice setup
│   │       ├── app.module.ts
│   │       └── app.controller.ts
│   ├── order/                # Order Service Microservice
│   │   └── src/
│   │       ├── main.ts       # Entry point
│   │       ├── app.module.ts
│   │       ├── app.controller.ts
│   │       └── app.service.ts
│   └── payment/              # Payment Service Microservice
│       └── src/
│           ├── main.ts       # Entry point
│           ├── app.module.ts
│           ├── app.controller.ts
│           └── app.service.ts
├── libs/                      # Shared libraries (optional)
├── nx.json                    # Nx workspace config
├── package.json
└── README.md
```

## Learning Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Nx Documentation](https://nx.dev)
- [Apache Kafka](https://kafka.apache.org)
- [NestJS Microservices](https://docs.nestjs.com/microservices/basics)

## License

MIT
