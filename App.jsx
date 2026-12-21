import Navbar from "./navbar.jsx"
import Home from "./Home"
import { useState } from "react"



const App = () => {
  const [image, setImage] = useState([]);

  const getImageApi = async () => {
    const apiKey = import.meta.env.VITE_UNSPLASH_API_KEY;

    if (!apiKey) {
      console.error("Missing VITE_UNSPLASH_API_KEY. Add it to the .env file.");
      return;
    }

    try {
      const response = await fetch(
        `https://api.unsplash.com/photos/random?count=10&client_id=${apiKey}`,
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch images from Unsplash API (${response.status})`,
        );
      }

      const data = await response.json();
      setImage(data);
    } catch (error) {
      console.error("Error fetching images from Unsplash API:", error);
    }
  };

  return (
    <div>
      <Navbar image={image} />
      <Home onImageChange={getImageApi} image={image} />
    </div>
  );
};

export default App;