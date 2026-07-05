import {useState} from "react";
import {useNavigate} from "react-router-dom";

import API from "../services/api";



function Login(){


const navigate = useNavigate();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");




const handleLogin = async(e)=>{


e.preventDefault();



try{


const response = await API.post(

"/auth/login",

{

email,

password

}

);



localStorage.setItem(

"token",

response.data.token

);

localStorage.setItem(
"user",
JSON.stringify(response.data.user)
);


navigate("/dashboard");


}


catch(error){


alert(

error.response.data.message

);


}


};





return(

<div className="landing-page">



<div className="card login-card">


<h1>

🚀 AI LMS Login

</h1>



<form onSubmit={handleLogin}>


<input

type="email"

placeholder="Email Address"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button>

Login

</button>



<p>

New Student?

<a href="/register">

 Create Account

</a>

</p>


</form>


</div>



</div>


);


}



export default Login;