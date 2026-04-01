import {useState,useEffect} from "react";
import './Products.css'

function Products(){
    const [product,setProduct]= useState([]);
    const [count,setCount] = useState(1)

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>setProduct(data.products));
    },[]);
    console.log(product)


    return(
        <div>
            <h1 className="h1">Products</h1>
            <button onClick={()=>setCount(count+1)}>Add</button>
                <h2>Products Count Increase : {count}</h2>
                <br/>
            <button onClick={()=>setCount(count-1)}>Add</button>
                <h2>Products Count Decrease : {count}</h2>
           <center>
             <div className="main">
                
                {product.filter(item=>item.id===count).map(item=>(
                    <div className="box" key={item.id}>
                        <h4>{item.title}</h4>
                        <img className="img" src={item.images}/>
                    </div>
                ))}
            </div>
           </center>

        </div>
    )

}

export default Products;
