import RegisterNgo from "./auth/pages/RegisterNgo";
import Dashboard from "./dashboard/pages/Dashboard";


export const ngoRouter = [

    {
        path: "/ngo/register",
        element: <RegisterNgo />
    },

    {
        path: "/ngo",
        element: <Dashboard />,
        children: [
            
        ]
    }
]