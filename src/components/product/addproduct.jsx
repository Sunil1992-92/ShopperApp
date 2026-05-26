// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useFormik } from "formik";
// import axios from "axios";
// import { ProductDetailAdmin } from "./product_Add_Delete";

// export function Add_Product() {

//     const [product, setProduct] = useState({});
//     const[categories,setCategories]=useState([]);
//     const [preview,setPreview] = useState("");
//     let navigate = useNavigate();

//     const formik = useFormik({
//         initialValues: {
//             title: '',
//             price: 0,
//             stock: 0,
//             category: '',
//             rating:0,
//             warrantyInformation:0,
//             thumbnail:null

//         },
//         onSubmit:(addproduct)=>{
//             axios.post(`https://dummyjson.com/products/add`,addproduct)
//             .then((response)=>{
//                 setProduct(response.data)
//                 console.log(response.data);
//                 alert('Product Added')
//                 //navigate('/admin-dashboard')
//                 //navigate('/customer-dashboard');
//                 localStorage.setItem("product",JSON.stringify(response.data))
//             })
//         }
//     })

//     function LoadCategory(){
//         axios.get(`https://dummyjson.com/products/categories`)
//         .then(response=>{
//             setCategories(response.data)
//         })
//     }




//     useEffect(()=>{
//         LoadCategory();
//         const saved =
//         JSON.parse(localStorage.getItem("product"))
//     },[])


//     return (
//         <div className="row">
//             <div className="col">
//                 <form onSubmit={formik.handleSubmit}>
//                     <h1>Add Product</h1>
//                     <input type="file" className="form-control w-50" onChange={(e)=>{formik.setFieldValue("thumbnail", e.target.files[0]);setPreview(URL.createObjectURL(e.target.files[0]
//             )
//         );

//     }}
// />
//                     <dl>
//                         <dt>Product Titel</dt>
//                         <dd><input type="text" name="title" onChange={formik.handleChange} placeholder="Product title" className="form-control w-50" /></dd>
//                         <dt>Category</dt>
//                         <dd>
//                             <select onChange={formik.handleChange} className="form-select w-50" name="category">
//                                 {
//                                     categories.map(item=>
//                                         <option value={item.slug} key={item.slug}>
//                                             {item.name}
//                                         </option>
//                                     )
//                                 }
//                             </select>
//                         </dd>
//                         <dt>Warrenty Period</dt>
//                         <dd><input type="number" name="warrantyInformation" onChange={formik.handleChange} placeholder="24 Month standered" className="form-control w-50" /></dd>
//                         <dt>Unit Price</dt>
//                         <dd><input type="number" name="price" onChange={formik.handleChange} className="form-control w-50" /></dd>
//                         <dt>Current Stock</dt>
//                         <dd><input type="number" name="stock" onChange={formik.handleChange} className="form-control w-50" /></dd>
//                         <dt>Product Rating</dt>
//                         <dd><input type="number" name="rating" onChange={formik.handleChange} className="form-control w-50" /></dd>
//                     </dl>
//                     <div>
//                         <button className="btn mx-2">Cancel</button>
//                         <button type="submit" className="btn btn-success">Add Product</button>
//                     </div>

//                 </form>

//             </div>
//             <div className="col">
//                 <div className="d-flex">
//                     <ProductDetailAdmin product={product} preview={preview}/>
//                 </div>
//             </div>

//         </div>
//     )
// }






// Here this component5 are store in localStorage becaue if we are try to add delete like CRUD
// operation dummyjson are temporary allow if page refresh then data will be distroy so we use 
// local storage for permanently store while removing explicitly. "this code successfully run but"
// this code are use are local storage 
//<Link to="/admin-dashboard/add-product"className="nav-link btn btn-success"> Add Product</Link>



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import axios from "axios";
import { ProductDetailAdmin } from "./product_Add_Delete";
import { Link } from "react-router-dom";

