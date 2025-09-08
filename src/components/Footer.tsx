import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import logoimg  from "../assets/Home-image/Meubel House_Logos-05 (1).png"


const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-top pt-5 pb-3 mt-5">
      <Container>
        <Row>
          {/* Logo + Rights */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold d-flex align-items-center">
              <img
                src={logoimg}
                alt="logo"
                width="30"
                className="me-2"
              />
              IOS INTERIORS
            </h5>
            <p className="text-muted small mb-0">© 2023 Sandbox.</p>
            <p className="text-muted small">All rights reserved.</p>
          </Col>

          {/* Contact Info */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">Get in Touch</h6>
            <p className="text-muted small mb-1">
              Moonshine St. 14/05<br />
              Light City, London,<br />
              United Kingdom
            </p>
            <p className="text-muted small mb-1">info@email.com</p>
            <p className="text-muted small">00 (123) 456 78 90</p>
          </Col>

          {/* Links */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">Learn More</h6>
            <ul className="list-unstyled text-muted small">
              <li><a href="/about" className="text-muted text-decoration-none">About Us</a></li>
              <li><a href="/our-story" className="text-muted text-decoration-none">Our Story</a></li>
              <li><a href="/projects" className="text-muted text-decoration-none">Projects</a></li>
              <li><a href="/terms" className="text-muted text-decoration-none">Terms of Use</a></li>
              <li><a href="/privacy" className="text-muted text-decoration-none">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">Our Newsletter</h6>
            <p className="text-muted small">
              Subscribe to our newsletter to get our news & deals delivered to you.
            </p>
            <Form className="d-flex">
              <Form.Control
                type="email"
                placeholder="Email Address"
                className="me-2"
              />
              <Button
                variant="light"
                style={{ backgroundColor: "#fde5d1", border: "none" }}
              >
                Join
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
