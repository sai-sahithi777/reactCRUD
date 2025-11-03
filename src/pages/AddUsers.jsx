import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddUsers=()=>{
    let[values,setValues]=useState({email:"",name:"",username:""});
    let change=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    let x=useNavigate();
    console.log(values);
    function sendUsers(e){
        e.preventDefault();
        axios.post("http://localhost:2004/users",values)
        .then(()=>x("/"))
    }
    
    return(
    <>
    <h1>welocme to Addusers page</h1>
    <form action="">
    <input type="text" placeholder=" enter your username" name="username" onChange={change}></input>
    <input type="email" placeholder="enter your email" name="email" onChange={change}></input>
    <input type="text" placeholder="enter your name" name="name" onChange={change}></input>
    <br />
    <button id="submit" onClick={sendUsers}>Submit</button>
    
    </form>
    </>
)
}

export default AddUsers