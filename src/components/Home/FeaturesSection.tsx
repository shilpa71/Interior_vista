import React from "react";
import "../../styles/FeaturesSection.css";
import { Container, Row, Col, Card } from "react-bootstrap";

// Images
import bedImg from "../../assets/Home-image/image 107.svg";
import sofaImg from "../../assets/Home-image/Tablist → Tab → SVG.svg";
import lampImg from "../../assets/Home-image/image 109.svg";

const FeaturesSection: React.FC = () => {
  return (
    <Container className="my-5">
      {/* Heading */}
      <h2 className="fw-bold heading-text text-center mb-5">
        Here are a few <span className="highlight">reasons</span> why our <br />
        customers choose ios.
      </h2>

      {/* Features Row */}
      <Row className="justify-content-center">
        {/* Beds */}
        <Col md={4} sm={12} className="feature-col">
          <Card className="feature-card beds-card p-3">
            <div className="d-flex align-items-start">
              <img src={bedImg} alt="Beds" className="icon-img me-3" />
              <div className="text-start">
                <h5 className="fw-bold">Beds</h5>
                <p className="text-muted mb-0">
                  Duis mollis commodo luctus cursus commodo tortor mauris.
                </p>
              </div>
            </div>
          </Card>
        </Col>

        {/* Sofa */}
        <Col md={4} sm={12} className="feature-col">
          <Card className="feature-card p-3">
            <div className="d-flex align-items-start">
              <img src={sofaImg} alt="Sofa" className="icon-img me-3" />
              <div className="text-start">
                <h5 className="fw-bold">Sofa</h5>
                <p className="text-muted mb-0">
                  Vivamus sagittis lacus augue fusce dapibus tellus nibh.
                </p>
              </div>
            </div>
          </Card>
        </Col>

        {/* Lamp */}
        <Col md={4} sm={12} className="feature-col">
          <Card className="feature-card p-3">
            <div className="d-flex align-items-start">
              <img src={lampImg} alt="Lamp" className="icon-img me-3" />
              <div className="text-start">
                <h5 className="fw-bold">Lamp</h5>
                <p className="text-muted mb-0">
                  Vestibulum ligula porta felis maecenas faucibus mollis.
                </p>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default FeaturesSection;
