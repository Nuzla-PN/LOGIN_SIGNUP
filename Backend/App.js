//5

const express = require("express");
const routes = require("./Routes/siteRoutes");
const app = express();
const cors = require('cors')
const dotenv=require('dotenv')
dotenv.config({path:'./Config/.env'});
const port = process.env.PORT;
console.log(port);

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cors({
    origin : 'http://localhost:3000',  //frontend link
    credentials : true
}))

app.use('/',routes)

app.listen(port,()=>{
    console.log(`http://localhost:5000 Connected at port ${port}`)
});