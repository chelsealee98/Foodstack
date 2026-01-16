import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const cuisines = [
  "Italian",
  "Japanese",
  "Mexican",
  "Korean",
  "Thai",
  "Chinese",
  "Indian",
  "Vietnamese",
  "Filipino",
  "Taiwanese",
  "French",
  "Spanish",
  "Greek",
  "Hawaiian",
  "American",
  "Other",
];

const priceOptions = [1, 2, 3];

const default_image =
  "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Ffeatured%2F1pf6px6ryqfjtnyr.jpg&f=1&nofb=1&ipt=f512950b592f801fc210c5b5b0c5be3872583e4f98f63047c040a504e5085107";

interface Restaurant {
  id: number;
  name: string;
  cuisine_id: number;
  cuisine_name: string;
  price: number;
  city: string;
  image_url: string;
}

export default function UpdateRestaurant() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Fetch restaurant details
  useEffect(() => {
    if (!id) {
      setError("Invalid restaurant ID");
      setLoading(false);
      return;
    }

    async function fetchRestaurant() {
      try {
        const response = await fetch(`http://localhost:8000/restaurants/${id}`);
        if (!response.ok) throw new Error("Failed to fetch restaurant");

        const data: Restaurant = await response.json();
        setRestaurant(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Couldn't load restaurant details");
        setLoading(false);
      }
    }

    fetchRestaurant();
  }, [id]);

  // Handle form submission
  async function handleSubmit(formData: FormData) {
    if (!restaurant || !id) {
      setError("Restaurant data not available");
      return;
    }

    const name = formData.get("name") as string | null;
    const cuisine_id = formData.get("cuisine") as string | null;
    const price = formData.get("price") as string | null;
    const city = formData.get("city") as string | null;
    const image_url = formData.get("image_url") as string | null;

    if (!name || !cuisine_id || !price || !city) {
      setValidationError("All fields except image are required");
      return;
    }

    const body = {
      name,
      cuisine_id: Number(cuisine_id),
      price: Number(price),
      city,
      image_url: image_url || default_image,
    };

    try {
      const response = await fetch(`http://localhost:8000/restaurants/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);

      // Navigate back to restaurant detail page
      navigate("/restaurants/");
    } catch (err) {
      console.error(err);
      setError("Failed to update restaurant. Try again later.");
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!restaurant) return null;

  return (
    <>
      <h1>Edit Restaurant</h1>
      {validationError && <p className="error">{validationError}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(new FormData(e.currentTarget));
        }}
        style={{ maxWidth: "400px", margin: "1rem" }}
      >
        <div>
          <label>Name:</label>
          <input type="text" name="name" defaultValue={restaurant.name} />
        </div>

        <div>
          <label>Cuisine:</label>
          <select
            name="cuisine"
            defaultValue={restaurant.cuisine_id.toString()}
          >
            <option value="" disabled>
              -- Select a cuisine --
            </option>
            {cuisines.map((cuisine, i) => (
              <option key={i} value={(i + 1).toString()}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Price:</label>
          <select name="price" defaultValue={restaurant.price.toString()}>
            <option value="" disabled>
              -- Select price --
            </option>
            {priceOptions.map((price) => (
              <option key={price} value={price.toString()}>
                {"$".repeat(price)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>City:</label>
          <input type="text" name="city" defaultValue={restaurant.city} />
        </div>

        <div>
          <label>Image URL (optional):</label>
          <input
            type="text"
            name="image_url"
            defaultValue={restaurant.image_url}
          />
        </div>

        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
          <button type="submit">Update</button>
          <button type="button" onClick={() => navigate(`/restaurants/${id}`)}>
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}
