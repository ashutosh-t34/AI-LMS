import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";


function Lessons(){


const {courseId}=useParams();


const [lessons,setLessons]=useState([]);

const [progress,setProgress]=useState(0);

const user = JSON.parse(
localStorage.getItem("user")
);


useEffect(()=>{

getLessons();

getProgress();

},[]);





// DOWNLOAD CERTIFICATE

const downloadCertificate=()=>{


const doc=new jsPDF();


const date = new Date().toLocaleDateString();



doc.setFontSize(26);


doc.text(
"Certificate of Completion",
30,
40
);



doc.setFontSize(16);


doc.text(
"This certificate is awarded to",
45,
70
);



doc.setFontSize(24);


doc.text(
user?.name || "Student",
65,
95
);



doc.setFontSize(16);


doc.text(
"For successfully completing",
45,
120
);



doc.setFontSize(20);


doc.text(
"AI LMS Course",
60,
145
);



doc.setFontSize(14);


doc.text(
`Completed on: ${date}`,
60,
170
);



doc.text(
"AI Powered Learning Management System",
35,
200
);



doc.save(
`${user?.name}-certificate.pdf`
);


};




// GET LESSONS

const getLessons=async()=>{


try{


const token=localStorage.getItem("token");


const res=await axios.get(

`http://localhost:5000/api/lessons/course/${courseId}`,

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


setLessons(res.data.lessons);


}

catch(error){

console.log(error);

}


};








// GET PROGRESS

const getProgress=async()=>{


try{


const token=localStorage.getItem("token");


const res=await axios.get(

`http://localhost:5000/api/progress/course/${courseId}`,

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



console.log("Progress:",res.data.progress);


console.log("PROGRESS API RESPONSE =====>", res.data);

setProgress(

Number(res.data.progress)

);



}

catch(error){

console.log(error);

}


};









// COMPLETE LESSON


const completeLesson=async(id)=>{


try{


const token=localStorage.getItem("token");


const res=await axios.post(

"http://localhost:5000/api/progress/complete",

{

courseId:courseId,

lessonId:id

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



alert(res.data.message);


// refresh progress

await getProgress();



}


catch(error){

console.log(error);


}


};








return(

<div className="dashboard-page">


<div className="dashboard-hero">


<div>


<h1>
🎓 Course Learning
</h1>


<p>

Complete lessons and unlock your certificate 🚀

</p>


</div>


</div>






<div className="profile-card">


<h2>

Progress : {progress}%

</h2>




<div className="progress-box">


<div

className="progress-fill"

style={{

width:`${progress}%`

}}

>


</div>


</div>


<br/>




{

progress >= 100 &&


<button

onClick={downloadCertificate}

>

🏆 Download Certificate

</button>


}



</div>









<div className="course-grid">


{


lessons.map((lesson)=>(



<div

className="course-card"

key={lesson.id}

>


<h2>

▶ {lesson.title}

</h2>



<p>

{lesson.content}

</p>



<a

href={lesson.videoUrl}

target="_blank"

>

🎥 Watch Lesson

</a>



<br/>

<br/>




<button

onClick={()=>completeLesson(lesson.id)}

>

Mark Complete ✅

</button>



</div>



))


}



</div>




</div>


);


}



export default Lessons;