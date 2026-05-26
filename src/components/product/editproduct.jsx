import { useNavigate, useParams } from "react-router-dom";
import { ProductDetailAdmin } from "./product_Add_Delete";
import { useFormik } from "formik";
import axios from "axios";
import { useEffect } from "react";

export function Edit_Product() {

    let param = useParams();
    let navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            title: '',
            thumbnail: '',
            category: '',
            warrantyInformation: '',
            price: 0,
            rating: 0,
            stock: 0
        },

        onSubmit: (editdata) => {
            const formdata = new FormData();
            formdata.append("title", editdata.title);
            formdata.append("category", editdata.category);
            formdata.append("warrantyInformation", editdata.warrantyInformation);
            formdata.append("price", editdata.price);
            formdata.append("rating", editdata.rating);
            formdata.append("stock", editdata.stock);

            if (editdata.thumbnail instanceof File) {
                formdata.append("thumbnail", editdata.thumbnail);
            }



            axios.put(`https://dummyjson.com/products/${param.id}`,
                formdata,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )
                .then(() => {
                    console.log(param.data);
                    alert("Updated sucessfully");
                    // navigate('/admin-dashboard')
                    navigate('/customer-dashboard/admin-dashboard')

                })
        }

    })

    function LoadData() {
        axios.get(`https://dummyjson.com/products/${param.id}`)
            .then(response => {
                console.log(response.data);
                formik.setValues(response.data);
            })
    }

    useEffect(() => {
        LoadData();
    }, [param.id])



    return (
        <>
            <div className="row">
                <div className="col">
                    <form onSubmit={formik.handleSubmit}>
                        <h1>Edit Product</h1>
                        <input type="file" name="thumbnail" onChange={(e) => formik.setFieldValue("thumbnail", e.target.files[0])} className="form-control w-50" />
                        {
                            formik.values.thumbnail && (
                                <img src={typeof formik.values.thumbnail === "string" ? formik.values.thumbnail : URL.createObjectURL(formik.values.thumbnail)} width="150" alt="Product" />
                            )
                        }
                        <dl>
                            <dt>Product Titel</dt>
                            <dd><input type="text" name="title" value={formik.values.title} onChange={formik.handleChange} placeholder="Product title" className="form-control w-50" /></dd>
                            <dt>Category</dt>
                            <dd>
                                <select name="category" value={formik.values.category} onChange={formik.handleChange} className="form-select w-50">
                                    <option value=""> Category name</option>
                                    <option value="beauty">Beauty</option>
                                    <option value="fragrances">Fragrances</option>
                                    <option value="furniture">Furniture</option>
                                    <option value="groceries">Groceries</option>
                                </select>
                            </dd>
                            <dt>Warrenty Period</dt>
                            <dd><input type="text" name="warrantyInformation" value={formik.values.warrantyInformation} onChange={formik.handleChange} placeholder="24 Month standered" className="form-control w-50" /></dd>
                            <dt>Unit Price</dt>
                            <dd><input type="number" value={formik.values.price} onChange={formik.handleChange} name="price" className="form-control w-50" /></dd>
                            <dt>Current Stock</dt>
                            <dd><input type="number" value={formik.values.stock} onChange={formik.handleChange} name="stock" className="form-control w-50" /></dd>
                            <dt>Product Rating</dt>
                            <dd><input type="number" name="rating" value={formik.values.rating} onChange={formik.handleChange} className="form-control w-50" /></dd>
                        </dl>
                        <div>
                            <button type="submit" className="btn btn-success">Save Product</button>
                            <button className="btn mx-2">Cancel</button>
                        </div>

                    </form>

                </div>
                <div className="col">
                    <div className="d-flex">
                        <ProductDetailAdmin />
                    </div>
                </div>

            </div>


        </>
    )
}













