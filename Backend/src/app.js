const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors');

const app = express(); // server creation
app.use(express.json()); // to parse json request body
app.use(cors()); // enable CORS

app.use('/ai', aiRoutes);

module.exports = app;
