import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import PrivateRoute from "./components/layout/PrivateRoute";
import PublicRoute from "./components/layout/PublicRoute";

const App = () => {
    return (
        <div style={{ minHeight: '100vh',  }}>
            <main>
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            <PrivateRoute>
                                <HomePage />
                            </PrivateRoute>
                        } 
                    />

                    <Route 
                        path="/login" 
                        element={
                            <PublicRoute>
                                <LoginPage />
                            </PublicRoute>
                        } 
                    />
                    <Route 
                        path="/signup" 
                        element={
                            <PublicRoute>
                                <SignupPage />
                            </PublicRoute>
                        } 
                    />
                    <Route 
                        path="/forgot-password" 
                        element={
                            <PublicRoute>
                                <ForgotPasswordPage />
                            </PublicRoute>
                        } 
                    />
                    <Route 
                        path="/reset-password" 
                        element={
                            <PublicRoute>
                                <ResetPasswordPage />
                            </PublicRoute>
                        } 
                    />
                </Routes>
            </main>
        </div>
    );
};

export default App;