

function LeftSection({imageURL,productName,productDescription,tryDemo,LearnMore,googlePlay,appStore}) {
    return (<>    
        <div className="container mt-5"  style={{lineHeight:"1.8"}}>
            <div className="row ">
                   
                   <div className="col-1"></div>
                    <div className="col-4 ">
                        <img src={imageURL} alt="imageURL" />
                    </div>

                    <div className="col-2"></div>

                    <div className="col-4 p-5">
                        <h2 className="mb-2">{productName}</h2>
                        <p style={{fontSize:"1rem",marginBottom:"15px"}}>{productDescription}</p>
                        <div>
                        <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo <i class="fa-solid fa-arrow-right"></i></a>
                        <a href={LearnMore} style={{marginLeft:"50px",textDecoration:"none"}}>LearnMore <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                       
                        <div className="mt-3">
                        <a href={googlePlay}><img src="media/images/googlePlayBadge.svg" /></a>
                        <a href={appStore} style={{marginLeft:"12px"}}> <img src="media/images/appstoreBadge.svg" /></a>
                        </div>
                        
                    </div>

                    <div className="col-1"></div>

                    
            </div>
        </div>
    
    </>);
}

export default LeftSection;