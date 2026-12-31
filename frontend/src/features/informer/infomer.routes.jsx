import InformerHomepage from "./home/pages/InformerHomepage";
import InformerLayout from "./informerLayout/pages/informerLayout";
import InformerReport from "./report/pages/InformerReport";



export const informerRouter = [
    {

        path: "/",
        element: <InformerLayout />,
        children: [
            {
                index: true,
                element: <InformerHomepage />
            },
            {
                path: "/report",
                element: <InformerReport />
            }
        ]

    },
]