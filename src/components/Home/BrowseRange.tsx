import React from "react";
import "../../styles/BrowseRange.css";

import diningImg from "../../assets/Home-image/Mask Group (3).svg";
import livingImg from "../../assets/Home-image/Image-living room (1).svg";
import bedroomImg from "../../assets/Home-image/Mask Group (4).svg";

const BrowseRange: React.FC = () => {
  return (
    <section className="browse-range-frame container text-center">
      {/* Heading */}
      <h2 className="browse-heading">Browse The Range</h2>
      <p className="browse-subtext">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      {/* Image Cards */}
      <div className="browse-row">
        <div className="browse-card">
          <img src={diningImg} alt="Dining" className="browse-img" />
          <h5 className="browse-title">Dining</h5>
        </div>
        <div className="browse-card">
          <img src={livingImg} alt="Living" className="browse-img" />
          <h5 className="browse-title">Living</h5>
        </div>
        <div className="browse-card">
          <img src={bedroomImg} alt="Bedroom" className="browse-img" />
          <h5 className="browse-title">Bedroom</h5>
        </div>
      </div>
    </section>
  );
};

export default BrowseRange;
