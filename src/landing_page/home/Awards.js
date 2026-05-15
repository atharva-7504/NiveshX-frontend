import React from 'react'
function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src='media/largestBroker.svg' alt='Awards Image'></img>
                </div>
                <div className='col-6 p-5 mt-2'>
                    <h1>Largest stock Broker in India</h1>
                    <p className='mb-5'>2+ million NiveshX clients contribute to over 15% of all retail order volumes in India daily by traiding and investing in:</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Futures and Options</p>
                                </li>
                                <li>
                                    <p>Commidity derivatives</p>
                                </li>
                                <li>
                                    <p>Currency derivatives</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Stockes & IPOs</p>
                                </li>
                                <li>
                                    <p>Direct mutual funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                        <img src='media/pressLogos.png' style={{width:"92%"}}></img>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Awards;