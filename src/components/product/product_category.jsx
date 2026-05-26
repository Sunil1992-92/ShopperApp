// import axios from "axios";
// import { useEffect, useState } from "react"
// import { useParams } from "react-router-dom";
// import { Link } from "react-router-dom";

// export function LoadProduct_Category() {

//     const [product, setProduct] = useState([]);

//     let param = useParams();

//     useEffect(() => {
//         axios.get(`https://dummyjson.com/products/category/${param.category}`)
//             .then(response => {
//                 setProduct(response.data.products);
//                 console.log("Params:", param);
//                 console.log("Category:", param.category);
//             })
//     }, [param.category])



//     return (
//         <div>
//             <div className="d-flex justify-content-center align-items-center">
//                 <Link to="/customer-dashboard" className="bi bi-arrow-left fs-4 "></Link>
//                 <h4 className="mt-3 ms-3 text-primary text-uppercase text-decoration-underline">
//                     {param.category}
//                 </h4>

//             </div>

//             <div className="d-flex flex-wrap mt-3 mx-4 gap-2">

//                 {
//                     product.map(item =>
//                         <>

//                             <div className="card" key={item.id} style={{ width: '350px', height: '450px' }}>
//                                 <img src={item.thumbnail} className="card-img-top" width={90} height={150} />
//                                 <div className="card-header d-flex justify-content-between">
//                                     <div>
//                                         <span className="fs-5 fw-bold">{item.title}</span>
//                                     </div>
//                                     <div>
//                                         <span>&#8377;{item.price} </span>
//                                     </div>

//                                 </div>
//                                 <div className="card-body">
//                                     <ul>
//                                         <li>Brand: {item.brand}</li>
//                                         <li>Rating: {item.rating}</li>
//                                         <li>Stock: {item.stock}</li>
//                                         <li>Category:{item.category}</li>
//                                         <li>Warrenty {item.warrantyInformation}</li>
//                                     </ul>

//                                 </div>
//                                 <div className="card-footer">
//                                     <button className="btn btn-warning w-100">Add To Cart</button>

//                                 </div>

//                             </div>
//                         </>
//                     )
//                 }
//             </div>


//         </div>
//     )
// }








import axios from "axios";
import { useEffect, useState,useContext } from "react"
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import {CategoryContext} from '../shopingdashboard/userdashboard'

export function LoadProduct_Category() {

    const [product, setProduct] = useState([]);
    const handleAddClick = useContext(CategoryContext);

    let param = useParams();

    useEffect(() => {
        axios.get(`https://dummyjson.com/products/category/${param.category}`)
            .then(response => {
                setProduct(response.data.products);
                console.log("Params:", param);
                console.log("Category:", param.category);
            })
    }, [param.category])



    return (
        <div>
            <div className="d-flex justify-content-center align-items-center">
                <Link to="/customer-dashboard" className="bi bi-arrow-left fs-4 "></Link>
                <h4 className="mt-3 ms-3 text-primary text-uppercase text-decoration-underline">
                    {param.category}
                </h4>

            </div>

            <div className="d-flex flex-wrap mt-3 mx-4 gap-2">

                {
                    product.map(item =>
                        <>

                            <div className="card" key={item.id} style={{ width: '350px', height: '450px' }}>
                                <img src={item.thumbnail} className="card-img-top" width={90} height={150} />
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
                        </>
                    )
                }
            </div>


        </div>
    )
}










