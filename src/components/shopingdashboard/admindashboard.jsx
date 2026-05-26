// import { Link, useNavigate } from "react-router-dom"
// import { Add_Product } from "../product/addproduct"
// import { Edit_Product } from "../product/editproduct"
// import { Delete_Product } from "../product/deleteproduct"
// import { useCookies } from "react-cookie"


// export function AdminDashboard(){

//     const[cookie,setCookie,removeCookie]=useCookies(['AdminId']);
//     let navigate=useNavigate();

//     function handleSignOut(){
//         removeCookie('AdminId');
//         navigate('/customer-dashboard');
//     }


//     return(
//         <>
//         <div className="d-flex justify-content-between p-3" role="header">
//             <div>
//                 <h1>Admin Dashboard</h1>
//             </div>
//             <div>
//                 <span className="bi bi-person-circle fs-5 fw-bold"> {cookie['AdminId']} </span>
//                 <button onClick={handleSignOut} className="btn btn-danger bi bi-gear-fill mx-2">SignOut</button>
//             </div>
//         </div>
//         <div>
//             <div> 
//                 <ul className="nav nav-pills ">
//                     <li className="nav-item">
//                     <a href="#addproduct" data-bs-toggle="tab" className="nav-link">Add Product</a>
//                 </li>
//                 <li className="nav-item">
//                     <a href="#editproduct" data-bs-toggle="tab" className="nav-link mx-2">Edit Product</a>
//                 </li>
//                 <li className="nav-item">
//                     <a href="#deleteproduct" data-bs-toggle="tab" className="nav-link">Delete Product</a>
//                 </li>
//                 </ul>
//                 <div className="tab-content">
//                     <div className="tab-pane" id="addproduct">
//                             <Add_Product/>
//                     </div>
//                     <div className="tab-pane" id="editproduct">
//                             <Edit_Product/>
//                     </div>
//                     <div className="tab-pane" id="deleteproduct">
//                             <Delete_Product/>
//                     </div>

//                 </div>
//             </div>
//         </div>


//         </>
//     )
// }







import { Outlet } from "react-router-dom"
import { Link, useNavigate } from "react-router-dom"
import { Add_Product } from "../product/addproduct"
import { Edit_Product } from "../product/editproduct"
import { Delete_Product } from "../product/deleteproduct"
import { useCookies } from "react-cookie"


export function AdminDashboard() {

    const [cookie, setCookie, removeCookie] = useCookies(['AdminId']);
    let navigate = useNavigate();

    function handleSignOut() {
        removeCookie('AdminId');
        navigate('/customer-dashboard');
    }


    return (
        <>
            <div className="d-flex justify-content-between p-3" role="header">
                <div>
                    <h1>Admin Dashboard</h1>
                </div>
                <div>
                    <span className="bi bi-person-circle fs-5 fw-bold"> {cookie['AdminId']} </span>
                    <button onClick={handleSignOut} className="btn btn-danger bi bi-gear-fill mx-2">SignOut</button>
                </div>
            </div>
            <div>
                <div>
                    <ul className="nav nav-pills">
                        <li className="nav-item">
                            <Link to="/customer-dashboard/admin-dashboard/add-product" className="nav-link"> Add Product </Link>
                        </li><li className="nav-item">
                            <Link to="/customer-dashboard/admin-dashboard/edit-product/1" className="nav-link mx-2">Edit Product</Link>
                        </li>
                        <li className="nav-item">

                            <Link to="/customer-dashboard/admin-dashboard/delete-product/1" className="nav-link">Delete Product </Link> </li>
                    </ul>
                    <div>
                        <Outlet />
                    </div>
                </div>
            </div>


        </>
    )
}