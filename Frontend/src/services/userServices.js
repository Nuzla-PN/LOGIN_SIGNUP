//3
import axios from "axios";
const API_URL = import.meta.env.VITE_BASE_URL

export const register = async(userData)=>{
    const response = await axios.post(`${API_URL}/signup`,userData)//2nd write this,This userData goes to database and send back a response
    return response.data; //return only data from response and this data is actually the data in Register.js
}

export const login = async(userData)=>{
    console.log(userData)
    const response = await axios.post(`${API_URL}/login`,userData)
    return response.data;
}