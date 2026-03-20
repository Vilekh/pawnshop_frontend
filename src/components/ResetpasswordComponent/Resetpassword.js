import './Resetpassword.css';
import { useState } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../API_URL';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Resetpassword() {

  const navigate = useNavigate();
  const [ output , setOutput ] = useState();  
  const [ email , setEmail ] = useState();  
  const [ password , setPassword ] = useState();

  const handleSubmit=()=>{
    const userDetails={"email":email,"password":password}; 
    /*axios.post(__userapiurl+"login",userDetails).then((response)=>{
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
    });*/
   };


  return (
<>    
<div id="tooplate_content">
<div class="content_box content_box_last">

<h2>Reset Password Here!!!</h2>
<font color="blue" >{ output }</font>

<form>
  <label>New Password:</label>
  <input type="password" onChange={e=>setPassword(e.target.value)} value={password} />
  <br/><br/>
  <label>Confirm New Password:</label>
  <input type="password" onChange={e=>setPassword(e.target.value)} value={password} />
  <br/><br/>
  <button type="button" onClick={handleSubmit} >Reset Password</button>
</form>

</div>
<div class="cleaner"></div>
</div>
</>
  );
}

export default Resetpassword;
