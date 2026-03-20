import './Nav.css';
import { useState , useEffect } from 'react';

import { Link } from 'react-router-dom';

function Nav() {

  const [ NavContent , setNavContent ] = useState();

    useEffect(()=>{
      setInterval(()=>{
      if(localStorage.getItem("token")!=undefined && localStorage.getItem("role")=="admin")
      {
        setNavContent(<>
        <div id="tooplate_menu">
                
                <ul>
                    <li><a class="current"><Link to="/admin">Admin Home</Link></a></li>
                    <li><a><Link to="/manageusers">Manage Users</Link></a></li>
                    <li><a><Link to="/addcategory">Add Category</Link></a></li>
                    <li><a><Link to="/addsubcategory">Add SubCategory</Link></a></li>
                    <li><a><Link to="/logout" >Logout</Link></a></li>
                </ul>    	
            
              <div class="cleaner"></div>
</div> {/* end of templatetooplate_menu */}
        </>);
      }
      else if(localStorage.getItem("token")!=undefined && localStorage.getItem("role")=="user")
      {
        setNavContent(<>
          <div id="tooplate_menu">
                  
                  <ul>
                      <li><a class="current"><Link to="/user">User Home</Link></a></li>
                      <li><a><Link to="/viewcategory">View Products</Link></a></li>
                      <li><a><Link to="/charity">Charity</Link></a></li>
                      <li><a><Link to="/logout" >Logout</Link></a></li>
                  </ul>    	
              
                <div class="cleaner"></div>
  </div> {/* end of templatetooplate_menu */}
          </>);
      }
      else
      {  
        setNavContent(<>
        <div id="tooplate_menu">
                
                <ul>
                    <li><a class="current"><Link to="">Home</Link></a></li>
                    <li><a><Link to="/about">About</Link></a></li>
                    <li><a><Link to="/contact">Contact</Link></a></li>
                    <li><a><Link to="/service">Service</Link></a></li>
                    <li><a><Link to="/aiclient">AI Companion</Link></a></li>
                    <li><a><Link to="/register" >Register</Link></a></li>
                    <li><a><Link to="/login" >Login</Link></a></li>
                </ul>    	
            
              <div class="cleaner"></div>
</div> {/* end of templatetooplate_menu */}
        </>);
      }
      },1);
    },[]);

  return (
<>

{ NavContent }
            
</>
  );
}

export default Nav;
