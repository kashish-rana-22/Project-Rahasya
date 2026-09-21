const express=require('express')
const app=express();
const cors=require('cors');
require('dotenv').config();
const connectDb=require('./config')
const path=require("path")

app.use(cors());
app.use(express.json())
app.use("/uploads",express.static(path.join(__dirname,"uploads")))
connectDb();

const {authRoutes,gameRoutes,adminRoutes,paymentRoutes}=require('./routes')
app.use('/api/auth',authRoutes)
app.use("/api/game",gameRoutes)

app.use('/api/admin',adminRoutes)
app.use('/api/payment',paymentRoutes)

app.listen(3000,'0.0.0.0',()=>{
    console.log('listening on port 3000')
})