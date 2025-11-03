import React, { useEffect,useState} from "react";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateUsers=()=>{
    // let params=useParams();
    // let paramsId=params.id;
    // console.log(paramsId);
     let {id}=useParams();
    // console.log(id);
    let [values,setValues]=useState({username:"",name:"",email:""});
    useEffect(()=>{
      axios.get(`http://localhost:2004/users/${id}`)
      .then(res=>setValues(res.data))
    },[]);
    let navigate=useNavigate();
    console.log(values);
    let change=(e)=>{
        setValues({...values,[e.target.name]:e.target.value});
    }
    function updateUser(e){
        e.preventDefault()
        axios.put(`http://localhost:2004/users/${id}`,values)
        .then(()=>navigate("/"))
    }
    return(
   <div>
    <h1> Update Users Page</h1>
    <form action="">
    <input type="text" placeholder=" enter your username" name="username" onChange={change} value={values.username}></input>
    <input type="email" placeholder="enter your email" name="email" onChange={change} value={values.email}></input>
    <input type="text" placeholder="enter your name" name="name" onChange={change} value={values.name}></input>
    <br />
    <button id="submit" onClick={updateUser} >Submit</button>
    
    </form>
    </div>
    )
}
    
    
export default UpdateUsers

