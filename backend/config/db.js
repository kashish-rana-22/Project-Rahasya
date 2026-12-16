const mongoose = require('mongoose')
const dns = require("dns")
dns.setServers(['8.8.8.8','8.8.4.4'])
const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_STRING);
        
        console.log("Connected Successfully")
    } catch (err) {
        console.log("error in connecting db \n", err.message)
    }
}
module.exports = connectDb