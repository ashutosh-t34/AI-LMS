

import {useEffect,useState} from "react";
import axios from "axios";


function Dashboard(){


const [user,setUser]=useState({});
const [courses,setCourses]=useState([]);
const [stats,setStats]=useState({
courses:0,
enrolled:0,
progress:0
});


const getStats = async()=>{

try{

const token = localStorage.getItem("token");


const coursesRes = await axios.get(
"http://localhost:5000/api/courses"
);


const myCoursesRes = await axios.get(
"http://localhost:5000/api/enrollments/my-courses",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);



setStats({

courses:coursesRes.data.courses.length,

enrolled:myCoursesRes.data.courses.length,

progress:0

});


}

catch(error){

console.log(error);

}


};

useEffect(()=>{


const savedUser = JSON.parse(
localStorage.getItem("user")
);


setUser(savedUser);


getCourses();
getStats();


},[]);





const getCourses = async()=>{


try{


const token = localStorage.getItem("token");


const res = await axios.get(

"http://localhost:5000/api/courses",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


setCourses(res.data.courses);


}


catch(error){

console.log(error);

}


};





const enrollCourse = async(courseId)=>{


try{


const token = localStorage.getItem("token");


const res = await axios.post(

"http://localhost:5000/api/enrollments/enroll",

{
courseId:courseId
},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



alert(res.data.message);


}


catch(error){


alert(error.response.data.message);


}


};







return(

<div className="dashboard-page">


<div className="dashboard-hero">


<div>


<h1>
👋 Welcome {user?.name}
</h1>


<p>
Continue your AI powered learning journey
</p>


</div>


<div className="hero-badge">
🚀 Student Dashboard
</div>


</div>




<div className="stats-container">


<div className="stat-card">

<h2>📚</h2>

<h1>{stats.courses}</h1>

<p>Total Courses</p>

</div>



<div className="stat-card">

<h2>🎯</h2>

<h1>{stats.enrolled}</h1>

<p>Enrolled Courses</p>

</div>



<div className="stat-card">

<h2>🤖</h2>

<h1>AI</h1>

<p>Smart Recommendation</p>

</div>


</div>





<div className="profile-card">


<h2>
👤 Student Profile
</h2>


<p>
<strong>Email:</strong> {user?.email}
</p>


<p>
<strong>Role:</strong> {user?.role}
</p>


</div>





<h1 className="section-title">

📚 Available Courses

</h1>




<div className="course-grid">


{


courses.map((course)=>(


<div

className="course-card"

key={course.id}

>


<h2>
🚀 {course.title}
</h2>


<p>
{course.description}
</p>



<button

onClick={()=>enrollCourse(course.id)}

>

Enroll Now

</button>



</div>


))


}


</div>



</div>

);


}

export default Dashboard;