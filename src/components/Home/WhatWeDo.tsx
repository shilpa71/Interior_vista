import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../../styles/WhatWeDo.css";
import whatWeDoImg from "../../assets/Home-image/div.elementor-widget-wrap.svg"; // update with your combined image path
import searchIcon from "../../assets/Home-image/List → Item → f_icon.svg.svg"; // update path if needed

const WhatWeDo: React.FC = () => {
  return (
    <section className="whatwedo-section">
      <Container>
        <Row className="align-items-center">
          {/* Left Side - Image */}
          <Col lg={6} className="text-center mb-4 mb-lg-0">
            <img src={whatWeDoImg} alt="What We Do" className="whatwedo-img" />
          </Col>

          {/* Right Side - Content */}
          <Col lg={6}>
            <div className="whatwedo-content">
              <h2 className="whatwedo-title">What We Do!</h2>
              <p className="whatwedo-description">
                It is a long established fact that a reader will be distracted by the
                readable content of a page when looking at its layout
              </p>

              <ul className="whatwedo-list">
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  World Wide Donation
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Various industrial Applications.
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Providing Solutions For Construction, Management
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Engineers design and build the structure
                </li>
              </ul>

              <h2 className="whatwedo-title mt-4">What You Can Do in!</h2>
              <ul className="whatwedo-list">
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Certified & Awards winner
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Work with energetic team
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  Just Because You Work Hard You’ll Be Successful.
                </li>
                <li>
                  <img src={searchIcon} alt="icon" className="list-icon" />
                  For all your construction needs!
                </li>
              </ul>

              <Button className="explore-btn">MORE EXPLORE</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default WhatWeDo;
