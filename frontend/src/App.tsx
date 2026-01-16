import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetail";
import AddRestaurant from "./pages/AddRestaurant";
import UpdateRestaurant from "./pages/UpdateRestaurant";

const App = () => {
  return (
    <Routes>
      {/* wrap your route elements
      React Router looks at the current URL and figures out which Route matches.
      then it renders the corresponding component */}
      <Route path="/" element={<Home />} />
      <Route path="/addrestaurant" element={<AddRestaurant />} />
      <Route path="/updaterestaurant/:id" element={<UpdateRestaurant />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/restaurants/:id" element={<RestaurantDetails />} />
      {/* :id is a route parameter. tells React Router this is a variable part of the URL */}
    </Routes>
  );
};

export default App;
