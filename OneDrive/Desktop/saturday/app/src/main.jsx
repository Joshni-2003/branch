import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Style from './App'
import CustomNavbar from './Components/Navbar'
// import Axios from './App'
{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';
import BgColorExample from './Components/Card';
import BasicExample from './Components/Coursels'


// import Store from './App'
// import Fake from './App'
// import App, { Child, Fetch, FetchProducts, Parent, Products, Base as Tail } from './App.jsx'
// import Function from './App.jsx'
// import Arrow from './App.jsx'


createRoot(document.getElementById('root')).render(
  <div>
    {/* <Function/>
    <Tail/>
    <Parent name="javascript"/>
    <Child>
      react
    </Child>

    <Fetch/>
    <FetchProducts/>
    <Products/> */}
    {/* <Arrow/> */}
    {/* <Fake/> */}
    {/* <Store/> */}
    {/* <Axios/> */}
    <CustomNavbar/>
    
   <Style/>
   <BasicExample/>
   
   {/* <BgColorExample/> */}
  </div>
  
  
)
