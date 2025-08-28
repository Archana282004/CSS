import NavBar from "./components/Navbar";
import { Outlet } from "react-router-dom";
const Layout = () => (
  <div>
    <NavBar />
    <Outlet /> 
  </div>
)
export default Layout