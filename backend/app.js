/*require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Redis client setup
const redisClient = require('./config/redis');

app.use(express.json());

// Auth routes (if present)
try {
  app.use('/auth', require('./routes/auth'));
} catch (e) {
  // Auth routes not present, skip
}

// Health check
app.get('/', (req, res) => {
  res.send('Express + Redis server is running!');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});*/



/*
require('dotenv').config();
const express = require('express');
const app = express();


// --- Sentry Monitoring ---
if (process.env.SENTRY_DSN) {
  const Sentry = require('@sentry/node');
  const Tracing = require('@sentry/tracing');
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    tracesSampleRate: 1.0,
    integrations: [
      new Sentry.Integrations.Http({ tracing: true }),
      new Tracing.Integrations.Express({ app }),
    ],
  });
  app.use(Sentry.Handlers.requestHandler());
  app.use(Sentry.Handlers.tracingHandler());
}

// --- Redis Client (if used) ---
let redisClient;
try {
  redisClient = require('./config/redis');
} catch (e) {
  // Redis config not present
}

// --- Middleware ---
app.use(express.json());

// --- Auth Routes (if present) ---
try {
  app.use('/auth', require('./routes/auth'));
} catch (e) {}

try {
  app.use('/protected', require('./routes/protected'));
} catch (e) {}

// --- Braintree Payment (if present) ---
try {
  app.use('/braintree', require('./routes/braintree'));
} catch (e) {}

// --- SendGrid Notification Route ---
try {
  app.use('/notify', require('./routes/sendgrid'));
} catch (e) {}

// --- Swagger API Docs ---
if (process.env.SWAGGER_ENABLED === 'true') {
  try {
    app.use('/api-docs', require('./routes/swagger'));
  } catch (e) {}
}

// --- Health Check ---
app.get('/', (req, res) => {
  res.send('Express server is running!');
});

// --- Sentry Error Handler (after all routes) ---
if (process.env.SENTRY_DSN) {
  const Sentry = require('@sentry/node');
  app.use(Sentry.Handlers.errorHandler());
}

// --- Start Server ---
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});*/

require('dotenv').config();

// --- Sentry Monitoring (v8+) ---
let Sentry;
if (process.env.SENTRY_DSN) {
  Sentry = require('@sentry/node');
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    tracesSampleRate: 1.0,
  });
}

const express = require('express');
const app = express();
module.exports = app; // 

// --- Redis Client (optional) ---
let redisClient;
try {
  redisClient = require('./config/redis');
} catch (e) {}

// --- Middleware ---
app.use(express.json());

// --- Routes ---
try { app.use('/auth', require('./routes/auth')); } catch (e) {}
try { app.use('/protected', require('./routes/protected')); } catch (e) {}
try { app.use('/braintree', require('./routes/braintree')); } catch (e) {}
try { app.use('/notify', require('./routes/sendgrid')); } catch (e) {}

if (process.env.SWAGGER_ENABLED === 'true') {
  try { app.use('/api-docs', require('./routes/swagger')); } catch (e) {}
}

// --- Health Check ---
app.get('/', (req, res) => {
  res.send('Express server is running!');
});

// --- Sentry Error Handler ---
if (Sentry) {
  Sentry.setupExpressErrorHandler(app);
}

