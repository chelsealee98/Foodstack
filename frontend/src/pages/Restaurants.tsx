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

  async function fetchRestaurants() {
    try {
      const response = await fetch("http://localhost:8000/restaurants");
      const data = await response.json();
      setRestaurants(data);
      setLoading(false);
    } catch (error) {
      setError(error as Error);
      setLoading(false);
      console.error("Error loading Restaurants:", error);
    }
  }

  useEffect(() => {
    fetchRestaurants();
  }, []);

  if (error) {
    return <p className="error">{error.message}</p>;
  }
  if (loading) {
    return <div>Loading...</div>;
  }
  //
  return (
    <>
      <h1>Restaurants</h1>
      <div
        id="restaurants-list"
        style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}
      >
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.id}
            to={`/restaurants/${restaurant.id}`} // route to detail page
            style={{ textDecoration: "none", color: "inherit" }} // optional: removes link styling
          >
            <div
              key={restaurant.id}
              className="restaurant-card"
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "1rem",
                width: "200px",
              }}
            >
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
