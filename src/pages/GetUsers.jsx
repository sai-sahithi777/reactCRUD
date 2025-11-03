import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
const GetUsers=()=>{
    let [users,setUsers]=useState([]);
    useEffect(()=>{
        axios.get("http://localhost:2004/users")
        .then(res=>setUsers(res.data));
    },);
    function deletes(id){
        console.log(id);
        axios.delete(`http://localhost:2004/users/${id}`)
        .then(res=>console.log(res.data));
        
        
    }
 return(
        <div>
       <h1>Welcome to CRUD Operations</h1>
       <Link to="/add">
         <button>Add+</button>
       </Link>
       
       <table border={1}>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>UserName</th>
                <th>Email</th>
                <th>Opeartions</th>
            </tr>
        </thead>
        <tbody>
            {users.map((user,ind)=>{
                return <tr key={user.id}>
                <td>{ind+1}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                    <Link to={`/edit/${user.id}`}>
                    <button>Update</button>
                    </Link>
                    
                 <button onClick={()=>deletes(`${user.id}`)}>delete</button> </td>
                
                </tr>
            })}
            </tbody>
       </table>
       </div>
    )
}
export default GetUsers