const express = require('express');
const http = require('http');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');
const adminRoutes = require('./routes/admin');
const inferRoutes = require('./routes/infer');
const healthRoutes = require('./routes/health');
const chatWS = require('./ws/chat');
const adminWS = require('./ws/admin');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/admin', adminRoutes);
app.use('/api/infer', inferRoutes);
app.use('/api/health', healthRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

chatWS(io.of('/ws/chat'));
adminWS(io.of('/ws/admin'));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Kory backend listening on ${PORT}`));