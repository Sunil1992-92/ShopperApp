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
        <>
        <div style={{
            backgroundImage:"url('/image/backimg.avif')",
            height:"1200px",
            backgroundSize:'cover',
            backgroundPosition:'center'
        }}>
            
        <div className="row">
            <div className="col">
                <div style={{height:'500px',width:'500px', border:'2px solid gray', margin:'50px'}} className='rounded rounded-5'>
                    <div className='d-flex justify-content-center'><span className='fs-1 fw-bold text-success'>Product Description</span></div>
                    <div>
                        <p className='mx-5'>There Are Two Tab Admin And Customer Login 
                        Admin will responsebile to handle the product details 
                        where as customer for visit the product and buy and search product product
                        </p>
                        
                    </div>
                    <div className='mx-5'>
                        <span>You Can Reagister or You Can Login By Deafault Customer Login<span className='text-danger fw-bold'>UserId: sunil_nit</span></span><br />
                        <span className='text-danger fw-bold'>Password: 123456</span>
                    </div>
                    <div className='mx-5'>
                        <span>You Can Reagister or You Can Login By Deafault Admin Login</span>
                        <span className='text-danger fw-bold'>Admin ID: ankush_nit</span><br />
                        <span className='text-danger fw-bold'>Password: 12345</span>
                    </div>
                </div>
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
                        

                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane active" id="admin_login">
                            <Admin_Login/>

                        </div>
                        <div className="tab-pane" id="customer_login">
                            <Customer_Login/>

                        </div>
                       

                    </div>

                </div>

            </div>
            
        </div>
        </div>
    </>
    )
}