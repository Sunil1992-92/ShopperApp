// import { Link, useNavigate } from "react-router-dom"
// import { useFormik } from "formik";
// import axios from "axios";

// export function Admin_Login(props){

//   let navigate=useNavigate();
//   const formik=useFormik({
//     initialValues:{
//         UserId:'',
//         Password:''
//     },
//     onSubmit:(user)=>{
//         axios.get(`http://localhost:8080/getadmin`)
//         .then(response=>{
//             console.log(response.data);
//             var record=response.data.find((item)=>item.UserId===user.UserId)
//             if(record){
//                 if(record.Password===user.Password){
//                    // navigate('/admin-dashboard');
//                    navigate('/customer-dashboard/admin-dashboard');
//                 }else{
//                     alert('Invalid Password');
//                 }
//             }else{
//                 alert('Invalid User ID');
//             }
//         })
//     }
//   })
    
//     return(
//         <div>
//             <form onSubmit={formik.handleSubmit} className={`p-4 ${props.width}`}>
//                 <dl>
//                     <dt>Admin ID</dt>
//                     <dd><input type="text" name="UserId" onChange={formik.handleChange} className="form-control" /></dd>
//                     <dt>Password</dt>
//                     <dd><input type="password" name="Password" onChange={formik.handleChange} className="form-control" /></dd>
//                 </dl>
//                 <button type="submit" className="btn btn-primary w-100">Login</button>
//                 <Link to='/admin_register' className="mt-3">Admin Register</Link>
//             </form>
//         </div>
//     )
// }

// This Logic will be written by when createing a admin-dashboard 

import { Link, useNavigate } from "react-router-dom"
import { useFormik } from "formik";
import axios from "axios";
import { useCookies } from "react-cookie";

export function Admin_Login(props){

    const[cookis,setCookie,removeCookie]=useCookies(['AdminId'])

  let navigate=useNavigate();
  const formik=useFormik({
    initialValues:{
        UserId:'',
        Password:''
    },
    onSubmit:(user)=>{
        axios.get(`http://localhost:8080/getadmin`)
        .then(response=>{
            console.log(response.data);
            var record=response.data.find((item)=>item.UserId===user.UserId)
            if(record){
                if(record.Password===user.Password){
                   // navigate('/admin-dashboard');
                   setCookie('AdminId',record.UserId);
                   navigate('/customer-dashboard/admin-dashboard');
                }else{
                    alert('Invalid Password');
                }
            }else{
                alert('Invalid User ID');
            }
        })
    }
  })
    
    return(
        <div>
            
            <form onSubmit={formik.handleSubmit} className={`p-4 ${props.width}`}>
                <dl>
                    <dt>Admin ID</dt>
                    <dd><input type="text" name="UserId" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Password</dt>
                    <dd><input type="password" name="Password" onChange={formik.handleChange} className="form-control" /></dd>
                </dl>
                <button type="submit" className="btn btn-primary w-100">Login</button>
                <Link to='/admin_register' className="mt-3">Admin Register</Link>
            </form>
        </div>
    )
}