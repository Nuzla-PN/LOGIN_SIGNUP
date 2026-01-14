//4

import React, { use, useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/userServices';
// import 'bootstrap/dist/css/bootstrap.min.css';
function Register() {
  const navigate = useNavigate();
const [usernamebox,setusernamebox] = useState("");
const [emailbox,setemailbox] = useState("");
const [passbox,setpassbox] = useState("");
const[error,setError] = useState({
  usernamebox:"",
  emailbox:"",
  passbox:"",
  respError:""
});
const user= {usernamebox,emailbox,passbox}
console.log(user);

  const handleRegister = async (e)=>{
    e.preventDefault();

    const newError = {}

      // Empty field validation
            if (!usernamebox) 
              newError.usernamebox = '*Name is required'
            if (!emailbox) 
              newError.emailbox = "*Email is required"
            if (!passbox)
               newError.passbox = "*Password required"
            // setError(newError);
            // if (Object.keys(newError).length > 0)
                // return
            
  // Email format validation

              const emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if(emailbox&&!emailpattern.test(emailbox)){ // ie if emailbox is not empty and email is invalid show "invalid email format"
                newError.emailbox="Invalid email format"
                // setError({emailbox:"Invalid email format"});
                // return
              }

              const passwordpattern=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
              if(passbox&&!passwordpattern.test(passbox)){
                newError.passbox="Password must be at least 8 characters long, include 1 uppercase, 1 lowercase, 1 number, and 1 special character."
                // setError({passbox:"Password must be at least 8 characters long, include 1 uppercase, 1 lowercase, 1 number, and 1 special character."});
                // return
              }
              setError(newError)
              if (Object.keys(newError).length > 0)
                return

              try{
                const data = await register({usernamebox,emailbox,passbox})//1st write this,this goes to userService.js register fn: and save as UserData
                console.log('data from res:', data)
                if(data){
                  alert(data.message)
                }
                if(data.success)
                navigate('/')
              }
              catch(err){
                setError(prev=>({
                  ...prev,respError:err.response?.data?.message || "SignUp Failed"
                }))// 3rd write this,if there is response,if data,show message,while keeping prev error
              }
              // catch (err) {
              // const msg = err.response?.data?.message || "SignUp Failed";
              // alert(msg);   // shows alert popup
              //   }

  
      // try{
      //   const emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      //   if(!emailpattern.test(emailbox)){
      //     setemailbox("");
      //     setError1("Invalid Email Formate");
          
      //   }
       
      // }catch{

      // }
    }
  return (
    <div className='maindiv'>
      <div className='login-div'>
        <div className="title-container">
              <h1>SIGN UP</h1>
        </div>
        <div className='form-container'>
          <form id="myform"  onSubmit={handleRegister}>

            <input type="text" placeholder="Name" id="usernamebox" value={usernamebox} onChange={(e)=>{setusernamebox(e.target.value);setError(prev=>({...prev,usernamebox:""}))}}/>
            {error.usernamebox && <p className='red_text'>{error.usernamebox}</p>}

            <input type="text" placeholder="Email" id="emailbox" value={emailbox} onChange={(e)=>{setemailbox(e.target.value);setError(prev=>({...prev,emailbox:""}))}}></input>
            {error.emailbox && <p className='red_text'>{error.emailbox}</p>}
            

            <input type="password" placeholder="Password"  id="passbox" value={passbox} onChange={(e)=>{setpassbox(e.target.value); setError(prev=>({...prev,passbox:""}))}}></input>
            {error.passbox &&<p className='red_text'>{error.passbox}</p>}
             {error.respError && <p className='red_text'>{error.respError}</p>}
            <button className="btn"  id="login_btn" >SIGN UP</button>
            
          </form>
        
          <p>Already have an account?<Link to ="/">Login</Link></p>
          
        </div>
        
      </div>
      
    </div>
  )
}
export default Register
