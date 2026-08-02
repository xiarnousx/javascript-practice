import { lazy, Suspense } from "react";
import { createBrowserRouter, BrowserRouter, Routes, Route, NavLink } from "react-router";
import { RouterProvider } from "react-router";
import RequireAuth from "./require.auth";

// data mode routes
const routes = createBrowserRouter([
    {path: '/', element: <h1>This is home page</h1>},
    {path: '/dashboard', element: <h1>This is dashboard</h1>}
]);

export function AppDataMode() {
    return (
        <RouterProvider router={routes} />
    );
}

export function AppDeclartiveMode() {
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<h1>Declartive Header</h1>} />
            <Route path="/dashboard" element={<h1>Declartive Dashboard</h1>} />
        </Routes>
    </BrowserRouter>
    );
}

const OnePage = lazy(() => import('./one'));
const TwoPage = lazy(() => import('./two'));
export function AppLazyLoaded()
{
    return(
        <BrowserRouter>
            <Suspense fallback={<h1>Loading...</h1>}>
                <Routes>
                    <Route path="/" element={<h1>Home Page For Lazy Loaded Demo</h1>} />
                    <Route path="/one" element={<OnePage />} />
                    <Route path="/two" element={<TwoPage />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    )
}



export function AppGuardRoutes() {
    return (
        <BrowserRouter>
            <nav>
                <NavLink to="/">Home</NavLink> |
                <NavLink to="/one">One</NavLink> |
                <NavLink to="/two">Two</NavLink> |
                <NavLink to="/profile">Profile</NavLink>
                <Suspense fallback={<h1>Loading...</h1>}>
                <Routes>
                    <Route path="/" element={<h1>Home Page For Lazy Loaded Demo</h1>} />
                    <Route path="/one" element={<OnePage />} />
                    <Route path="/two" element={<TwoPage />} />
                    <Route path="/profile" element={<RequireAuth><h1>Hello Wordl!</h1></RequireAuth>} /> 
                </Routes>
            </Suspense>
            </nav>
        </BrowserRouter>
    );
}



