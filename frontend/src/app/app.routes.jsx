import { createBrowserRouter } from 'react-router'
import Login from '../features/auth/pages/Login.Jsx'
import RegisterInfo from '../features/auth/pages/RegisterInfo.jsx'
import RegisterInformer from '../features/informer/auth/pages/RegisterInformer.jsx'
import RegisterNgo from '../features/ngo/auth/pages/RegisterNgo.jsx'
import Dashboard from '../features/ngo/dashboard/pages/Dashboard.jsx'

export const router = createBrowserRouter([
    
    {
        path:"/login",
        element:<Login />
    },
    {
        path:"/registerinfo",
        element:<RegisterInfo />
    },
    {   
        path: "/informer/register",
         element: <RegisterInformer /> 
    },
    {   
        path: "/ngo/register",
        element: <RegisterNgo /> 
    },


    {
        // path:"/",
        // element:<Homepage />,
        // children:[
        //     {
        //         path:"/register",
        //         element:<RegisterInformer />
        //     }
        // ]

        
    },


    {
        path:"/ngo",
        element:<Dashboard />,
        children:[
            {
                path:"/ngo/register",
                element:<RegisterNgo />
            }
        ]
    }


])