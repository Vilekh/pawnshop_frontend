import './ViewCategory.css';
import { useState , useEffect } from 'react';
import axios from 'axios';
import { __categoryapiurl } from '../../API_URL';
import { Link } from 'react-router-dom';

function ViewCategory() {
  
  const [ cList , setCategoryList ] = useState([]);  
  
  useEffect(()=>{
    axios.get(__categoryapiurl+"fetch").then((response)=>{
     setCategoryList(response.data.info);
    }).catch((error)=>{
     console.log(error);
    });
   },[]);

  return (
<>    
<div id="tooplate_content">
    
<div class="content_box content_box_last">
<h2>Category List &gt;&gt; </h2>

<center>
<div id="category_main" >

  {
    cList.map((row)=>(
      <div className="category_part" >
        <Link to={`/viewsubcategory/${row.catnm}`} >
        <img src={`assets/uploads/caticons/${row.caticonnm}`} height={100} width={120} />
        <br/>
        <b style={{'color':'black'}} >{row.catnm}</b>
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

export default ViewCategory;
