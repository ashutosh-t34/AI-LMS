import { Routes, Route, useLocation } from "react-router-dom";


import ProtectedRoute from "./components/ProtectedRoute";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import AIChat from "./pages/AIChat";
import MyCourses from "./pages/MyCourses";
import Lessons from "./pages/Lessons.jsx";

import Navbar from "./components/Navbar";

import AdminDashboard from "./pages/AdminDashboard";




function App(){


const location = useLocation();



const hideNavbar =

location.pathname === "/" ||

location.pathname === "/login" ||

location.pathname === "/register";




return(

<>


{

!hideNavbar && <Navbar />

}



<Routes>


<Route

path="/"

element={<Home />}

/>



<Route

path="/login"

element={<Login />}

/>



<Route

path="/register"

element={<Register />}

/>



<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard />

</ProtectedRoute>

}

/>



<Route

path="/courses"

element={

<ProtectedRoute>

<Courses />

</ProtectedRoute>

}

/>



<Route

path="/my-courses"

element={

<ProtectedRoute>

<MyCourses />

</ProtectedRoute>

}

/>




<Route

path="/lessons/:courseId"

element={

<ProtectedRoute>

<Lessons />

</ProtectedRoute>

}

/>




<Route

path="/ai"

element={

<ProtectedRoute>

<AIChat />

</ProtectedRoute>

}

/>




<Route

path="/admin"

element={

<ProtectedRoute>

<AdminDashboard />

</ProtectedRoute>

}

/>



</Routes>


</>

);


}



export default App;