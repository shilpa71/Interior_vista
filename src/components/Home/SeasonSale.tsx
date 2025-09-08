import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../../styles/SeasonSale.css";
import sofaImg from "../../assets/Home-image/image 110.svg"; 

const SeasonSale: React.FC = () => {
  return (
    <section className="season-sale-section">
      <Container fluid className="p-0">
        <Row className="align-items-center">
          {/* Left Content */}
          <Col lg={4} className="px-5">
            <p className="sale-subtitle">END OF SEASON SALE</p>
            <h2 className="sale-title">Up To 60% Off</h2>
            <p className="sale-description">
              We bring solutions to make life easier for our customers.
            </p>
          </Col>

          {/* Right Image */}
          <Col lg={8} className="d-flex justify-content-end align-items-center">
            <img src={sofaImg} alt="Sofa Sale" className="sale-img" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SeasonSale;