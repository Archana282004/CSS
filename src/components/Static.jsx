import React from "react";
import image from "./image1.jpeg"
import "./Stat.css"

const Static = () => {
    return (
        <div className="stat">
            <h1>Static Positioning</h1>
            <img src={image} alt="Static Example"/>
            <h2>All HTML elements are positioned static by default. Static positioned elements are not affected by the top, bottom, left, and right properties. An element with the position static, is always positioned according to the normal flow of the page</h2>
        </div>
    )
}
export default Static;