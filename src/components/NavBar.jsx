import DownloadCV from "./DownloadCV";
import SignInBtn from "./SignInBtn";

function NavBar() {
    return (<>
        <nav className="navbar navbar-expand-lg bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand text-white" href="#">Thiwanka Reiss</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                           <DownloadCV />
                        </li>
                        <li className="nav-item ms-2">
                            <a href="https://thiwankareiss.github.io/ThiwankaReiss/" className="btn btn-success">My portfolio website</a>
                        </li>
                        
                        
                    </ul>
                    <form className="d-flex" role="search">
                       
                        <SignInBtn />
                    </form>
                </div>
            </div>
        </nav>
    </>
    );
}
export default NavBar;