import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from "../components/layout/AppLayout";
import { ProtectedRoute } from './routes/ProtectedRoute';
import { PublicRoute } from './routes/PublicRoute';
import { authPublicRoutes } from '../features/auth/routes';
import { landingPublicRoutes } from '../features/landing/routes';


export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                element: <PublicRoute />,
                children: [
                    ...landingPublicRoutes,
                    ...authPublicRoutes,
                ],
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {}
                ],
            },
        ],
    }
]);