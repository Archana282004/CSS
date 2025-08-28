import { BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from "./Layout";
import Static from "./components/Static";
import Relative from "./components/Relative";
import Fixed from "./components/Fixed";
import Sticky from "./components/Sticky";
import Grid from "./components/Grid";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Static />} /> 
          <Route path="static" element={<Static />} />
          <Route path="relative" element={<Relative />} />
          <Route path="fixed" element={<Fixed />} />
          <Route path="sticky" element={<Sticky />} />
          <Route path="grid" element={<Grid/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
