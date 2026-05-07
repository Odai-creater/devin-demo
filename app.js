const express = require('express');
const app = express();
app.use(express.json());

// In-memory notification store
const notificationLog = [];

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Notification Service is running on AWS Lambda' });
});

// Send a notification
app.post('/notify', (req, res) => {
  const { userId, message, type } = req.body;

  if (!userId || !message) {
    return res.status(400).json({ error: 'userId and message are required' });
  }

  const notification = {
    id: notificationLog.length + 1,
    userId,
    message,
    type: type || 'info',
    sentAt: new Date().toISOString(),
  };

  notificationLog.push(notification);
  console.log(`[NOTIFICATION SENT] ${JSON.stringify(notification)}`);

  res.json({ success: true, notification });
});

// Get all notifications
app.get('/notifications', (req, res) => {
  res.json({ total: notificationLog.length, notifications: notificationLog });
});

module.exports = app;
