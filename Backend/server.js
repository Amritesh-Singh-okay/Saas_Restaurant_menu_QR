import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import http from "http"
import { Server } from "socket.io"
import dotenv from "dotenv"

dotenv.config();

import authroute from './routes/auth.js'
import MenuItemroute from './routes/menu.js'
import orderroute from './routes/order.js'

const app = express()
const port = process.env.PORT || 5000

app.use(cors({
  origin: true,
  credentials: true
}))

app.use(express.json())

const server = http.createServer(app)

server.keepAliveTimeout = 65000
server.headersTimeout = 66000

const io = new Server(server, {
  cors: {
    origin: true,
    credentials: true
  }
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



app.use("/api/auth", authroute)
app.use("/api/menu", MenuItemroute)
app.use("/api", orderroute)

app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' })
  console.log("server rannnnnn");
})

mongoose.connect(process.env.MONGO_URI)
  .then(() => (console.log("Mongo atlas is connected")))
  .catch((err) => (console.error("MongoDB connection error ❌", err)))



app.get("/health", (req, res) => {
  res.json({ status: "ok" })
})
server.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});

