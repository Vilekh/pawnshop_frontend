import './Manageusers.css';
import { useState , useEffect } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../API_URL';
import { useNavigate } from 'react-router-dom';

function Manageusers() {

  const navigate = useNavigate();
  const [ users , setUserDetails ] = useState([]);

  useEffect(()=>{
   axios.get(__userapiurl+"fetch",{
    params : {"role":"user"}
   }).then((response)=>{
    //console.log(response.data.info);
    setUserDetails(response.data.info);
   }).catch((error)=>{
    console.log(error);
   });
  },[]);

  const manageuserstatus=(_id,s)=>{
    if(s=="active")
    {
      var data={"condition_obj":{"_id":_id},"content_obj":{"status":1}};
      axios.patch(__userapiurl+"update",data).then(()=>{
        alert("User profile activated successfully....");
        navigate("/manageusers");
      });      
    }
    else if(s=="inactive")
    {
      var data={"condition_obj":{"_id":_id},"content_obj":{"status":0}};
      axios.patch(__userapiurl+"update",data).then(()=>{
        alert("User profile in-activated successfully....");
        navigate("/manageusers");
      });      
    }
    else
    {
      var data={"data":{"_id":_id}};
      axios.delete(__userapiurl+"delete",data).then(()=>{
        alert("User profile deleted successfully....");
        navigate("/manageusers");
      });      
    }
  };

  return (
<>    
<div id="tooplate_content">
    
<div class="content_box content_box_last">

<h2>View & Manage User Details</h2>
<table border={2} cellPadding={10} cellSpacing={10}>
<tr>
<th>RegID</th>
<th>Name</th>
<th>Email</th>
<th>Mobile</th>
<th>Address</th>
<th>City</th>
<th>Gender</th>
<th>Info</th>
<th>Status</th>
<th>Action</th>
</tr>  

{
  users.map((row)=>(
    <tr>
      <td>{row._id}</td>
      <td>{row.name}</td>
      <td>{row.email}</td>
      <td>{row.mobile}</td>
      <td>{row.address}</td>
      <td>{row.city}</td>
      <td>{row.gender}</td>
      <td>{row.info}</td>
      <td>{row.status?<font color="green">Active</font>:<font color="orange">In-Active</font>}</td>
      <td>
        {row.status?<font onClick={ () => { manageuserstatus(row._id,'inactive') } } color="blue">ChangeStatus</font>:<font onClick={ () => { manageuserstatus(row._id,'active') } } color="blue">ChangeStatus</font>}
        <br/>
        <font onClick={ () => { manageuserstatus(row._id,'delete') } } color="red">Delete</font>
      </td>         
    </tr>    
  ))  
}

</table>

</div>
<div class="cleaner"></div>
</div>
</>
  );
}

export default Manageusers;
