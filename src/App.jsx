import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "@/pages/Auth/Login";
import Register from "@/pages/Auth/Register";
import Home from "@/pages/Home";

import DefaultLayout from "@/layouts/DefaultLayout";
import AuthLayout from "@/layouts/AuthLayout";

export default function App() {
    return (
        <BrowserRouter basename="/f8-day-42/">
            <Routes>
                <Route
                    path="/"
                    element={
                        <DefaultLayout>
                            <Home />
                        </DefaultLayout>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <AuthLayout title="Đăng nhập">
                            <Login />
                        </AuthLayout>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <AuthLayout title="Đăng ký tài khoản">
                            <Register />
                        </AuthLayout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}
