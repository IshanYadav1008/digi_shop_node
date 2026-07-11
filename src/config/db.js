const mongoose = require('mongoose'); 

// Connection for local MongoDB Server
// const mongoURL = process.env.MONGODB_URL

// Connection for Remote MongoDB Atlas Server
const mongoURL = process.env.MONGODB_URL

mongoose.connect(mongoURL);

const db = mongoose.connection;  

db.on('connected', () => {                      
    console.log('Connected to MongoDB Server')
})

db.on('error', (err) => {                           
    console.log('MongoDB Connection Error', err)
})

db.on('disconnected', () => {                   
    console.log('MongoDB Dis-Connected')
})

module.exports = db;