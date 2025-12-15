import dotenv from "dotenv"
dotenv.config()
const ENV = process.env

import mongoose from "mongoose"
mongoose.connect(ENV.DB)
.then(()=>console.log('database connected !'))
.catch((err)=>console.log('database connection failed !', err.message))

import express from "express"
const app = express()
app.listen(ENV.PORT, ()=> console.log(`service runing on port ${ENV.PORT}`))

import cors from 'cors'
app.use(cors({
  origin: ENV.CLIENT_DOMAIN,
  credentials: true,
}))

app.use(express.json())
app.use(express.urlencoded({extended: true}))

