import './ViewSubCategory.css';
import { useState , useEffect } from 'react';
import axios from 'axios';
import { __subcategoryapiurl } from '../../API_URL';
import { Link , useParams } from 'react-router-dom';

function ViewSubCategory() {
  
  const params = useParams();
  const [ scList , setSubCategoryList ] = useState([]);  
  
  useEffect(()=>{
    axios.get(__subcategoryapiurl+"fetch",{
      params : {"catnm" : params.cnm}  
    }).then((response)=>{
     setSubCategoryList(response.data.info);
    }).catch((error)=>{
     console.log(error);
    });
   },[]);

  return (
<>    
<div id="tooplate_content">
    
<div class="content_box content_box_last">
<h2>SubCategory List &gt;&gt; {params.cnm} </h2>

<center>
<div id="category_main" >

  {
    scList.map((row)=>(
      <div className="category_part" >
        <Link to="" >
        <img src={`../assets/uploads/subcaticons/${row.subcaticonnm}`} height={100} width={120} />
        <br/>
        <b style={{'color':'black'}} >{row.subcatnm}</b>
        </Link>
      </div>
  
    ))
  }  
</div>
</center>

</div>
	
    <div class="cleaner"></div>
</div>
</>
  );
}

export default ViewSubCategory;
