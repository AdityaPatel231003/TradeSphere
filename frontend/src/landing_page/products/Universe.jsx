import React from 'react';

function Universe() {
    return (
        <>   
            <div className="container mt-5 text-center">

                <div className="row text-center mb-3">

                 <p className='fs-4 mb-5'>Want to know more about our technology stack? Check out the TradeSphere blog.</p> 
                <h1 className='mb-4 mt-4 fs-3'>The TradeSphere Universe</h1>
                <p className='fs-5'>Extend your trading and investment experience even further with our partner platforms</p>
                </div>

                <div className="row">
                   <div className="col-4 p-3 mt-5">
                    <img src="media/images/smallcaseLogo.png" alt="smallcaseLogo" style={{marginBottom:"15px",width:"55%"}} />
                    <p className='text-muted text-small'>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs. </p>
                   </div>
                   <div className="col-4 p-3 mt-5">
                    <img src="media/images/sensibullLogo.svg" alt="sensibullLogo" style={{marginBottom:"15px",width:"60%"}} />
                    <p className='text-muted text-small'>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
                    </div>   
                    <div className="col-4 p-3 mt-5">
                    <img src="media/images/goldenpiLogo.png" alt="goldenpiLogo" style={{marginBottom:"15px",width:"45%"}} />
                    <p className='text-muted text-small'>Bonds Trading Platform</p>
                   </div>
                </div>

                <div className="row">
                    
                    <div className="col-4 p-3 mt-5">
                    <img src="media/images/streakLogo.png" alt="streakLogo"  style={{width:"40%",marginBottom:"15px"}}/>
                    <p className='text-muted text-small'>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                   </div>
                   <div className="col-4 p-3 mt-5">
                    <img src="media/images/dittoLogo.png" alt="dittoLogo" style={{width:"31%",marginBottom:"15px"}}/>
                    <p className='text-muted text-small'>Personalized advice on life and health insurance. No spam and no mis-selling.</p>
                   </div>
                   <div className="col-4 p-3 mt-5">
                    <img src="media/images/tijori.svg" alt="tijori" style={{width:"33%",marginBottom:"15px"}}/>
                    <p className='text-muted text-small'>Investment research platform that offers detailed insights on stocks,sectors, supply chains, and more.</p>  
                    </div> 
                    
                </div>

                <button className="p-3 btn btn-primary fs-5 mt-5 text-center"style={{width:"16%",margin:"0 auto"}}>SignUp for free</button>
            </div>
        </>
     );
}

export default Universe;