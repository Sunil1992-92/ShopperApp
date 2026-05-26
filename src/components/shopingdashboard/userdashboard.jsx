// import { useEffect, useState } from "react";
// import { useCookies } from "react-cookie"
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Outlet } from "react-router-dom";
// import { Product_Detail } from "../product/product_detail";


// export function UserDashboard() {

//     const [categories, setCategories] = useState([]);
//     const [searchStr, setSearchStr] = useState('')
//     const [cookie, setCookie, removeCookie] = useCookies(['UserId']);
//     let navigate = useNavigate();

//     function LoadCategory() {
//         axios.get("https://dummyjson.com/products/categories")
//             .then(response => {
//                 setCategories(response.data);
//                 //console.log(response.data);
//             })

//     }



//     useEffect(() => {
//         LoadCategory();

//     }, [])

//     function handleSearchString(e) {
//         setSearchStr(e.target.value);
//     }

//     function handleSignOut() {
//         removeCookie('UserId');
//         navigate('/login');
//     }

//     return (
//         <>
//             <header className="d-flex justify-content-between p-4" style={{ background: 'rgb(15, 118, 110)', color: '#FFFFFF' }}>
//                 <div>
//                     <span className="fs-3 fw-bold bi bi-bag-check-fill text-danger">I-Shop</span>
//                 </div>
//                 <div>
//                     <div className="input-group">
//                         <input type="text" onChange={handleSearchString} placeholder="search products" className="form-control" style={{ width: '450px' }} />
//                         <button className="btn btn-warning bi bi-search"></button>
//                     </div>
//                 </div>
//                 <div>
//                     <span className="bi bi-person-circle mx-2"><span className="fs-5 fw-bold mx-2">{cookie['UserId']}</span></span>
//                     <button onClick={handleSignOut} className="mx-2 btn btn-danger bi bi-gear-fill"> Signout</button>
//                     <button className="mx-2 fs-5 fw-bold btn btn-warning bi bi-cart4 badge position-relative">
//                         <span className="badge rounded rounded-pill bg-primary position-absolute ">5</span>
//                     </button>
//                 </div>

//             </header>
//             <div className="p-2" style={{ background: 'rgba(26, 227, 210, 0.11)', color: '#131212' }}>
//                 <button className="btn bi bi-justify" data-bs-toggle="offcanvas" data-bs-target="#offcanvas"> All</button>
//                 <button className="btn">Home</button>
//                 <button className="btn">About Us</button>
//                 <button className="btn">Contact</button>
//             </div>
//             <div className="offcanvas offcanvas-start" id="offcanvas">
//                 <div className="offcanvas-header">
//                     <span className="offcanvas-title fs-4 fw-bold">Category</span>
//                     <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>

//                 </div>
//                 <div className="offcanvas-body">
//                     <ul className="list-unstyled">
//                         {
//                             categories.map(item =>
//                                 <li key={item.slug}> <Link className="btn btn-dark my-2 w-100" to={`/customer-dashboard/product/${item.slug}`}>{item.name.toUpperCase()}</Link></li>
//                             )
//                         }
//                     </ul>

//                 </div>

//             </div>
//             <main>
//                 <Outlet context={searchStr} />


//             </main>

//         </>
//     )
// }











import { createContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie"
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Outlet } from "react-router-dom";
import { Product_Detail } from "../product/product_detail";
import { AdminDashboard } from "./admindashboard";

export let CategoryContext=createContext(null);

