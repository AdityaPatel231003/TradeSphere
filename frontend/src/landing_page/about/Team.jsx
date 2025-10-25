

function Team() {
    return (
        <>  
          <div className="container">
                <div className="row p-3 mb-5 border-top">
                    <h1 className=" text-center">People</h1>
                </div>

                <div className="row  p-3  text-muted" style={{lineHeight:"1.6",fontSize:"1.14em"}}>

                    <div className="col-1 p-3"></div>
                    <div className="col-5 p-3 text-center">
                        <img src="media/images/ValidImage-b&W.jpg" alt="founder" style={{borderRadius:"30%",width:"60%"}} />
                        <h4 className="mt-5">Aditya Patel</h4>
                        <h6>Founder,CEO</h6>
                    </div>
                    <div className="col-5 p-3 mt-5" style={{marginTop:"100px"}} >
                        <p>Aditya bootstrapped and founded TradeSphere in 2025 to overcome the hurdles he faced as a trader. Today, TradeSphere has changed the landscape of the Indian broking industry.</p>
                        <p>He is a MERN Stack developer</p>
                       <p>Playing chess is his zen.</p>
                       <p>Connect on  <a href="https://www.linkedin.com/in/adityapatel231003/" style={{textDecoration:"none"}}>Linkedin</a>/
                        <a href="https://github.com/AdityaPatel231003" style={{textDecoration:"none"}}>Github</a></p>
                    </div>
                    <div className="col-1 p-3"></div>
                </div>
            </div>
        </>
      );
}

export default Team;