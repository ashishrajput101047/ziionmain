import React from "react";
import classes from '../Navbar/Header.module.css'



import Home from "./Home";
// import Courses from "./Courses";
// import Services from "./Services";
// import Placement from "./Placement";
// import About from "./About";
// import Contact from "./Contact";
import ziionLogo from '../../assets/ziionlogo.png'
function Header() {
  return (
    <div className={classes.header}>
      <img src={ ziionLogo }  alt = 'ziionlogo'  className={classes.img}/>
       <div className={ classes.subheader}>
        <Home />
       {/* <Courses />
       <Services />
       <Placement />
       <About /> 
       <Contact /> */}
       </div>
       <div>
          <button className={ classes.button}>Verified Certificate</button>
       </div>
    </div>
  );
}

export default Header;
