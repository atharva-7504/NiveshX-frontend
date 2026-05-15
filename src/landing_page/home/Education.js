import React from 'react'

function Education() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src='media/education.svg' style={{width:"90%"}} />
                </div>
                <div className='col-6'>
                    <h1 className='mb-3'>Free and Open market education</h1>
                    <p className="mt-5">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='' style={{textDecoration:"none"}}>Versity <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p>Trading Q&A, the most active trading and investment community in India for all you market related queries</p>
                    <a href='' style={{textDecoration:"none"}}>Trading Q&A <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='col-6'>
                    <h1 className=''></h1>
                </div>
            </div>
        </div>
     );
}

export default Education;