const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');

const productRoutes = require('./Routes/products');

const app = express();
const PORT = 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Log all HTTP requests using http module
const server = http.createServer(app);
server.on('request', (req, res) => {
    console.log(`HTTP ${req.method} ${req.url}`);
});

// Routes
app.use('/products', productRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to the Product API!');
});

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    
    // System info using os module
    console.log('📊 System Information:');
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
    console.log(`Architecture: ${os.arch()}`);
});
