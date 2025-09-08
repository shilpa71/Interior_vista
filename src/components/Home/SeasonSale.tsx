import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../../styles/SeasonSale.css";
import sofaImg from "../../assets/Home-image/image 110.svg";

const SeasonSale: React.FC = () => {
  return (
    <section className="season-sale-section">
      <Container fluid className="p-0">
        <Row className="align-items-center justify-content-center">
          {/* Left Content (text) */}
          <Col xs={12} md={6} lg={4} className="px-4 text-center text-lg-start">
            <p className="sale-subtitle">END OF SEASON SALE</p>
            <h2 className="sale-title">Up To 60% Off</h2>
            <p className="sale-description">
              We bring solutions to make life easier for our customers.
            </p>
          </Col>

          {/* Right Image */}
          <Col
            xs={12}
            md={6}
            lg={8}
            className="d-flex justify-content-center justify-content-lg-end align-items-center mt-4 mt-md-0"
          >
            <img src={sofaImg} alt="Sofa Sale" className="sale-img img-fluid" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SeasonSale;
