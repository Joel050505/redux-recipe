import { configureStore } from "@reduxjs/toolkit";
import favoritereducer from "../features/favorites/favoritesSlice";
import { recipesApi } from "../features/recipes/recipesApi";

const saved = localStorage.getItem("favorites");
const preloadedState = {
  favorites: { items: saved ? JSON.parse(saved) : [] },
};

export const store = configureStore({
  reducer: {
    favorites: favoritereducer,
    [recipesApi.reducerPath]: recipesApi.reducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(recipesApi.middleware),
});
// Infer the RootState and AppDispatch types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
