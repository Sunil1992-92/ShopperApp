// import { useEffect, useState } from "react";
// import axios from "axios";


// export function ProductDetailAdmin({product,preview}) {

//     const [products, setProducts] = useState([]);
//     //const [category,setCategory]=useState([])

//     function LoadProduct() {
//         axios.get(`https://dummyjson.com/products`)
//             .then(response => {
//                 setProducts(response.data.products);
//                 //console.log(response.data.products)
//             })

//     }

//     useEffect(()=>{
//         LoadProduct();
//     },[])

//     return (
//         <div className="d-flex flex-wrap gap-2">
//            {
//             products.map((item)=>
//                  <div className="card" key={item.id} style={{width:'350px', height:'450px'}}>
//                         <img src={item.thumbnail} className="card-img-top" width={90} height={150}/>
//                         <div className="card-header d-flex justify-content-between">
//                             <div>
//                                 <span className="fs-5 fw-bold">{item.title}</span>
//                             </div>
//                             <div>
//                                 <span>&#8377;{item.price} </span>
//                             </div>

//                         </div>
//                         <div className="card-body">
//                             <ul>
//                                 <li>Brand: {item.brand}</li>
//                                 <li>Rating: {item.rating}</li>
//                                 <li>Stock: {item.stock}</li>
//                                 <li>Category:{item.category}</li>
//                                 <li>Warrenty {item.warrantyInformation}</li>
//                             </ul>

//                         </div>
//                         <div className="card-footer">
//                             <button className="btn btn-warning bi bi-pen-fill"></button>
//                             <button className="btn btn-danger mx-2 bi bi-trash-fill"></button>
                            

//                         </div>
                        
//                     </div>
//             )
//            }
                
//         </div>
//     )
// }

  
// This Code will be write for editing a data 



import { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import { Link } from "react-router-dom";


export function ProductDetailAdmin({product,preview}) {

    const [products, setProducts] = useState([]);
    //const [category,setCategory]=useState([])

    function LoadProduct() {
        axios.get(`https://dummyjson.com/products`)
            .then(response => {
                setProducts(response.data.products);
                //console.log(response.data.products)
            })

    }

    useEffect(()=>{
        LoadProduct();
    },[])

    return (
        <div className="d-flex flex-wrap gap-2">
           {
            products.map((item)=>
                 <div className="card" key={item.id} style={{width:'350px', height:'450px'}}>
                        <img src={item.thumbnail} className="card-img-top" width={90} height={150}/>
                        <div className="card-header d-flex justify-content-between">
                            <div>
                                <span className="fs-5 fw-bold">{item.title}</span>
                            </div>
                            <div>
                                <span>&#8377;{item.price} </span>
                            </div>

                        </div>
                        <div className="card-body">
                            <ul>
                                <li>Brand: {item.brand}</li>
                                <li>Rating: {item.rating}</li>
                                <li>Stock: {item.stock}</li>
                                <li>Category:{item.category}</li>
                                <li>Warrenty {item.warrantyInformation}</li>
                            </ul>

                        </div>
                        <div className="card-footer">
                            <Link to={`/customer-dashboard/admin-dashboard/edit-product/${item.id}`} className="btn btn-warning bi bi-pen-fill"></Link>
                            <Link to={`/customer-dashboard/admin-dashboard/delete-product/${item.id}`} className="btn btn-danger mx-2 bi bi-trash-fill"></Link>
                            

                        </div>
                        
                    </div>
            )
           }
                
        </div>
    )
}







// This Code excute when using local storage becasuse we store the data in browser memory and 
// perform edit and delete like operation 



// import { useEffect, useState } from "react";
// import axios from "axios";


// export function ProductDetailAdmin({products=[],DeleteProduct,EditProduct}) {

  

//     return (
//         <div className="d-flex flex-wrap gap-2">
//            {
//                 products.length > 0 ?
//                 products.map((item,index) =>
//                  <div className="card" key={index} style={{width:'350px', height:'450px'}}>
//                         <img src={item.preview} className="card-img-top" width={90} height={150}/>
//                         <div className="card-header d-flex justify-content-between">
//                             <div>
//                                 <span className="fs-5 fw-bold">{item.title}</span>
//                             </div>
//                             <div>
//                                 <span>&#8377;{item.price} </span>
//                             </div>

//                         </div>
//                         <div className="card-body">
//                             <ul>
//                                 <li>Brand: {item.brand}</li>
//                                 <li>Rating: {item.rating}</li>
//                                 <li>Stock: {item.stock}</li>
//                                 <li>Category:{item.category}</li>
//                                 <li>Warrenty {item.warrantyInformation}</li>
//                             </ul>

//                         </div>
//                         <div className="card-footer">
//                             <button onClick={()=>EditProduct(index)} className="btn btn-warning bi bi-pen-fill"></button>
//                             <button onClick={()=>DeleteProduct(index)} className="btn btn-danger mx-2 bi bi-trash-fill"></button>
                            

//                         </div>
                        
//                     </div>
//                 )
//                     :
//                     <div>
//                         <h1>No Product Preview</h1>
//                     </div>
//            }
                
//         </div>
//     )
// }
