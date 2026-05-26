import axios from "axios";
import { useEffect, useState } from "react";

export function Product() {

    const [products, setProducts] = useState([]);

    function LoadProducts() {
        axios.get("http://127.0.0.1:8080/products")
            .then(response => {
                setProducts(response.data);
                console.log(response.data);
            })
            .catch(error => {
                console.log("API Error:", error);
            });
    }

    useEffect(() => {
        LoadProducts();
    }, []);

    return (
        <div>
            <h1>Products</h1>

            <div>
                {
                    products.map((item) => (
                        <ul key={item._id?.$oid || item.Id}>
                            <li>Id: {item.Id}</li>
                            <li>Title: {item.Title}</li>
                            <li>Price: {item.Price}</li>
                            <li>Description: {item.Description}</li>
                            <li>Category: {item.Category}</li>
                        </ul>
                    ))
                }
            </div>
        </div>
    );
}