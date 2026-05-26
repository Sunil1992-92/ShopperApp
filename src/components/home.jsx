import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import { Admin_Login } from "./admim/admin_login";
// import { Customer_Login } from "./customer/customer_login";
// //

// export function Home(){

//     return(
//         <div className="position-relative vh-100">
//             <img src="./public/image/backimg.avif" className="w-100 h-100 position-absolute top-0 start-0 object-fit-cover"/>
//                 <div className="row">
//             <div className="col">
                
//             </div>
//             <div className="col">
//                 <div className="mt-5 ms-5 pe-4 rounded rounded-2 w-75">
//                     <ul className="nav nav-pills">
//                         <li className="nav-item">
//                             <a href="#admin_login" data-bs-toggle="tab" className="nav-link active">Admin</a>
//                         </li>
//                         <li className="nav-item">
//                             <a href="#customer_login" data-bs-toggle="tab" className="nav-link">Customer Login</a>

//                         </li>
//                         <li className="nav-item">
//                             <a href="#customerdashboard" data-bs-toggle="tab" className="nav-link">Shoping</a> 

//                         </li>

//                     </ul>
//                     <div className="tab-content">
//                         <div className="tab-pane active" id="admin_login">
//                             <Admin_Login/>

//                         </div>
//                         <div className="tab-pane" id="customer_login">
//                             <Customer_Login/>

//                         </div>
//                         <div className="tab-pane" id="customerdashboard">
                                
//                         </div>

//                     </div>

//                 </div>

//             </div>
            
//         </div>
//         </div>
//     )
// }

















import { Admin_Login } from "./admim/admin_login";
import { Customer_Login } from "./customer/customer_login";
//

export function Home(){

    return(
        <div className="row">
            <div className="col">
                
            </div>
            <div className="col">
                <div className="mt-5 ms-5 pe-4 rounded rounded-2 w-75">
                    <ul className="nav nav-pills">
                        <li className="nav-item">
                            <a href="#admin_login" data-bs-toggle="tab" className="nav-link active">Admin</a>
                        </li>
                        <li className="nav-item">
                            <a href="#customer_login" data-bs-toggle="tab" className="nav-link">Customer Login</a>

                        </li>
                        <li className="nav-item">
                            <a href="#customerdashboard" data-bs-toggle="tab" className="nav-link">Shoping</a> 

                        </li>

                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane active" id="admin_login">
                            <Admin_Login/>

                        </div>
                        <div className="tab-pane" id="customer_login">
                            <Customer_Login/>

                        </div>
                        <div className="tab-pane" id="customerdashboard">
                                
                        </div>

                    </div>

                </div>

            </div>
            
        </div>

    )
}