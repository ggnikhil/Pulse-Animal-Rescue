import { createBrowserRouter } from 'react-router'
import Login from '../features/auth/pages/Login.Jsx'
import RegisterInfo from '../features/auth/pages/RegisterInfo.jsx'
import RegisterInformer from '../features/informer/auth/pages/RegisterInformer.jsx'
import RegisterNgo from '../features/ngo/auth/pages/RegisterNgo.jsx'
import Dashboard from '../features/ngo/dashboard/pages/Dashboard.jsx'
import InformerLayout from '../features/informer/informerLayout/pages/informerLayout.jsx'
import InformerHomepage from '../features/informer/home/pages/InformerHomepage.jsx'
import InformerReport from '../features/informer/report/pages/InformerReport.jsx'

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
        
        path:"/",
        element:<InformerLayout />,
        children:[
            {
                index:true,
                element:<InformerHomepage />
            },
            {
                path:"/report",
                element:<InformerReport />
            }
        ]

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