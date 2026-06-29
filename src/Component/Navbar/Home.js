import React from "react";
import classes from '../Navbar/Home.module.css';

function Home() {
  return (
    <div className={classes.home }>
        <a href="/">Home</a>
        <a href="/">Courses</a>
        <a href="/">Services</a>
        <a href="/">Placement</a>
        <a href="/">About us</a>
        <a href="/">Contact us</a>

    </div>
  );
}

export default Home;