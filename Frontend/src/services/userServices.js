import axios from "axios";
export const register = async(userData)=>{
    const response = await axios.post(`http://localhost:5000/signup`,userData)//2nd write this,This userData goes to database and send back a response
    return response.data; //return only data from response and this data is actually the data in Register.js
}

export const login = async(userData)=>{
    console.log(userData)
    const response = await axios.post(`http://localhost:5000/login`,userData)
    return response.data;
}