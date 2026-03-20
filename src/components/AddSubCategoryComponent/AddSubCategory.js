import './AddSubCategory.css';
import { useState , useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';  
import { __categoryapiurl , __subcategoryapiurl } from '../../API_URL';

function AddSubCategory() {

  const navigate = useNavigate();
  const [ output , setOutput ] = useState("");  
  const [ catnm , setcatnm ] = useState("");
  const [ subcatnm , setsubcatnm ] = useState("");  
  const [ File , setFile ] = useState(null);
  const [ cList , setCategoryList ] = useState([]);

  useEffect(()=>{
    axios.get(__categoryapiurl+"fetch").then((response)=>{
     //console.log(response.data.info);
     setCategoryList(response.data.info);
    }).catch((error)=>{
     console.log(error);
    });
   },[]);
  
 const handleChange=(event)=>{
  setFile(event.target.files[0]);
 }

 const handleSubmit =(event)=>{
  event.preventDefault();
  if(!catnm || !subcatnm || !File)
  {
    setOutput("All fields are required");
    return;
  }
  const formdata = new FormData();
  formdata.append('catnm',catnm);
  formdata.append('subcatnm',subcatnm);
  formdata.append('caticon',File);
  axios.post(__subcategoryapiurl + "save",formdata,{
    headers:{
      'Content-Type':'multipart/form-data'
    }
  }).then((response)=>{
    //console.log(response.data);
    setOutput("SubCategory added successfully");
    setcatnm("");
    setsubcatnm("");
    setFile(null);   
  }).catch((error)=>{
    //console.log(error);
    setOutput("SubCategory not added successfully");
  })
}

  return (
<>    
<div id="tooplate_content">
    
<div class="content_box content_box_last">

<h2>Add SubCategory Here!!!</h2>
<font color="blue" >{ output }</font>
  <form>
  <label>Category Name:</label>
  <select onChange={e=>setcatnm(e.target.value)} value={catnm} required >
    <option>Select Category</option>
    {
     cList.map((row)=>(
      <option>{row.catnm}</option>
     )) 
    }
  </select>
  <br/><br/>
  <label>SubCategory Name:</label>
  <input type="text" onChange={e=>setsubcatnm(e.target.value)} value={subcatnm} required/>
  <br/><br/>
  <label>SubCategory Icon:</label>
  <input type="file" onChange={handleChange}  required/>
  <br/><br/>
  <button type="button" onClick={handleSubmit} >Add SubCategory</button>
</form>

</div>
	
    <div class="cleaner"></div>
</div>
</>
  );
}

export default AddSubCategory;