export function Add_Product() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [preview, setPreview] = useState("");
    let navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            title: '',
            price: 0,
            stock: 0,
            category: '',
            rating: 0,
            warrantyInformation: 0,
            thumbnail: null

        },
        // onSubmit: (addproduct) => {
        //     axios.post(`https://dummyjson.com/products/add`, addproduct)
        //         .then((response) => {
        //             const newProduct = {
        //                 ...response.data,
        //                 preview: preview
        //             };
        //             const updatedproducts = [...products, newProduct];
        //             setProduct(updatedproducts);
        //             localStorage.setItem("products", JSON.stringify(updatedproducts));
        //             alert('Product Added');
        //         })
        // }
        onSubmit: (addproduct) => {

            const newProduct = {

                ...addproduct,

                preview: preview

            };

            let updatedProducts;

            if (editIndex === null) {

                updatedProducts = [
                    ...products,
                    newProduct
                ];

            } else {

                updatedProducts = [...products];

                updatedProducts[editIndex] =
                    newProduct;

            }

            setProducts(updatedProducts);

            localStorage.setItem(
                "products",
                JSON.stringify(updatedProducts)
            );

            setEditIndex(null);

            alert(
                editIndex === null
                    ? "Product Added"
                    : "Product Updated"
            );

        }
    })

    function LoadCategory() {
        axios.get(`https://dummyjson.com/products/categories`)
            .then(response => {
                setCategories(response.data)
            })
    }


    function DeleteProduct(index) {

        const updatedProducts =
            products.filter((item, i) =>
                i !== index
            );

        setProducts(updatedProducts);

        localStorage.setItem(
            "products",
            JSON.stringify(updatedProducts)
        );

    }

    function EditProduct(index) {

        setEditIndex(index);

        formik.setValues(products[index]);

        setPreview(products[index].preview);

    }



    useEffect(() => {
        LoadCategory();
        const savedProducts = JSON.parse(localStorage.getItem("products"));
        if (savedProducts) {
            setProducts(savedProducts);
        }
    }, [])


    return (
        <div className="row">
            <div className="col">
                <form onSubmit={formik.handleSubmit}>
                    <h1>Add Product</h1>
                    <input type="file" className="form-control w-50" onChange={(e) => {
                        formik.setFieldValue("thumbnail", e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0]
                        )
                        );

                    }}
                    />
                    <dl>
                        <dt>Product Titel</dt>
                        <dd><input type="text" value={formik.values.title} name="title" onChange={formik.handleChange} placeholder="Product title" className="form-control w-50" /></dd>
                        <dt>Category</dt>
                        <dd>
                            <select value={formik.values.category} onChange={formik.handleChange} className="form-select w-50" name="category">
                                {
                                    categories.map(item =>
                                        <option value={item.slug} key={item.slug}>
                                            {item.name}
                                        </option>
                                    )
                                }
                            </select>
                        </dd>
                        <dt>Warrenty Period</dt>
                        <dd><input type="number" value={formik.values.warrantyInformation} name="warrantyInformation" onChange={formik.handleChange} placeholder="24 Month standered" className="form-control w-50" /></dd>
                        <dt>Unit Price</dt>
                        <dd><input type="number" value={formik.values.price} name="price" onChange={formik.handleChange} className="form-control w-50" /></dd>
                        <dt>Current Stock</dt>
                        <dd><input type="number" value={formik.values.stock} name="stock" onChange={formik.handleChange} className="form-control w-50" /></dd>
                        <dt>Product Rating</dt>
                        <dd><input type="number" value={formik.values.rating} name="rating" onChange={formik.handleChange} className="form-control w-50" /></dd>
                    </dl>
                    <div>
                    <button type="submit" className="btn btn-success">Add</button>
                    <button className="btn mx-2">Cancel</button>
                    
                    </div>

                </form>

            </div>
            <div className="col">
                <div className="d-flex">
                    <ProductDetailAdmin products={products}
                        EditProduct={EditProduct}
                        DeleteProduct={DeleteProduct} />
                </div>
            </div>

        </div>
    )
}