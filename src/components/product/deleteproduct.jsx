import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
export function Delete_Product(){

    const[products,setProducts]=useState([]);
    let param=useParams();
    let navigate=useNavigate();

    function LoadProduct(){
        axios.get(`https://dummyjson.com/products/${param.id}`)
        .then(response=>{
            setProducts(response.data);
            //console.log(response.data);
        })
        }

        function handleDeleteClick(){
            axios.delete(`https://dummyjson.com/products/${param.id}`)
            .then(()=>{
                alert('Product Deleted');
                navigate('/customer-dashboard/admin-dashboard');
            })
        }


        useEffect(()=>{
            LoadProduct();
        },[])

    return (
        <div>
            <h1>Delete Product</h1>
            <div>
               
                    <div className="row">
                        <div className="col-3">
                            <img src={products.thumbnail} height={150} width={200} />

                        </div>
                        <div className="col-9">
                            <dl>
                           
                            <dt>Title</dt>
                            <dd>{products.title}</dd>
                            <dt>Warrenty Period</dt>
                            <dd>{products.warrantyInformation}</dd>
                            <dt>Unit Price</dt>
                            <dd>{products.price}</dd>
                            <dt>Current Stock</dt>
                            <dd>{products.stock}</dd>
                            <dt>Product Rating</dt>
                            <dd>{products.rating}</dd>
                        </dl>
                        </div>

                    </div>

            </div>
                <button onClick={handleDeleteClick} className="btn btn-primary">Yes</button>
                <Link to={`/customer-dashboard/admin-dashboard`} className="mx-2">No</Link>
        </div>
    )
}