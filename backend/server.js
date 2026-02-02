const express = require('express');
const cors = require('cors');
const walletRouter = require('./routes/wallet');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/api/wallet', walletRouter);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
