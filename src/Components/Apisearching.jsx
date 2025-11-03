import axios from "axios";
import React,{useEffect,useState} from "react";
const Apisearching=()=>{
    let [products,setProducts]=useState([]);
    let [images,setImages]=useState([]);
    let [changeProducts,setProductchange]=useState("");
    let [changeImage,setImageChange]=useState("");
    let SearchProducts=(e)=>{
        setProductChange(e.target.value);
    }
    let SearchImages=(e)=>{
        setImageChange(e.target.value);
    };
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
            .then(res=>res.json()).then(data=>setProductchange(data)).catch(err=>console.log(err))
        axios.get(`https://pixabay.com/api/?key=52957971-f4c520debdbb450aba6b1a656&q=yellow+flowers&image_type=photo&pretty=true`).then(res=>setImages(res.data.hits)).catch(err=>console.log(err))
        },[changeImage])
    console.log(products);
    console.log(images);
return(
        <div>
            <h1>hii</h1>
            <h1>products api fetching</h1>
            <input type="text" placeholder="search your products" onChange={SearchProducts}/>
            {products.filter(res=>res.title.toLowerCase().includes(changeProducts)).map(res=>{
                <p key={res.id}>{res.title}</p>
            })}
            <h1>images api fetching</h1>
            <input type="text" placeholder="search images" onChange={SearchImages}/>
            <br />
            {images.map(res=>{
                <img key={res.id} src={res.webformatURL} alt="" style={{width:"200px"}}></img>
            })}
            
        </div>
    );
}
export default Apisearching