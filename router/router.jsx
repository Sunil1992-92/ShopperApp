// import { createBrowserRouter } from "react-router-dom";
// import App from "../src/App";
// import { Home } from "../src/components/home";
// import { Admin_Login } from "../src/components/admim/admin_login";
// import { Admin_Register } from "../src/components/admim/admin_register";
// import { Customer_Login } from "../src/components/customer/customer_login";
// import { Customer_Register } from "../src/components/customer/customer_register";
// import { AdminDashboard } from "../src/components/shopingdashboard/admindashboard";
// import { UserDashboard } from "../src/components/shopingdashboard/userdashboard";
// import { Product_Detail } from "../src/components/product/product_detail";

// const router= createBrowserRouter([
//     {
//         path:'/',
//         element:<App/>,
//         children:[
//             {
//                 path:'/',
//                 element:<Home/>
//             },
//             {
//                 path:'login',
//                 element:<Customer_Login width='w-25'/>
//             },
//             {
//                 path:'customer_register',
//                 element:<Customer_Register width='w-50'/>
//             },
//             {
//                 path:'admin_login',
//                 element:<Admin_Login width='w-25'/>
//             },
//             {
//                 path:'admin_register',
//                 element:<Admin_Register width='w-25'/>
//             }
//         ]
//     },
//     {
//        path:'admin-dashboard',
//        element:<AdminDashboard/> 
//     },
//     {
//         path:'customer-dashboard',
//         element:<UserDashboard/>,
//         children:[
//             {
//                 path:'product_detail',
//                 element:<Product_Detail/>
//             }
//         ]
//     }
// ])


// export default router



// import { createBrowserRouter } from "react-router-dom";
// import App from "../src/App";
// import { Home } from "../src/components/home";
// import { Admin_Login } from "../src/components/admim/admin_login";
// import { Admin_Register } from "../src/components/admim/admin_register";
// import { Customer_Login } from "../src/components/customer/customer_login";
// import { Customer_Register } from "../src/components/customer/customer_register";
// import { AdminDashboard } from "../src/components/shopingdashboard/admindashboard";
// import { UserDashboard } from "../src/components/shopingdashboard/userdashboard";
// import { Product_Detail } from "../src/components/product/product_detail";
// import { LoadProduct_Category } from "../src/components/product/product_category";

// const router = createBrowserRouter([
//     {
//         path: '/',
//         element: <App />,
//         children: [
//             {
//                 path: '/',
//                 element: <Home />
//             },
//             {
//                 path: 'login',
//                 element: <Customer_Login width='w-25' />
//             },
//             {
//                 path: 'customer_register',
//                 element: <Customer_Register width='w-50' />
//             },
//             {
//                 path: 'admin_login',
//                 element: <Admin_Login width='w-25' />
//             },
//             {
//                 path: 'admin_register',
//                 element: <Admin_Register width='w-25' />
//             }
//         ]
//     },

//     {
//         path: 'customer-dashboard',
//         element: <UserDashboard />,
//         children: [
//             {
//                 path: 'admin-dashboard',
//                 element: <AdminDashboard />
//             },
//             {
//                 path: '',
//                 element: <Product_Detail />
//             },
//             {
//                 path: 'product/:category',
//                 element: <LoadProduct_Category />
//             }
            

//         ]
//     }
// ])


// export default router


import { createBrowserRouter } from "react-router-dom";
import App from "../src/App";
import { Home } from "../src/components/home";
import { Admin_Login } from "../src/components/admim/admin_login";
import { Admin_Register } from "../src/components/admim/admin_register";
import { Customer_Login } from "../src/components/customer/customer_login";
import { Customer_Register } from "../src/components/customer/customer_register";
import { AdminDashboard } from "../src/components/shopingdashboard/admindashboard";
import { UserDashboard } from "../src/components/shopingdashboard/userdashboard";
import { Product_Detail } from "../src/components/product/product_detail";
import { LoadProduct_Category } from "../src/components/product/product_category";
import { Add_Product } from "../src/components/product/addproduct";
import { Delete_Product } from "../src/components/product/deleteproduct";
import { Edit_Product } from "../src/components/product/editproduct";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: 'login',
                element: <Customer_Login width='w-25' />
            },
            {
                path: 'customer_register',
                element: <Customer_Register width='w-50' />
            },
            {
                path: 'admin_login',
                element: <Admin_Login width='w-25' />
            },
            {
                path: 'admin_register',
                element: <Admin_Register width='w-25' />
            }
        ]
    },

    {
        path: 'customer-dashboard',
        element: <UserDashboard />,
        children: [
            
            {
                index:true,
                element: <Product_Detail />
            },
            {
                path: 'admin-dashboard',
                element: <AdminDashboard />,
                children:[
                    {
                        path:'add-product',
                        element:<Add_Product/>
                    },
                    {
                        path:'delete-product/:id',
                        element:<Delete_Product/>
                    },
                    {
                        path:"edit-product/:id",
                        element:<Edit_Product/>
                    }
                ]
            },
            {
                path: 'product/:category',
                element: <LoadProduct_Category />
            }
            

        ]
    }
])


export default router