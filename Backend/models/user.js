//1

//To Create SChema AND Model

const mongoose = require ('mongoose')
const Schema = mongoose.Schema; 

//THIS THE SCHEMA OF REGISTER PAGE
const userSchema = new Schema ({     
    usernamebox : {
        type:String,
        required:true // it means that it is important that it should be string
    },
    emailbox : {
        type : String,
        required :true
    },
    hashedpassbox : {
        type : String,
        required:true
    },
    createdAt:{    // To store the date of when the user is registered
        type: Date,
        default: Date.now
    } 
},
{timestamps:true} //Mongoo db automatically create two fields ie createAT and updateAt field
);

//This is the MODEL of Register Page

module.exports = mongoose.model('User',userSchema) //User is the model name and Userschema is the schema name