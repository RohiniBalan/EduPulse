import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

function NavBarSection() {
  const navigate = useNavigate();

  return (
    <div className="navbar-container">
      <Navbar bg="light" data-bs-theme="light">
        <div className="d-flex align-items-center justify-content-evenly px-5">
          <img
            src={Logo}
            alt=""
            height="80px"
            className="rounded-pills"
            onClick={() => navigate("/")}
          />
          <Navbar.Brand href="#home" className="main-title">
            <span className="blue">Ed</span>
            <span className="green">uPulse</span>
          </Navbar.Brand>
        </div>
        <Nav className="ms-auto page-links">
          <Nav.Link href="#home" className="mx-4 link">Home</Nav.Link>
          <Nav.Link href="#features" className="mx-4 link">Features</Nav.Link>
          <Nav.Link href="#works" className="mx-4 link">How it Works</Nav.Link>
          <Nav.Link href="#testimonials" className="mx-4 link">Testimonials</Nav.Link>
          <Nav.Link as={NavLink} to="/login" className="mx-4 link">Login</Nav.Link>
          <button className="btn mx-4" onClick={()=> navigate('/signup')}>Get Started</button>
        </Nav>
      </Navbar>
    </div>
  );
}

export default NavBarSection;
