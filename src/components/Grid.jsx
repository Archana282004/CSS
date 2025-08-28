import React from "react";
import image1 from "./image1.jpeg"
import "./Grid.css";

const Grid = () => {
    return (
        <div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <h1> Grid and Media Queries</h1>
                <h2>CSS Grid is a two-dimensional layout system for the web that allows developers to organize content into rows and columns.</h2>
                <h2>A media query is a CSS technique used to apply different styles based on the characteristics of the device or viewport, such as screen width, height, resolution, or orientation. Media queries enable responsive design by allowing designers to specify different CSS rules for different screen sizes or device types, so that web content adapts fluidly and remains usable and visually appealing across a wide range of devices.</h2>
            </div>
            <div className="container">
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
                <img src={image1} />
            </div>
        </div>

    )
}
export default Grid