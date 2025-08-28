import React from "react";
import image1 from "./image1.jpeg";
import image2 from "./image2.jpeg"
import "./Relative.css";

const Relative = () => {
    return (
        <div className="rel">
            <h1>Relative Positioning</h1>
            <img className="img1" src={image1} alt="Relative Example" />
            <img className="img2" src={image2} alt="Relative Example" />
            <h2>The element with position: relative can be positioned relative to its normal position. This means you can use the top, right, bottom, and left properties to move the element from where it would normally be placed. The space for the elements can be preserved in the layout.</h2>
            
        </div>
    );
};

export default Relative;
