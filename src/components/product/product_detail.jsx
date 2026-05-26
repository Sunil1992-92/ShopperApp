// import { useEffect,useState } from "react";
// import axios from "axios";
// import { useOutletContext } from "react-router-dom";
// import { Link } from "react-router-dom";



// export function Product_Detail(){

//      const[product,setProducts]=useState([]);
//        const searchStr=useOutletContext() ;

//        const filteredProduct= product.filter(item=>
//             item.title.toLowerCase().includes(searchStr.toLowerCase())
//         );
     
    
//     function LoadProduct(){
//             axios.get(`https://dummyjson.com/products`)
//             .then(response=>{
//                 setProducts(response.data.products);
//                 //console.log(response.data.products)
//             })
    
//         }

      

//         useEffect(()=>{
//             LoadProduct();
//         },[])

//     return(
//         <div>
//                 <div className="d-flex flex-wrap mt-2 mx-4 gap-2">
//             {
//                 filteredProduct.length > 0 ?(
//                     filteredProduct.map(item=>
//                     <div className="card" key={item.id} style={{width:'350px', height:'450px'}}>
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
//                             <button className="btn btn-warning w-100">Add To Cart</button>

//                         </div>
                        
//                     </div>
//                 )
//                 )
//                 :
//                 (
//                     <div className="w-100 d-flex flex-column justify-content-center align-items-center mt-3">
//                         <div >
//                         <span className="fs-1 text-danger">Sorry</span><br />
                        
//                         </div>
//                         <div className="d-flex justify-content-center align-items-center">
//                             <span className="fs-5">we could not find items</span>
//                         </div>
//                         <div>
//                             <img className="img-fluid" src=".\public\image\pagenotfound.jfif" width={400} height={400} />
//                         </div>
//                         <div>
//                             <Link to="/customer-dashboard" className="d-flex text-decoration-none fs-5 justify-content-center align-content-center">Back To Home</Link>
//                         </div>
//                     </div>
//                 )
//             }
//            </div>
//         </div>
//     )
// }




import { useContext, useEffect,useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import { Link } from "react-router-dom";
import {CategoryContext} from '../shopingdashboard/userdashboard'



export function Product_Detail(){

     const[product,setProducts]=useState([]);
       const searchStr=useOutletContext() ;
       
       //let context=useContext(CategoryContext)
       const handleAddClick = useContext(CategoryContext);

       const filteredProduct= product.filter(item=>
            item.title.toLowerCase().includes(searchStr.toLowerCase())
        );
     
    
    function LoadProduct(){
            axios.get(`https://dummyjson.com/products`)
            .then(response=>{
                setProducts(response.data.products);
                //console.log(response.data.products)
            })
    
        }

    //   function handleAddClick(product){
    //     onAddClick(product);
    //   }

        useEffect(()=>{
            LoadProduct();
        },[])

    return(
        <div>
                <div className="d-flex flex-wrap mt-2 mx-4 gap-2">
            {
                filteredProduct.length > 0 ?(
                    filteredProduct.map(item=>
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
                            <button onClick={()=>handleAddClick(item)} className="btn btn-warning w-100">Add To Cart</button>

                        </div>
                        
                    </div>
                )
                )
                :
                (
                    <div className="w-100 d-flex flex-column justify-content-center align-items-center mt-3">
                        <div >
                        <span className="fs-1 text-danger">Sorry</span><br />
                        
                        </div>
                        <div className="d-flex justify-content-center align-items-center">
                            <span className="fs-5">we could not find items</span>
                        </div>
                        <div>
                            <img className="img-fluid" src=".\public\image\pagenotfound.jfif" width={400} height={400} />
                        </div>
                        
                    </div>
                )
            }
           </div>
        </div>
    )
}

