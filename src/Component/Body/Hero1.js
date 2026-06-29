import React from "react";
import classes from './Hero1.module.css'
import datascience from '../../assets/DataScience.png'

function Hero1() {
  return (
    <div className={classes.hero1}>
      <div className={classes.proftrn}>PROFESSIONAL TRAINING</div>
      <div className={ classes.course }><h1>All Courses</h1></div>
      <div className={ classes.para }>Explore a wide range of technology courses designed to help you gain in-demand skills, 
      from Web Development and Data Science to AI, Cloud Computing, and more.</div>
      <div className={classes.smallbox}>
        <div className={ classes.active_course}>10 Active Courses</div>
      <div className={ classes.expert}>Expert Instructors</div>
      <div className={ classes.hand}>Hands-on Projects</div>
      <div>
        <img src= {datascience} alt ='datascience'  className={classes.datascience}/>
      </div>
      </div>
    </div>
  );
}

export default Hero1;       