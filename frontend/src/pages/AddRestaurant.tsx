import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

export default function AddRestaurant() {
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const navigate = useNavigate();

  // event handler function
  async function handleSubmit(formData: FormData) {
    const name = formData.get("name") as string | null;
    const cuisine_index = formData.get("cuisine") as string | null;
    const price = formData.get("price") as string | null;
    const city = formData.get("city") as string | null;
    const image_url = formData.get("image_url") as string | null;

    // Validation
    if (!name) {
      setValidationError("Name is required");
      return;
    }
    if (!cuisine_index) {
      setValidationError("Cuisine is required");
      return;
    }

    if (!price) {
      setValidationError("Price is required");
      return;
    }

    if (!city) {
      setValidationError("City is required");
      return;
    }

    const body = {
      name,
      cuisine_id: Number(cuisine_index),
      price: Number(price),
      city,
      image_url: image_url || default_image,
    };

    try {
      const response = await fetch("http://localhost:8000/restaurants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      // Redirect to restaurants page after success
      navigate("/restaurants");
    } catch (err) {
      console.error(err);
      setError("Failed to add restaurant. Try again later.");
    }
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <>
      <h1>Add Restaurant</h1>
      {validationError ? (
        <p style={{ color: "red" }}>{validationError}</p>
      ) : null}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(new FormData(e.currentTarget));
        }}
        style={{ maxWidth: "400px", margin: "1rem" }}
      >
        {/* when form is submited, dont reload page,  */}
        {/* new FormData(formElement) gives you form input values automatically. it gives you formData.get("city")  formData.get("cuisine")*/}
        {/* after gathering form values, pass the FormData object to handleSubmit function above where we validate values and send to backend */}
        <div>
          <label>Name:</label>
          <input type="text" name="name" />
        </div>

        <div>
          <label>Cuisine:</label>
          <select name="cuisine" defaultValue="">
            \{" "}
            <option value="" disabled>
              -- Select a cuisine --
            </option>
            {cuisines.map((cuisine, index) => (
              <option key={index} value={index + 1}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Price:</label>
          <select name="price" defaultValue="">
            <option value="" disabled>
              -- Select price --
            </option>
            {priceOptions.map((num) => (
              <option key={num} value={num}>
                {"$".repeat(num)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>City:</label>
          <input type="text" name="city" />
        </div>

        <div>
          <label>Image URL (optional):</label>
          <input type="text" name="image_url" />
        </div>

        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
          <button type="submit">Add</button>
          {/* when button is clicked, submit the form. onSubmit is called. handleSubmit runs */}
          <button type="button" onClick={() => navigate("/restaurants")}>
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}
