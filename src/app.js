const express = require('express');

const TAX_PERCENT = 5;

function calculateTax(amount) {
  // Round to 2 decimal places, like money
  return Math.round(amount * TAX_PERCENT) / 100;
}

const app = express();

// Endpoint 1: tells people (and tools) that the app is running
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Endpoint 2: /tax?amount=1000 returns the tax on that amount
app.get('/tax', (req, res) => {
  const text = req.query.amount;
  const amount = Number(text);

  if (typeof text !== 'string' || text.trim() === '' || !Number.isFinite(amount) || amount < 0) {
    return res.status(400).json({ error: 'amount must be a number, 0 or more' });
  }

  res.status(200).json({ amount, tax: calculateTax(amount) });
});

module.exports = { app };
