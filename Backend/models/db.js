//2

const mongoose = require('mongoose')
require('dotenv').config({path:'./config/.env'})
mongoose.connect(process.env.MONGO_URL)//To connect our project to mongo URL
.then(()=>{console.log("MongoDB Connected")})
.catch(err=>console.log(err))//If not connected show error


const User = require('./user') // to import user.js
module.exports={User}  //user is database name in mongo it shows users inplural form