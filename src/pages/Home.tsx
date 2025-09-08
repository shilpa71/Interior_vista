import React from 'react';
import '../styles/Home.css';
import "bootstrap/dist/css/bootstrap.min.css";
import homeimg from "../assets/Home-image/scandinavian-interior-mockup-wall-decal-background 1.png";
import FeaturesSection from '../components/Home/FeaturesSection';
import BrowseRange from '../components/Home/BrowseRange';
import SeasonSale from '../components/Home/SeasonSale';
import WhatWeDo from '../components/Home/WhatWeDo';
const Home: React.FC = () => {
  return (
   <div>
      <div 
        className="homepage d-flex align-items-center"
        style={{ backgroundImage: `url(${homeimg})` }}
      >
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-lg-6 col-md-8">
              <div className="content-box p-4 p-md-5 rounded">
                <p className="text-uppercase small fw-bold text-muted mb-2">New Arrival</p>
                <h1 className="fw-bold display-5 mb-3">
                  Discover Our <br /> New Collection
                </h1>
                <p className="mb-4 text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                  luctus nec ullamcorper mattis.
                </p>
                <button className="btn book-btn px-4 py-2 fw-bold">
                  BOOK NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FeaturesSection />
      <BrowseRange />
      <SeasonSale />
      <WhatWeDo />
   </div>
  );
};

export default Home;