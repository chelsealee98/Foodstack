import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function intToDollar(price: number) {
  return "$".repeat(price);
}
interface Restaurant {
  id: number;
  name: string;
  cuisine_name: string;
  city: string;
  price: number;
  image_url: string;
}
const Restaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  async function handleDeleteButton(id: number) {
    try {
      const response = await fetch(`http://localhost:8000/restaurants/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`${response.status}`);
      }
      const newRestaurantList = restaurants.filter(
        (restaurant) => restaurant.id !== id
      );
      setRestaurants(newRestaurantList);
    } catch (error) {
      console.error("Failed to delete restaurant:", error);
    }
  }

  async function fetchRestaurants() {
    try {
      const response = await fetch("http://localhost:8000/restaurants");
      const data = await response.json();
      setRestaurants(data);
      setLoading(false);
    } catch (error) {
      setError(error as Error);
      setLoading(false);
      console.error("Error loading restaurants:", error);
    }
  }

  useEffect(() => {
    fetchRestaurants();
  }, []);

  if (error) {
    return <div>Something went wrong loading restaurants, try again..</div>;
  }
  if (loading) {
    return <div>Loading...</div>;
  }
  //
  return (
    <>
      <h1>Restaurants</h1>
      <Link
        to="/addrestaurant"
        className="add-restaurants-button"
        style={{ color: "white", textDecoration: "none" }}
      >
        Add Restaurant
      </Link>
      <div
        id="restaurants-list"
        style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}
      >
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.id}
            to={`/restaurants/${restaurant.id}`} // route to detail page
            style={{ textDecoration: "none", color: "inherit" }} //
          >
            <div
              className="restaurant-card"
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "1rem",
                width: "200px",
              }}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  // stop  link from navigating to detail page
                  e.stopPropagation();
                  //   prevent link from being triggered
                  handleDeleteButton(restaurant.id);
                }}
                className="delete"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                🗑️
              </button>

              <img
                src={restaurant.image_url}
                alt={restaurant.name}
                className="img"
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  marginBottom: "0.5rem",
                }}
              />
              <div>
                <strong>{restaurant.name}</strong>
              </div>
              <div>{restaurant.cuisine_name}</div>
              {restaurant.city}
              <div>{intToDollar(restaurant.price)}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};
export default Restaurants;
