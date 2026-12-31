import { createBrowserRouter } from 'react-router'
import Login from '../features/auth/pages/Login.Jsx'
import RegisterInfo from '../features/auth/pages/RegisterInfo.jsx'
import RegisterInformer from '../features/informer/auth/pages/RegisterInformer.jsx'
import RegisterNgo from '../features/ngo/auth/pages/RegisterNgo.jsx'
import { informerRouter } from '../features/informer/infomer.routes.jsx'
import { ngoRouter } from '../features/ngo/ngo.routes.jsx'


export const router = createBrowserRouter([
    
    ...informerRouter,

    ...ngoRouter,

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
    }



])