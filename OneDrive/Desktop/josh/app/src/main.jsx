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
import Fetch from './components/FetchProducts.jsx';

createRoot(document.getElementById('root')).render(
  <>
  <CustomNavbar/>
  <CustomSpinner/>
  <CustomCarousel/>
  <Fetch/>
  
  </>
)
