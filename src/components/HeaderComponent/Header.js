import './Header.css';
import { useState , useEffect } from 'react';
import Auth from '../AuthComponent/Auth';

function Header() {

  const [ HeaderContent , setHeaderContent ] = useState();

  useEffect(()=>{
    setInterval(()=>{  
    if(localStorage.getItem("token")!=undefined && localStorage.getItem("role")=="admin")
    {
      setHeaderContent(<>
        <div id="tooplate_header_wrapper">
	<div id="tooplate_header">
    
    	<div id="site_title">
            <h1><a href="http://www.tooplate.com" rel="nofollow">Pawn Shop<span>Buy & Sell Antiques</span></a></h1>
        </div> {/* end of site_title */}
        
        <div id="header_right">
          <p style={{'color':'white'}} >Welcome To Admin Panel</p>            	
        </div>
    
    </div>
</div>
      </>);
    } 
    else if(localStorage.getItem("token")!=undefined && localStorage.getItem("role")=="user")
    {
      setHeaderContent(<>
              <div id="tooplate_header_wrapper">
	<div id="tooplate_header">
    
    	<div id="site_title">
            <h1><a href="http://www.tooplate.com" rel="nofollow">Pawn Shop<span>Buy & Sell Antiques</span></a></h1>
        </div> {/* end of site_title */}
        
        <div id="header_right">
          <p style={{"color":"white"}} >Welcome To User Panel</p>            	
        </div>
    
    </div>
</div>
</>);
    }
    else
    {
      setHeaderContent(<>
      <div id="tooplate_header_wrapper">
	<div id="tooplate_header">
    
    	<div id="site_title">
            <h1><a href="http://www.tooplate.com" rel="nofollow">Pawn Shop<span>Buy & Sell Antiques</span></a></h1>
        </div> {/* end of site_title */}
        
        <div id="header_right">
        
        	<div id="social_box">
                <ul>
                    <li><a href="#"><img src="./assets/images/facebook.png" alt="facebook" /></a></li>
                    <li><a href="#"><img src="./assets/images/twitter.png" alt="twitter" /></a></li>
                    <li><a href="#"><img src="./assets/images/linkedin.png" alt="linkin" /></a></li>
                    <li><a href="#"><img src="./assets/images/technorati.png" alt="technorati" /></a></li>
                    <li><a href="#"><img src="./assets/images/myspace.png" alt="myspace" /></a></li>                
                </ul>
                <div class="cleaner"></div>
			</div>   
			         
             <div id="search_box">
                <form action="#" method="get">
                    <input type="text" value="Search" name="q" size="10" id="searchfield" title="searchfield" onfocus="clearText(this)" onblur="clearText(this)" />
                  <input type="submit" name="Search" value="" id="searchbutton" title="Search" />
                </form>
            </div>
            	
        </div>
    
    </div>
</div>
      </>);
    }   
    },1);
  },[]);  


  return (
<>
    <Auth />    
    { HeaderContent } 
</>
  );

}

export default Header;
