import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function MyCourses() {


const navigate = useNavigate();


const [courses, setCourses] = useState([]);



useEffect(() => {

getMyCourses();

}, []);




const getMyCourses = async () => {


try {


const token = localStorage.getItem("token");


const res = await axios.get(

"http://localhost:5000/api/enrollments/my-courses",

{

headers: {

Authorization: `Bearer ${token}`

}

}

);



console.log(res.data);


setCourses(res.data.courses);



} catch (error) {


console.log(error);


}


};





return (


<div className="dashboard-page">



<div className="dashboard-hero">


<div>


<h1>
🎓 My Learning
</h1>


<p>
Continue your enrolled courses and improve your skills 🚀
</p>


</div>


</div>





<div className="course-grid">



{


courses.length === 0 ?


<h2>

No courses enrolled yet

</h2>


:


courses.map((item)=>(


<div

className="course-card"

key={item.id}

>


<h2>

🚀 {item.Course.title}

</h2>



<p>

{item.Course.description}

</p>




<button

onClick={()=>navigate(

`/lessons/${item.Course.id}`

)}

>

Continue Learning 🚀

</button>




</div>


))


}



</div>



</div>


);


}



export default MyCourses;