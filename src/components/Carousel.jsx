import pickAndPlaceImg from '../assets/full-project.jpeg'
import canLoggerImg from '../assets/SmallCircuit2.jpeg'
import thermistorImg from '../assets/Img1.jpeg'
import evDisplayImg from '../assets/HeavyReaact.png'
import arAppImg from '../assets/funiture.png'
import autonomousFsImg from '../assets/8Snwm.png'

const slides = [
    {
        img: pickAndPlaceImg,
        alt: 'Vision-Based Pick-and-Place Robotic System',
        title: 'Vision-Based Pick-and-Place Robotic System',
        subtitle: 'Team Project — Django · React · Three.js · Arduino',
    },
    {
        img: canLoggerImg,
        alt: 'Embedded CAN Bus Data Logger',
        title: 'Embedded CAN Bus Data Logger & Gateway Filter',
        subtitle: 'Team Falcon E Racing — Arduino · MCP2515 · C++ · CAN Bus',
    },
    {
        img: thermistorImg,
        alt: 'Battery Thermal Characterization',
        title: 'Battery Thermal Characterization & Derating Analysis',
        subtitle: 'Team Falcon E Racing — Arduino · Thermistors · DAQ',
    },
    {
        img: evDisplayImg,
        alt: 'Real-Time CAN-Based EV Display',
        title: 'Real-Time CAN-Based Electric Vehicle Display System',
        subtitle: 'CAN Bus · Raspberry Pi · PyQt · React · Python',
    },
    {
        img: arAppImg,
        alt: 'Interactive 3D Product Visualization Web App',
        title: 'Interactive 3D Product Visualization Web Application',
        subtitle: 'Individual Project — React · Three.js · Spring Boot · MySQL',
    },
    {
        img: autonomousFsImg,
        alt: 'Autonomous Formula Student Perception & Navigation',
        title: 'Autonomous Formula Student Perception & Navigation',
        subtitle: 'Team Falcon E Racing — ROS 2 · Jetson Nano · RPLiDAR · RViz',
    },
]

function Carousel() {
    return (
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        data-bs-target="#carouselExampleAutoplaying"
                        data-bs-slide-to={index}
                        className={index === 0 ? 'active' : ''}
                        aria-current={index === 0 ? 'true' : undefined}
                        aria-label={`Slide ${index + 1}`}
                    />
                ))}
            </div>
            <div className="carousel-inner">
                {slides.map((slide, index) => (
                    <div key={index} className={`carousel-item${index === 0 ? ' active' : ''}`}>
                        <div style={{ height: '520px', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={slide.img} alt={slide.alt} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div className="carousel-caption d-none d-md-block">
                            <h5>{slide.title}</h5>
                            <p>{slide.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
}

export default Carousel;