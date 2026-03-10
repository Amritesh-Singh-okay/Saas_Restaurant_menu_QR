import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'

import authroute from './routes/auth.js'
import MenuItemroute from './routes/menu.js'
import orderroute from './routes/order.js'

import dotenv from "dotenv"
dotenv.config();

const app = express()
app.use(express.json())
const port = 5000
app.use(cors())

app.use("/api/auth",authroute)
app.use("/api/menu",MenuItemroute)
app.use("/api",orderroute)

mongoose.connect(process.env.MONGO_URI)
    .then(()=>(console.log("Mongo atlas is connected")))
    .catch((err) => (console.error("MongoDB connection error ❌", err)))


app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' })
  console.log("server rannnnnn");
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

