import cvFile from '../assets/CV.pdf'

function DownloadCV() {
    return (
        <a href={cvFile} download="Thiwanka_Reiss_CV.pdf" className="btn btn-warning">
            Download CV
        </a>
    )
}

export default DownloadCV
