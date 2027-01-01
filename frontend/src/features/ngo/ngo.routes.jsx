import RegisterNgo from "./auth/pages/RegisterNgo";
import Dashboard from "./dashboard/pages/Dashboard";
import NgoLayout from "./ngoLayout/pages/NgoLayout";
import RescueReports from "./reports/pages/RescueReports";
import Receiving from "./receiving/pages/Receiving";
import Scouts from "./scouts/pages/Scouts";
import History from "./history/pages/History";
import Settings from "./settings/pages/Settings";


export const ngoRouter = [

    {
        path: "/ngo/register",
        element: <RegisterNgo />
    },

    {
        path: "/ngo",
        element: <NgoLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "reports", element: <RescueReports /> },
            { path: "receiving", element: <Receiving /> },
            { path: "scouts", element: <Scouts /> },
            { path: "history", element: <History /> },
            { path: "settings", element: <Settings /> },
        ],
    },
]
