import InformerHomepage from "./home/pages/InformerHomepage";
import InformerLayout from "./informerLayout/pages/InformerLayout";
import InformerReport from "./report/pages/InformerReport";
import TrackRescue from "./track/pages/TrackRescue";
import NearestNgos from "./ngos/pages/NearestNgos";
import TrackRescueOnTheWay from "./track/pages/TrackRescueOnTheWay";
import TrackRescueComplete from "./track/pages/TrackRescueComplete";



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
                path: "report",
                element: <InformerReport />
            },
            {
                path: "track-rescue",
                element: <TrackRescue />
            },
            {
                path: "track-rescue/on-the-way",
                element: <TrackRescueOnTheWay />
            },
            {
                path: "track-rescue/complete",
                element: <TrackRescueComplete />
            },
            {
                path: "nearest-ngos",
                element: <NearestNgos />
            }
        ]

    },
]
