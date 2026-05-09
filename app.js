const express = require('express');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

const TABLE_NAME = process.env.NOTIFICATIONS_TABLE || 'web-notification-service-prod-notifications';

const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'ap-northeast-1' });
const docClient = DynamoDBDocumentClient.from(client);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Notification Service is running on AWS Lambda' });
});

// Send a notification
app.post('/notify', async (req, res) => {
  const { userId, message, type } = req.body;

  if (!userId || !message) {
    return res.status(400).json({ error: 'userId and message are required' });
  }

  const notification = {
    id: uuidv4(),
    userId,
    message,
    type: type || 'info',
    sentAt: new Date().toISOString(),
  };

  try {
    await docClient.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: notification,
    }));
    console.log(`[NOTIFICATION SENT] ${JSON.stringify(notification)}`);
    res.json({ success: true, notification });
  } catch (err) {
    console.error('[DYNAMODB ERROR]', err);
    res.status(500).json({ error: 'Failed to store notification' });
  }
});

// Get all notifications
app.get('/notifications', async (req, res) => {
  try {
    const result = await docClient.send(new ScanCommand({
      TableName: TABLE_NAME,
    }));
    const notifications = result.Items || [];
    res.json({ total: notifications.length, notifications });
  } catch (err) {
    console.error('[DYNAMODB ERROR]', err);
    res.status(500).json({ error: 'Failed to retrieve notifications' });
  }
});

module.exports = app;
