import { useState } from "react";
import axios from "axios";


function AIChat(){


const [skills,setSkills]=useState("");
const [goal,setGoal]=useState("");
const [recommendation,setRecommendation]=useState([]);



const getRecommendation = async()=>{


try{


const token = localStorage.getItem("token");


const res = await axios.post(

"http://localhost:5000/api/ai/recommend",

{

skills:skills,

goal:goal

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


console.log(res.data);


// IMPORTANT FIX
setRecommendation(res.data.recommendation);



}

catch(error){

console.log(error);

alert("AI recommendation failed");

}


};




return(

<div className="container">


<h1>
AI Course Recommendation 🤖
</h1>


<input

type="text"

placeholder="Enter your skills"

value={skills}

onChange={(e)=>setSkills(e.target.value)}

/>


<br/>


<input

type="text"

placeholder="Enter your goal"

value={goal}

onChange={(e)=>setGoal(e.target.value)}

/>


<br/>


<button

onClick={getRecommendation}

>

Get Recommendation

</button>



<h2>Recommended:</h2>


{


recommendation.length===0 ? (

<p>No recommendation yet</p>

)

:

(

recommendation.map((item,index)=>(


<div

className="card"

key={index}

>

<h3>{item}</h3>


</div>


))

)


}



</div>


);


}


export default AIChat;