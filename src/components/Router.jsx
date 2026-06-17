import { createBrowserRouter } from "react-router-dom";
// CORRIGE ESTAS DOS LÍNEAS:
import Layout from "./Layout";
import Card from "./Card";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true, 
                element: <p>Selecciona una película del menú superior para ver sus detalles.</p>
            },
            {
                path: ':slug',
                element: <Card />
            }
        ]
    }
]);

export default router;