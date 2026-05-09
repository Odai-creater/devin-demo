# Web Notification Service (AWS Lambda)

A simple web notification service running on AWS Lambda + API Gateway.
Migrated from on-premise Express server to serverless architecture.

## Architecture

- **Runtime**: AWS Lambda (Node.js 18.x)
- **API**: Amazon API Gateway (HTTP API)
- **Region**: ap-northeast-1 (Tokyo)
- **Framework**: Serverless Framework

## Endpoints

| Method | Path             | Description            |
|--------|------------------|------------------------|
| GET    | `/`              | Health check           |
| POST   | `/notify`        | Send a notification    |
| GET    | `/notifications` | Get all notifications  |

## Example Usage

### Send a notification
```bash
curl -X POST https://<api-id>.execute-api.ap-northeast-1.amazonaws.com/notify \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123", "message": "Your order has shipped!", "type": "info"}'
```

### Get all notifications
```bash
curl https://<api-id>.execute-api.ap-northeast-1.amazonaws.com/notifications
```

## Deployment

### Prerequisites
- Node.js 18+
- AWS credentials configured
- Serverless Framework

### Deploy
```bash
npm install
npx serverless deploy
```

### Remove
```bash
npx serverless remove
```

## Benefits (vs On-Premise)
- Pay-per-use pricing (no idle costs)
- Auto-scaling
- Reduced operational overhead
- No server maintenance required
