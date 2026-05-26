import axios from "axios";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useFormik } from "formik";

export function Admin_Register(props){
    const[msg,setMsg]=useState('');
    const[errorClass,setErrorClass]=useState('');

    let navigate=useNavigate();

    function VarifyUser(e){
        axios.get(`http://localhost:8080/getadmin`)
        .then(response=>{
            var record=response.data.find(user=>user.UserId===e.target.value);
            if(record){
                setMsg('Admin ID Taken - Try Another');
                setErrorClass('text-danger')
            }else{
                setMsg('Admin Id Availabel');
                setErrorClass('text-success')
            }
        })

    }

    const formik=useFormik({
        initialValues:{
            UserId:'',
            FirstName:'',
            LastName:'',
            Password:''
        },
        onSubmit:(admin)=>{
            axios.post(`http://localhost:8080/adminregister`,admin)
            .then(()=>{
                alert(`Registered Successfully`);
                navigate('/shoping_dashboard')
            })
        }
    })


    return(
        <div>
            <form onSubmit={formik.handleSubmit} className={`p-4 ${props.width}`}>
                <dl>
                    <dt>User ID</dt>
                    <dd><input type="text" name="UserId" onChange={formik.handleChange} onKeyUp={VarifyUser} className="form-control" /></dd>
                    <dd className={errorClass}>{msg}</dd>
                    <dt>First Name</dt>
                    <dd><input type="text" name="FirstName" onChange={formik.handleChange} className="form-control"/></dd>
                    <dt>Last Name</dt>
                    <dd><input type="text" name="LastName" onChange={formik.handleChange} className="form-control"/></dd>
                    <dt>Password</dt>
                    <dd><input type="text" name="Password" onChange={formik.handleChange} className="form-control"/></dd>
                </dl>
                <button type="submit" className="btn btn-primary w-100">Admin Register</button>
                <Link to='/' className="mt-3">Have Admin! Login</Link>
            </form>

        </div>
    )
}