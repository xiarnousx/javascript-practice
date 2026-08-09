import { NavLink, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { selectCurrentUser, selectIsAuthenticated } from '../../features/auth/selectors';
import { useLogoutMutation } from '../../features/auth/api/authApi';

export const AppLayout = () => {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const user = useSelector(selectCurrentUser);
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

    return (
        <>
            <Navbar bg="light" expand="sm" className="border-bottom mb-4">
                <Container>
                    <Navbar.Brand as={NavLink} to="/">Customer Support App</Navbar.Brand>
                    <Navbar.Toggle aria-controls="app-navbar" />
                    <Navbar.Collapse id="app-navbar">
                        <Nav className="me-auto">
                            <Nav.Link as={NavLink} to="/" end>
                                Home
                            </Nav.Link>
                        </Nav>
                        <Nav>
                            {isAuthenticated ? (
                                <>
                                    <Navbar.Text className="me-3">
                                        {user?.username ?? user?.name ?? 'Signed in'}
                                    </Navbar.Text>
                                    <Nav.Link
                                        as="button"
                                        className="btn btn-link"
                                        disabled={isLoggingOut}
                                        onClick={() => logout()}
                                    >
                                        Logout
                                    </Nav.Link>
                                </>
                            ) : (
                                <Nav.Link as={NavLink} to="/login">
                                    Login
                                </Nav.Link>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Container as="main">
                <Outlet />
            </Container>
        </>
    );
};
