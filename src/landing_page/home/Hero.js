import React from 'react'

function Hero() {
    return ( 
        <div className='container mb-5'>
            <div className='row text-center'>
                <img src='media/homeHero.png' alt='Hero Image' className='mb-5'/>
                <h1>Invest in Everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds</p>
                <button className='p-3 fs-5 mb-5 btn btn-primary' style={{width:"30%",margin:"0 auto",}}>Signup Now</button>
            </div>
        </div>
     );
}

export default Hero;