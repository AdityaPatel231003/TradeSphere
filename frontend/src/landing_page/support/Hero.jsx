import '../../assets/SupportHero.css';
function Hero() {
    return (<>
            <section className="container-fluid p-5" id="supportHero">
                <div id="supportWrapper">
                            <h4>Support Portal</h4>
                            <a href="" className='fs-5'>Track Tickets</a>
                    </div>
                
                <div className="row">

                        <div className="col-1"></div>
                        <div className="col-5 p-5">
                            <h1 className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
                            <input type="text" placeholder='Eg: how do i activate F&O' style={{marginTop:"1rem",marginBottom:"1.8rem"}} />
                            <br />
                            <a href="">Track account opening</a> &nbsp;
                            <a href="">Track segment activation</a> &nbsp;
                            <a href="">intraday margins</a> &nbsp;
                            <a href=""> Kite User manual</a>
                        </div>

                        <div className="col-5 p-5" id="support">
                                <h1 style={{marginBottom:"1.3rem"}}>Featured</h1>
                                <ol style={{lineHeight:"2rem"}}>
                                    <li ><a href="">Current Takeovers and Delisting-January 2025</a></li>
                                    <li><a href="">Latest intraday leverages -MIS & CQ</a></li>
                                </ol>    
                        </div>

                        <div className="col-1"></div>
                  </div>

            </section>
        </> );
}

export default Hero;