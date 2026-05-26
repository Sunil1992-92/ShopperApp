import axios from "axios"
import { useFormik } from "formik"
import { useCookies } from "react-cookie"
import { Link, useNavigate } from "react-router-dom"

export function Customer_Login(props){

    const[cookie,setCookie,removeCookie]=useCookies(['CustomerId']);

    let nevigate=useNavigate()
    const formik=useFormik({
        initialValues:{
            UserId:'',
            Password:''
        },
        onSubmit:(user)=>{
            axios.get(`http://localhost:8080/getcustomers`)
            .then(response=>{
                var record =response.data.find((item)=>item.UserId===user.UserId)
                if(record){
                    if(record.Password===user.Password){
                        setCookie('CustomerId',record.UserId);
                        nevigate('/customer-dashboard')
                    }else{
                        alert('Invalid Password');
                    }
                 
                }else{
                    alert('Invalid Customer ID');
                }
            })
        }
    })

    return(
        <div>
            <form onSubmit={formik.handleSubmit} className={`p-4 ${props.width}`}>
                <dl>
                    <dt>UserId</dt>
                    <dd><input type="text" name="UserId" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Password</dt>
                    <dd><input type="password" name="Password" onChange={formik.handleChange} className="form-control" /></dd>
                </dl>
                <button type="submit" className="btn btn-primary w-100">Login</button>
                <Link to='/customer_register' className=" mt-3">New Customer! Register</Link>
            </form>

            
        </div>
    )
}