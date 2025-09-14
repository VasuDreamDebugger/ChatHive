import express from 'express';
import dotenv from 'dotenv'

import authRoutes from './routes/auth-routes.js'

import messageRoutes from './routes/message-routes.js'

dotenv.config();

const app=express();


app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/messages",messageRoutes);

const PORT=process.env.PORT ||4000

app.listen(PORT,()=>{
    console.log(`server running at port :${PORT}`);
})