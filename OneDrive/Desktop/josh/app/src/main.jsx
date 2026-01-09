import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx';
import { Carousel } from 'bootstrap';
import CustomCarousel from './components/Carousels.jsx';
import { CustomSpinner } from './components/customspinner.jsx';
// import Fetch, { Rendering } from './components/FetchProducts.jsx';
import Fetch from './components/FetchProducts.jsx'
import Component from './components/classBased.jsx';
import Render from './components/conditionalrendering.jsx';
import Count from './components/count.jsx';
import Counter from './components/Counter.jsx';
import Parent from './components/ParentpureComponent.jsx';
import Child from './components/ChildPureComponent.jsx';
import Fetchproducts from '../app_2/src/components/functionalbasedcomponent/FetchProducts.jsx';

// let loading=true
let isloading=false
createRoot(document.getElementById('root')).render(
  <>
  <CustomNavbar/>
  <CustomCarousel/>
  {/* <CustomSpinner/> */}
  {/* <Rendering/> */}
  
  {/* <Fetch/> */}
  {/* if(loading){
    <CustomSpinner/>
  }else{
    <fetch/>
  } */}
  {/* {isloading?<CustomSpinner/>:<Fetch/>} */}
  {/* <Component/> */}
  {/* <Render/> */}
  {/* <Counter/> */}
  {/* <Count/> */}
  {/* <Parent/> */}
  {/* <Child/> */}
  <Fetchproducts/>
  </>
)
