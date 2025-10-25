

function Education() {
    return ( 
          <>
            <div className="container mt-3 p-5">
              <div className="row p-5">

                <div className="col-6 p-5">
                  <img src="media/images/education.svg" alt="education.svg" style={{width:"95%"}} />
                </div>

                <div className="col-6 p-5 mt-5">

                        <h1 className='mb-3 fs-2 p-1'>Free and open market education</h1>
                        <p className='mb-2 text-muted mt-4'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                        <a href="#" style={{textDecoration:"none"}}>Varsity<i class="fa-solid fa-arrow-right mx-1"></i></a>
                        <p className='mb-2 text-muted mt-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                        <a href="#"  style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right mx-1"></i></a>
                </div>

              </div>
            </div>

          </>
      );
}

export default Education;