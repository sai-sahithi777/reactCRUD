import React from 'react';
import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom"
import GetUsers from './pages/GetUsers';
import Error from './pages/Error';
import AddUsers from './pages/AddUsers';
import UpdateUsers from './pages/UpdateUsers';
import ApiSearching from './Components/Apisearching';
import Pagination from './Pagination';
import data from './data.js';
import SearchWeather from './SearchWeather.jsx';


const App=()=>{
  return(
    <div>
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<GetUsers/>}/>
        <Route path="/add" element={<AddUsers/>}/>
        <Route path="/edit/:id" element={<UpdateUsers/>} />
        <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
        <Route path="/pagenotfound" element={<Error/>}/>
      </Routes>
      </BrowserRouter> */}
     {/* <ApiSearching/> */}
      {/* <Pagination/>  */}
       <SearchWeather/>
    </div>
  )
}
export default App