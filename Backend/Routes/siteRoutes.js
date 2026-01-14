//4

const express = require("express")
const router = express.Router();
const sitecontroller = require ('../Controller/siteController');


router.post("/signup",sitecontroller.signUp)
router.post("/login" ,sitecontroller.Login)
module.exports=router;
