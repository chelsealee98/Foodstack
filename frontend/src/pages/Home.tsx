import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Welcome to "Where Should I Eat?"</h1>
      <p>This is your home page.</p>
      <Link
        to="/restaurants"
        className="restaurants-button"
        style={{ color: "white", textDecoration: "none" }}
      >
        Restaurants
      </Link>
    </div>
  );
};

export default Home;
