import { Route, Routes, Navigate } from 'react-router-dom';

import Login from "./components/authentication/login";
import Register from "./components/authentication/register";
import Dashboard from "./components/dashboard/dashboard";
import StudentList from "./components/students/studentlist";
import AddStudent from "./components/students/addstudent";
import EditStudent from "./components/students/editstudent";
import ProtectedRoute from "./ProtectedRoutes";
import Layout from "./components/common/layout";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<Layout />}>
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/students" element={<StudentList />} />
                <Route path="/students/add" element={<AddStudent />} />
                <Route path="/students/edit/:id" element={<EditStudent />} />
            </Route>
        </Routes>
    )
}

export default AppRoutes;