export function UserDashboard() {
    const [categories, setCategories] = useState([]);
    const [searchStr, setSearchStr] = useState('')
    const [cookie, setCookie, removeCookie] = useCookies(['CustomerId']);
    let navigate = useNavigate();

    
    // const[cartItems,setCartItems]=useState([]);
    const[cartCount,setCartCount]=useState(0);

    const[cartItems,setCartItems]=useState(()=>{
        const savedCart=localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart):[]
    })

    // function handleCheildClick(product){
    //     alert('Item added to Cart');
    //     cartItems.push(product);
    //     setCartCount(cartItems.length);
    // }
    function handleCheildClick(product){

    alert('Item added to Cart');

    const updatedCart = [...cartItems, product];

    setCartItems(updatedCart);

    setCartCount(updatedCart.length);
}
   

    function LoadCategory() {
        axios.get("https://dummyjson.com/products/categories")
            .then(response => {
                setCategories(response.data);
                //console.log(response.data);
            })

    }

    useEffect(()=>{
        localStorage.setItem("cartItems",JSON.stringify(cartItems));
    },[cartItems])

    useEffect(() => {
        LoadCategory();
    }, [])

    function handleSearchString(e) {
        setSearchStr(e.target.value);
    }

    function handleSignOut() {
        removeCookie('CustomerId');
        navigate('/');
    }

    

    return (
        <>
            <header className="d-flex justify-content-between p-4" style={{ background: 'rgb(15, 118, 110)', color: '#FFFFFF' }}>
                <div>
                    <span className="fs-3 fw-bold bi bi-bag-check-fill text-danger">I-Shop</span>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" onChange={handleSearchString} placeholder="search products" className="form-control" style={{ width: '450px' }} />
                        <button className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <span className="bi bi-person-circle mx-2"><span className="fs-5 fw-bold mx-2">{cookie['CustomerId']}</span></span>
                    <button onClick={handleSignOut} className="mx-2 btn btn-danger bi bi-gear-fill"> Signout</button>
                    <button data-bs-toggle="offcanvas" data-bs-target="#cart" className="mx-2 fs-5 fw-bold btn btn-warning bi bi-cart4 badge position-relative">
                        <span className="badge rounded rounded-pill bg-primary position-absolute ">{cartItems.length}</span>
                    </button>
                </div>

            </header>
            <div className="p-2" style={{ background: 'rgba(26, 227, 210, 0.11)', color: '#131212' }}>
                <button className="btn bi bi-justify" data-bs-toggle="offcanvas" data-bs-target="#offcanvas"> All</button>
                <button className="btn">Home</button>
                <button className="btn">About Us</button>
                <button className="btn">Contact</button>
            </div>
            <div className="offcanvas offcanvas-start" id="offcanvas">
                <div className="offcanvas-header">
                    <span className="offcanvas-title fs-4 fw-bold">Category</span>
                    <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>

                </div>
                <div className="offcanvas-body">
                    <ul className="list-unstyled">
                        {
                            categories.map(item =>
                                <li key={item.slug}> <Link className="btn btn-dark my-2 w-100" to={`/customer-dashboard/product/${item.slug}`}>{item.name.toUpperCase()}</Link></li>
                            )
                        }
                    </ul>

                </div>

            </div>
            
                        <div className="offcanvas offcanvas-end" id="cart">
                            <div className="offcanvas-header">
                                <span className="offcanvas-title fs-4 fw-bold">Added Item In Cart</span>
                                <button data-bs-dismiss="offcanvas" className="btn btn-close"></button>

                            </div>
                            <div className="offcanvas-body">
                                    {
                                        cartItems.map(item=>
                                            <div key={item.id}>
                                                <div className="card mb-2 p-2">
                                                    <div className="d-flex">
                                                        <div>
                                                            <img src={item.thumbnail} width={80} height={80} />
                                                        </div>
                                                        <div className="ms-3">
                                                            <h6>{item.title}</h6>
                                                            <p className="fw-bold">
                                                                &#8377; {item.price}

                                                            </p>
                                                            <p>
                                                                {item.category}
                                                            </p>
                                                            
                                                        </div>
                                                        <div><button className="btn btn-danger mx-2 bi bi-trash"></button></div>
                                                        <div><button className="btn btn-warning">Buy</button></div>
                                                    </div>


                                                </div>
                                            </div>
                                        )
                                    }
                            </div>

                        </div>


            <main>
                <CategoryContext value={handleCheildClick}>
                <Outlet context={searchStr} />
                </CategoryContext>
            </main>

        </>
    )
}