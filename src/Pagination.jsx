import React, { useEffect, useState } from 'react'
import data from "./data.js";
console.log(data);

const Pagination=()=>{
    let [userData,setUserData]=userData
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts").then(res=>res.json()).then(data=>setUserData(data))
    })
    let recordsPerPage=10;
    let [pages,setPages]=useState(10)
    let totalPages=Math.ceil(data.length/recordsPerPage);
    function getRecords(){
        let firstIndex=(pages-1)*totalPages;
        let lastIndex=firstIndex+totalPages;
        return data.slice(firstIndex,lastIndex)
    }
    
    let prevPage=()=>{
        if(pages>1){
            setPages(prev=>prev-1)
        }
    }
    let nextPage=()=>{
        if(pages<totalPages){
            setPages(next=>next+1)
        }
    }
    return(
        <div>
          {getRecords().map(res=>{
          <p>{res.title}</p>
          })}
          <button disabled={pages===1} onClick={prevPage}>prev</button>
          {pages} of {totalPages}
          <button disabled={pages===totalPages} onClick={nextPage}>next</button>
          
        </div>
    );
}
export default Pagination