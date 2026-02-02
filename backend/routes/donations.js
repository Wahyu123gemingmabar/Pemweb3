const express = require('express');
const router = express.Router();

const transactions = [
  { id: 1, from: '0x123...', to: '0x456...', amount: 1.2, timestamp: '2026-01-31T08:00:00Z' },
  { id: 2, from: '0x789...', to: '0x123...', amount: 0.5, timestamp: '2026-01-31T09:00:00Z' },
];

router.get('/transactions', (req, res) => {
  res.json(transactions);
});

module.exports = router;
