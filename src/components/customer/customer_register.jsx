import axios from "axios"
import { useFormik } from "formik";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export function Customer_Register(props) {

    const [msg, setMsg] = useState('');
    const [errorClass, setErrorClass] = useState('')

    let navigate = useNavigate();

    function VarifyCustomerId(e) {
        axios.get(`http://localhost:8080/getcustomers`)
            .then(response => {
                var record = response.data.find(user => user.UserId === e.target.value)
                if (record) {
                    setMsg('Customer Id Taken - Try Another');
                    setErrorClass('text-danger');
                } else {
                    setMsg('Customer Id Available');
                    setErrorClass('text-success');
                }
            })
    }

    const formik = useFormik({
        initialValues: {
            UserId: '',
            FirstName: '',
            LastName: '',
            DateOfBirth: new Date(),
            Email: '',
            Address: '',
            State: '',
            Country: '',
            Gender: '',
            Country: '',
            Mobile: 0,
            Password: '',
            PostalCode: 0,
            Confirm_Password: ''
        },
        validate: (values) => {
            let error = {};
            // Easy RegEx:
            // Minimum 8 characters, at least:
            // 1 uppercase letter
            // 1 lowercase letter
            // 1 number
            const passwordRegEx = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;
            if (!passwordRegEx.test(values.Password)) {
                error.Password = "Password must contain 8+ characters, uppercase, lowercase, number and special character.";

            }
            if (values.Confirm_Password !== values.Password) {
                error.Confirm_Password = "Password do not Match"
            }

            return error;


        },


        onSubmit: (customer) => {
            axios.post(`http://localhost:8080/customerregister`, customer)
                .then(() => {
                    alert('Record Successfully Saved');
                    navigate('/shoping_dashboard')
                })
        }
    })

    return (
        <div>
            <form onSubmit={formik.handleSubmit} className={`p-4 ${props.width}`}>
                <dl>
                    <dt>Customer Id</dt>
                    <dd><input type="text" name="UserId" onChange={formik.handleChange} onKeyUp={VarifyCustomerId} className="form-control" /></dd>
                    <dd className={errorClass}>{msg}</dd>
                    <dt>First Name</dt>
                    <dd><input type="text" name="FirstName" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Last Name</dt>
                    <dd><input type="text" name="LastName" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Date Of Birth</dt>
                    <dd><input type="date" name="DateOfBirth" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Email</dt>
                    <dd><input type="email" name="Email" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Gender</dt>
                    <dd><input type="radio" id="male" onChange={formik.handleChange} name="Gender" value='Male' className="mx-2" />
                        <label> Male</label>
                        <input type="radio" id="female" name="Gender" onChange={formik.handleChange} value='Female' className="mx-2" />
                        <label> Female</label>
                    </dd>
                    <dt>Address</dt>
                    <dd><input type="text" name="Address" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Postal Code</dt>
                    <dd><input type="text" name="PostalCode" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>State</dt>
                    <dd><input type="text" name="State" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Country</dt>
                    <dd><input type="text" name="Country" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Mobile</dt>
                    <dd><input type="number" name="Mobile" onChange={formik.handleChange} className="form-control" /></dd>
                    <dt>Password</dt>
                    <dd><input type="password" name="Password" value={formik.values.Password} onChange={formik.handleChange} className="form-control" /></dd>
                    <dd className="text-danger">{formik.errors.Password}</dd>
                    <dt>Confirm Password</dt>
                    <dd><input type="password" value={formik.values.Confirm_Password} onChange={formik.handleChange} onPaste={(e) => e.preventDefault()} name="Confirm_Password" className="form-control" /></dd>
                    <dd className="text-danger">{formik.errors.Password}</dd>
                </dl>
                <button type="submit" className="btn btn-primary w-100">Customer Register</button>
                <Link to='/' className="mt-3">Have Customer? Login</Link>
            </form>
        </div>
    )
}