import SignInBtn from "./SignInBtn";
import DownloadCV from "./DownloadCV";

function Card() {
    return (
        <div className="card text-center">
            <div className="card-header">
                This Website was built to show case that I have the skills and capacity to 
            </div>
            <div className="card-body">
                <h5 className="card-title text-danger">
                "Use a WSO2 product in a real-world project or solution. Click to see proof of concept."

                </h5>
                <SignInBtn />
                <p className="card-text">The web application showcases my ability to integrate a Custom application with "WSO2 Identity Server API." Note that majority of the code base is handcoded, generative AI was used for debugging also bootstrap code snipets where effectively used for rapid development.</p>
                <div className="d-flex justify-content-center gap-2">
                    <a href="https://thiwankareiss.github.io/ThiwankaReiss/" className="btn btn-success">My portfolio website</a>
                    <DownloadCV />
                </div>
            </div>
            <div className="card-footer text-body-secondary">
                Call : +94 75 094 4507
            </div>
        </div>
    );
}

export default Card;