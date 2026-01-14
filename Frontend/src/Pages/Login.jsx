import React, { useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/userServices';
// import 'bootstrap/dist/css/bootstrap.min.css';
function Login() {
  const navigate = useNavigate();
const [emailbox,setemailbox] = useState("");
const [passbox,setpassbox] = useState("");
const [error,setError] = useState({
  emailbox:"",
  passbox:"",
  respError:""
})
const user= {emailbox,passbox}
console.log(user);

  const handleLogin = async (e)=>{
    e.preventDefault()
      
        const newError= {};
        if(!emailbox)
          newError.emailbox="Email is required"
        if(!passbox)
          newError.passbox="Password is required"
        setError(newError);
      
        if(emailbox&&passbox){
        try{
          const data = await login({emailbox,passbox});//goes to login fn in Useservices
          localStorage.setItem('token' , data.token);
          localStorage.setItem('user' , JSON.stringify(data.user));
          if(data.success)
            alert("login Succesfully")
            navigate('/welcomePage')

        }catch(err){
          console.log(err.response?.data?.message)
            setError(prev=>({
              ...prev,respError:err.response?.data?.message || "Login Failed"
            }))
        }
      }
    }
  return (
    <div className='maindiv'>
      <div className='login-div'>
        <div className="title-container">
              <h1>LOGIN</h1>
        </div>
        <div className='form-container'>
          <form id="myform" onSubmit={handleLogin}>
             <input type="text" placeholder='Email' id="emailbox" value={emailbox} onChange={(e)=>{setemailbox(e.target.value);setError(prev=>({...prev,emailbox:""}))}}/> 
             {/* /*to go the error in email while typing on it by keeping the prev error */ }
            {error.emailbox &&<p className='red_text'>{error.emailbox}</p>}
            <input type="password" placeholder='Password' id="passbox" value={passbox} onChange={(e)=>{setpassbox(e.target.value); setError(prev=>({...prev,passbox:""}))}}/>
             {/* /*to go the error in passbox while typing on it by keeping the prev error */ }
            {error.passbox && <p className='red_text'>{error.passbox}</p>}
            {error.respError && <p className='red_text'>{error.respError}</p>}
            <button className="btn"  id="login_btn" >LOGIN HERE</button>
          </form>
          <p><a href="#">Forgot Password</a></p><br></br>
          <p>Don't have an account?<Link to ="/RegisterPage">Create Account</Link></p>
          
        </div>
        
      </div>
      
    </div>
  )
}
export default Login
