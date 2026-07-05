import { Link, useNavigate } from "react-router-dom";


function Navbar(){

const navigate = useNavigate();


const logout=()=>{

localStorage.removeItem("token");
localStorage.removeItem("user");

navigate("/");

};


return(

<nav className="navbar">


<div className="logo">
🎓 AI LMS
</div>


<div className="nav-links">


<Link to="/dashboard">
Dashboard
</Link>


<Link to="/my-courses">
My Courses
</Link>


<Link to="/ai">
AI Recommendation
</Link>


<button onClick={logout}>
Logout
</button>


</div>


</nav>

);


}


export default Navbar;