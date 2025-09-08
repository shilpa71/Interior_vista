import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import logoimg  from "../assets/Home-image/Meubel House_Logos-05 (1).png"

const NavbarComponent: React.FC = () => {
  return (
    <Navbar expand="lg" bg="white" className="shadow-sm py-3">
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/" className="fw-bold d-flex align-items-center">
          <img
            src={logoimg}
            alt="logo"
            width="30"
            className="me-2"
          />
          IOS INTERIORS
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="me-3 fw-semibold">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
            <Nav.Link href="/projects">Projects</Nav.Link>
            <Nav.Link href="/service">Service</Nav.Link>
            <Nav.Link href="/contact">Contact</Nav.Link>
          </Nav>
          <Button
            variant="light"
            className="px-4"
            style={{ backgroundColor: "#fde5d1", border: "none" }}
          >
            Get Started
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
