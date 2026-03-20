import './Login.css';
import { useState } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../API_URL';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Login() {

  const navigate = useNavigate();
  const [ output , setOutput ] = useState();  
  const [ email , setEmail ] = useState();  
  const [ password , setPassword ] = useState();

  const handleSubmit=()=>{
    const userDetails={"email":email,"password":password}; 
    axios.post(__userapiurl+"login",userDetails).then((response)=>{
      const users=response.data.info;                 
      localStorage.setItem("token",response.data.token);
      localStorage.setItem("name",users.name);
      localStorage.setItem("email",users.email);
      localStorage.setItem("mobile",users.mobile);
      localStorage.setItem("address",users.address);
      localStorage.setItem("city",users.city);
      localStorage.setItem("gender",users.gender);     
      localStorage.setItem("info",users.info);
      localStorage.setItem("role",users.role); 

      if(users.role=="admin")
        navigate("/admin");
      else
        navigate("/user");  

    }).catch(()=>{
      setOutput("Invalid user or please verify your account....");
      setEmail("");
      setPassword("");
    });
   };


  return (
<>    
<div id="tooplate_content">
<div class="content_box content_box_last">

<h2>Login Here!!!</h2>
<font color="blue" >{ output }</font>

<form>
  <label>Email:</label>
  <input type="email" onChange={e=>setEmail(e.target.value)} value={email} />
  <br/><br/>
  <label>Password:</label>
  <input type="password" onChange={e=>setPassword(e.target.value)} value={password} />
  <br/><br/>
  <Link to="/forgetpassword" >Forget Password?</Link>
  <br/><br/>
  <button type="button" onClick={handleSubmit} >Submit</button>
</form>

</div>
<div class="cleaner"></div>
</div>
</>
  );
}

export default Login;
