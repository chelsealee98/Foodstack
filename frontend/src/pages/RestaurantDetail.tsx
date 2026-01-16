import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

interface Dish {
  id: number;
  name: string;
}
// define data structure in typescript.
// restaurant can either be null (before fetching) or a Restaurant object
// typescript will warn you if api data doesnt match this shape
interface Restaurant {
  id: number;
  name: string;
  cuisine_name: string;
  city: string;
  price: number;
  image_url: string;
  favorite_dishes: Dish[];
}

const RestaurantDetail = () => {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchRestaurantDetail() {
    try {
      const response = await fetch(`http://localhost:8000/restaurants/${id}`);
      if (response.status === 404) {
        setError("Restaurant not found");
        setLoading(false);
        return;
      }
      if (!response.ok) throw new Error("Failed to fetch restaurant");
      const data = await response.json();
      setRestaurant(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Error loading restaurant details:");
    }
  }
  useEffect(() => {
    fetchRestaurantDetail();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error)
    return (
      <div>Something went wrong loading restaurant details, try again..</div>
    );
  if (!restaurant) return <div>Restaurant not found</div>;
  return (
    <div>
      <h1>{restaurant.name}</h1>
      <p>Cuisine: {restaurant.cuisine_name}</p>
      <p>City: {restaurant.city}</p>
      <p>Price: {"$".repeat(restaurant.price)}</p>

      <h2>Favorite Dishes</h2>
      <ul>
        {restaurant.favorite_dishes.map((dish) => (
          <li key={dish.id} className="dish">
            {dish.name}
          </li>
        ))}
      </ul>
      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/restaurants`);
        }}
        className="back-to-restaurants-button"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        Back to Restaurants
      </button>
    </div>
  );
};

export default RestaurantDetail;
