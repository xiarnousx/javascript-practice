import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useGetMeQuery } from '../features/auth/api/authApi';
import { FullPageSpinner } from '../components/ui/FullPageSpinner';

export const App = () => {
    const { isLoading } = useGetMeQuery();

    if (isLoading) {
        return <FullPageSpinner />;
    }

    return <RouterProvider router={router} />;
}
