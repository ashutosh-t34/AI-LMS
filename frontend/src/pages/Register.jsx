import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";


function Register(){

const navigate = useNavigate();


const [form,setForm]=useState({

name:"",
email:"",
password:""

});


const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};



const register=async()=>{


try{


const res = await axios.post(

"http://localhost:5000/api/auth/register",

form

);


alert(res.data.message);


navigate("/");


}

catch(error){


alert(error.response.data.message);


}


};




return(

<div className="login-page">


<div className="login-card">


<h1>🚀 Create Account</h1>


<input

name="name"

placeholder="Full Name"

onChange={handleChange}

/>


<input

name="email"

placeholder="Email"

onChange={handleChange}

/>



<input

name="password"

type="password"

placeholder="Password"

onChange={handleChange}

/>



<button onClick={register}>

Register

</button>


</div>


</div>


);


}


export default Register;