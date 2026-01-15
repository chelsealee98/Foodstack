import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";

const App = () => {
  return (
    <Routes>
      {/* wrap your route elements
      React Router looks at the current URL and figures out which Route matches.
      then it renders the corresponding component */}
      <Route path="/" element={<Home />} />
      <Route path="/restaurants" element={<Restaurants />} />
      {/* <Route path="/restaurant/:id" element={<RestaurantDetail />} /> */}
      {/* :id is a route parameter. tells React Router this is a variable part of the URL */}
    </Routes>
  );
};

export default App;
