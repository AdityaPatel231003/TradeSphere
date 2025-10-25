
function RightSection({imageURL,productName,productDescription,LearnMore}) {
    return (<>    
         <div className="container mt-5"  style={{lineHeight:"1.8"}}>
            <div className="row">
                   
                   <div className="col-1 p-5"></div>

                    <div className="col-4 p-5 mt-5">
                        <h2 className="mb-3">{productName}</h2>
                        <p style={{fontSize:"1rem",marginBottom:"15px"}}>{productDescription}</p>
                        <div>
                        <a href={LearnMore} style={{textDecoration:"none"}}>LearnMore <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>

                    <div className="col-4">
                        <img src={imageURL} alt="imageURL" />
                    </div>

                    <div className="col-3 p-5"></div>

                    
            </div>
        </div>
    
    </>);
}

export default RightSection;