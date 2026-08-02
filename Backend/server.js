import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import http from "http"
import { Server } from "socket.io"
import dotenv from "dotenv"

dotenv.config();

import authRoutes from './routes/auth.js'
import menuRoutes from './routes/menu.js'
import orderRoutes from './routes/order.js'

const app = express()
const port = process.env.PORT || 5000

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "https://restaurant-qr-menu-chi.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000"
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || !process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error("CORS policy violation: Origin not allowed"));
    }
  },
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

const server = http.createServer(app)

server.keepAliveTimeout = 120000;
server.headersTimeout = 121000;

const io = new Server(server, {
  cors: corsOptions
})
app.set("socketio", io);
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id)
  socket.on("join_restaurant", (restaurantId) => {
    const room = "restaurant_" + restaurantId;
    socket.join(room);
    console.log(`Socket ${socket.id} joined ${room}`);
  })

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
})



app.use("/api/auth", authRoutes)
app.use("/api/menu", menuRoutes)
app.use("/api", orderRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' })
})

app.get("/health", (req, res) => {
  res.json({ status: "ok" })
})

// Global error handler — ensures CORS headers are always sent on errors
app.use((err, req, res, next) => {
  console.error("[Global Error Handler]", err.message);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => (console.log("Mongo atlas is connected")))
  .catch((err) => (console.error("MongoDB connection error ❌", err)))

// Prevent process crash on unhandled errors
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
server.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${port}`);
});

