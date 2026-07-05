import {useState} from "react";
import axios from "axios";


function AdminDashboard(){


const [title,setTitle]=useState("");
const [description,setDescription]=useState("");
const [lessonTitle,setLessonTitle]=useState("");
const [content,setContent]=useState("");
const [videoUrl,setVideoUrl]=useState("");
const [courseId,setCourseId]=useState("");


const createCourse=async(e)=>{


e.preventDefault();


try{


const token=localStorage.getItem("token");


const res=await axios.post(

"http://localhost:5000/api/courses/create",

{

title,

description

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



alert(res.data.message);


setTitle("");
setDescription("");



}


catch(error){


alert(
error.response.data.message
);


}


};

const createLesson = async(e)=>{


e.preventDefault();


try{


const token=localStorage.getItem("token");


const res = await axios.post(

"http://localhost:5000/api/lessons/create",

{

title:lessonTitle,

content,

videoUrl,

courseId

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


alert(res.data.message);


setLessonTitle("");
setContent("");
setVideoUrl("");
setCourseId("");


}


catch(error){

alert(error.response.data.message);

}


};







return(

<div className="dashboard-page">


<div className="dashboard-hero">


<h1>
👨‍💼 Admin Dashboard
</h1>


<p>
Manage AI LMS content
</p>


</div>




<div className="profile-card">


<h2>
➕ Add New Course
</h2>



<form onSubmit={createCourse}>


<input

placeholder="Course Title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>


<br/>
<br/>

<div className="profile-card">


<h2>
🎥 Add Lesson
</h2>


<form onSubmit={createLesson}>


<input

placeholder="Course ID"

value={courseId}

onChange={(e)=>setCourseId(e.target.value)}

/>


<br/><br/>


<input

placeholder="Lesson Title"

value={lessonTitle}

onChange={(e)=>setLessonTitle(e.target.value)}

/>


<br/><br/>


<textarea

placeholder="Lesson Content"

value={content}

onChange={(e)=>setContent(e.target.value)}

>


</textarea>


<br/><br/>


<input

placeholder="Video URL"

value={videoUrl}

onChange={(e)=>setVideoUrl(e.target.value)}

/>


<br/><br/>


<button>

Add Lesson 🎬

</button>


</form>


</div>


<textarea

placeholder="Course Description"

value={description}

onChange={(e)=>setDescription(e.target.value)}

/>


<br/>
<br/>



<button>

Create Course 🚀

</button>



</form>



</div>


</div>


);


}



export default AdminDashboard;