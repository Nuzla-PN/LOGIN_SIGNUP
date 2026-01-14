//3

const db = require('../models/db')
const bcrypt = require('bcrypt');
const user = require('../models/user');
const jwt = require ('jsonwebtoken')
module.exports = {
    signUp:async(req,res)=>{
       try{
        const {usernamebox,emailbox,passbox}=req.body  //this is the req from frontend
        // console.log(usernamebox);
        // res.send(usernamebox)
        const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailpattern.test(emailbox)){
            return res.status(400).json({
                success:false,
                message: "Invalid Email Format"
            })
        }
        const existingemail = await db.User.findOne({emailbox}) //User is the model
        if(existingemail){
            return res.status(400).json({
                success:false,
                message:"Email already exist!"
            })
        }
        const passpattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
        if(!passpattern){
            return res.status(400).json({
                success:false,
                message:"Invalid Password Format"
            })
        }
        const salt =  await bcrypt.genSalt(10);
        const hashedpassbox = await bcrypt.hash(passbox,salt);

        const user = await db.User.create({usernamebox,emailbox,hashedpassbox}); 
        res.status(201).json({ // new resouce was created succesfull
                success:true,
                message:"User Registered Succesfully",
                user:{ // to send to frontend
                    id:user.id,
                    usernamebox: user.usernamebox,
                    emailbox: user.emailbox,   
                }
        })

       }
       catch(error){
            console.error(error);
            res.status(500).json({
                success:false,
                message:"Server Error"
            });
    }
 },

    Login:async(req,res)=>{
        try{
           const {emailbox,passbox} = req.body;
        //    console.log(emailbox);
           const finduser = await db.User.findOne({emailbox});//to check weather this person in database
        //    console.log(finduser)
           if(!finduser) 
                return res.status(400).json({
            success:false,
            message: "User doesn't exist"
            });

            //To compare password entered by the user and stores password

            const isPassword = await bcrypt.compare(passbox,finduser.hashedpassbox) 
            if(!isPassword) 
                return res.status(400).json({
                    success:false,
                    message:"Invalid Email or Password"
            });
            // TO GENERATE TOKEN when validation in success
            const token = jwt.sign({id:finduser._id},process.env.SECRET_KEY,{expiresIn:process.env.JWT_EXPIRY_DATE});
            res.status(200).json({
                success:true,
                message:"Login Succesfull",
                token,
                user:{ ///response that is send to frontend
                    id:user._id,
                    namebox:finduser.namebox,
                    emailbox:finduser.emailbox  
                }
            })
        }catch(error){
            console.error(error);
            res.status(400).json({
                success:false,
                message:"Server Error"
            })
        }
    }









}
