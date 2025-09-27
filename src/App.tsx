import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from "./features/favorites/favoritesSlice";
import { useSearchRecipesQuery } from "./features/recipes/recipesApi";

import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);
  const { data, error, isFetching, isError } = useSearchRecipesQuery({
    q: query,
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <div>
      <h1>Ingridient app</h1>
      <input
        type="text"
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter a ingridient..."
      />
      {isFetching && <p>Loading...</p>}
      {isError && (
        <p style={{ color: "red" }}>
          Failed to get recipes
          {error && "status" in error ? `(Error: ${error.status})` : ""}
        </p>
      )}
      <ul>
        {data?.recipes.map((recipe) => (
          <li key={recipe.id}>
            <h3>{recipe.name}</h3>
            <img src={recipe.image} alt="" width={250} />
            <button
              onClick={() =>
                dispatch(
                  addFavorite({
                    id: recipe.id,
                    title: recipe.name,
                    image: recipe.image,
                    cuisine: recipe.cuisine,
                    difficulty: recipe.difficulty,
                    mealType: recipe.mealType,
                  })
                )
              }
              disabled={favorites.some((fav) => fav.id === recipe.id)}
            >
              {favorites.some((fav) => fav.id === recipe.id)
                ? "In Favorites"
                : "Add to Favorites"}
            </button>
          </li>
        ))}
      </ul>
      <div>
        <h2>Favorites ({favorites.length})</h2>
        <button onClick={() => dispatch(clearFavorites())}>
          Clear All favorites
        </button>

        <ul>
          {favorites.map((fav) => (
            <li key={fav.id}>
              <h3>{fav.title}</h3>
              <img src={fav.image} alt="" width={250} />
              <button onClick={() => dispatch(removeFavorite(fav.id))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
