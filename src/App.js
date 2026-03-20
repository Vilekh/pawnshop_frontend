import './App.css';
import { Routes , Route } from 'react-router-dom';

import Footer from './components/FooterComponent/Footer';
import Header from './components/HeaderComponent/Header';
import Banner from './components/BannerComponent/Banner';
import Main from './components/MainComponent/Main';
import Nav from './components/NavComponent/Nav';
import About from './components/AboutComponent/About';
import Contact from './components/ContactComponent/Contact';
import Service from './components/ServiceComponent/Service';
import Register from './components/RegisterComponent/Register';
import Login from './components/LoginComponent/Login';
import Logout from './components/LogoutComponent/Logout';
import Forgetpassword from './components/ForgetpasswordComponent/Forgetpassword';
import Resetpassword from './components/ResetpasswordComponent/Resetpassword';
import Adminhome from './components/AdminhomeComponent/Adminhome';
import Userhome from './components/UserhomeComponent/Userhome';
import Manageusers from './components/ManageusersComponent/Manageusers';
import Verifyuser from './components/VerifyuserComponent/Verifyuser';
import AddCategory from './components/AddCategoryComponent/AddCategory';
import AddSubCategory from './components/AddSubCategoryComponent/AddSubCategory';
import ViewCategory from './components/ViewCategoryComponent/ViewCategory';
import ViewSubCategory from './components/ViewSubCategoryComponent/ViewSubCategory';
import AIClient from './components/AIClientComponent/AIClient';
import Charity from './components/CharityComponent/Charity';
import Payment from './components/PaymentComponent/Payment';
import Success from './components/SuccessComponent/Success';
import Cancel from './components/CancelComponent/Cancel';

function App() {
  return (
<>    

<Header />

<Banner />

<Nav />

<Routes>
  <Route path='' element={<Main />} ></Route>
  <Route path='/about' element={<About />} ></Route>
  <Route path='/contact' element={<Contact />} ></Route>
  <Route path='/service' element={<Service />} ></Route>
  <Route path='/aiclient' element={<AIClient />} ></Route>
  <Route path='/register' element={<Register />} ></Route>
  <Route path='/login' element={<Login />} ></Route>
  <Route path='/logout' element={<Logout />} ></Route>
  <Route path='/forgetpassword' element={<Forgetpassword />} ></Route>
  <Route path='/resetpassword/:email' element={<Resetpassword />} ></Route>
  <Route path='/vemail/:email' element={<Verifyuser />} ></Route>
  <Route path='/admin' element={<Adminhome />} ></Route>
  <Route path='/manageusers' element={<Manageusers />} ></Route>
  <Route path='/addcategory' element={<AddCategory />} ></Route>
  <Route path='/addsubcategory' element={<AddSubCategory />} ></Route>
  <Route path='/user' element={<Userhome />} ></Route>
  <Route path='/viewcategory' element={<ViewCategory />} ></Route>
  <Route path='/viewsubcategory/:cnm' element={<ViewSubCategory />} ></Route> 
  <Route path="/charity" element={<Charity />} ></Route>
  <Route path="/payment/:uid/:amt/" element={<Payment />} ></Route>
  <Route path="/success" element={<Success />} ></Route>
  <Route path="/cancel" element={<Cancel />} ></Route>
</Routes>

<Footer />


</>
  );
}

export default App;
