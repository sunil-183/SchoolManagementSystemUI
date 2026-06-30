import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';

import Login from "./authentication/login";
import Register from "./authentication/register";
import Dashboard from "./dashboard/dashboard";
import StudentList from "././students/studentList";
import AddStudent from "./students/addStudent";
import EditStudent from "./students/editStudent";
import ProtectedRoute from "./ProtectedRoutes";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/students" element={<StudentList />} />
                <Route path="/students/add" element={<AddStudent />} />
                <Route path="/students/edit/:id" element={<EditStudent />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;
