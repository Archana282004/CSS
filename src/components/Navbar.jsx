import React from "react";
import "./NavBar.css"
import { NavLink } from "react-router-dom";

const NavBar = () => {
    return (
        <div >
            <div className="navbar">
                <h1 className="head">NavBar</h1>
                <ul className="ulist">
                    <li className="list"><NavLink to="/static" className={({ isActive }) => isActive ? 'link active' : 'link'}>Static </NavLink></li>
                    <li className="list"><NavLink to="/relative" className={({ isActive }) => isActive ? 'link active' : 'link'}>Relative</NavLink></li>
                    <li className="list"><NavLink to="/fixed" className={({ isActive }) => isActive ? 'link active' : 'link'}>Fixed</NavLink></li>
                    <li className="list"><NavLink to="/sticky" className={({ isActive }) => isActive ? 'link active' : 'link'}>Sticky</NavLink></li>
                    <li className="list"><NavLink to="/grid" className={({ isActive }) => isActive ? 'link active' : 'link'}>Grid</NavLink></li>
                </ul>
            </div>
        </div>
    )
}

export default NavBar;