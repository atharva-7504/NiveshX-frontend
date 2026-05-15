import React from 'react'
import Hero from './Hero'
import Team from './Team';
import Navbar from '../Navbar';
import Footer from '../Footer';
function About() {
    return ( 
        <>
            <Navbar/>
            <h1>About Page</h1>
            <Hero/>
            <Team/>
            <Footer/>
        </>
     );
}

export default About;