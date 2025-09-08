import React from "react";
import "../../styles/BrowseRange.css";
import diningImg from "../../assets/Home-image/Mask Group (3).svg";
import livingImg from "../../assets/Home-image/Image-living room (1).svg";
import bedroomImg from "../../assets/Home-image/Mask Group (4).svg";

const BrowseRange: React.FC = () => {
  return (
    <section className="browse-range-section">
      <div className="browse-header">
        <h2>Browse The Range</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>

      <div className="browse-cards">
        <div className="browse-card">
          <img src={diningImg} alt="Dining" />
          <h3>Dining</h3>
        </div>
        <div className="browse-card">
          <img src={livingImg} alt="Living" />
          <h3>Living</h3>
        </div>
        <div className="browse-card">
          <img src={bedroomImg} alt="Bedroom" />
          <h3>Bedroom</h3>
        </div>
      </div>
    </section>
  );
};

export default BrowseRange;
