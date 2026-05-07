# Web Notification Service (On-Premise)

A simple web notification service currently running on-premise.
This service will be migrated to AWS Lambda as part of the Devin demo.

## Overview

This service provides a REST API for sending and retrieving notifications.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| POST | `/notify` | Send a notification |
| GET | `/notifications` | Get all notifications |

## Example Usage

### Send a notification
```bash
curl -X POST http://localhost:3000/notify \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123", "message": "Your order has shipped!", "type": "info"}'
```

### Get all notifications
```bash
curl http://localhost:3000/notifications
```

## Current Issues (On-Premise)
- Server must run 24/7 even when idle
- No auto-scaling capability
- High maintenance cost
- Manual deployment process

## Goal
Migrate to AWS Lambda to achieve:
- Pay-per-use pricing
- Auto-scaling
- Reduced operational overhead
