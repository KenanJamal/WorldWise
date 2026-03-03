import {
  createContext,
  useState,
  useEffect,
  useContext,
  useReducer,
} from "react";
const URL = "http://localhost:8000";

const cityContext = createContext();

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: null,
};
function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };
    case "cities/loaded":
      return { ...state, cities: action.payLoad, isLoading: false };
    case "city/loaded":
      return { ...state, currentCity: action.payLoad, isLoading: false };
    case "city/created":
      return {
        ...state,
        cities: [...state.cities, action.payLoad],
        isLoading: false,
        currentCity: action.payLoad,
      };
    case "city/deleted":
      return {
        ...state,
        cities: state.cities.filter((city) => city.id !== action.payLoad),
        isLoading: false,
        currentCity: {},
      };
    case "rejected":
      return { ...state, error: action.payLoad, isLoading: false };
    default: {
      throw new Error("unkown action type");
    }
  }
}

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(function () {
    async function fetchCities() {
      dispatch({ type: "loading" });
      try {
        const res = await fetch(`${URL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payLoad: data });
      } catch (error) {
        dispatch({ type: "rejected", payLoad: error });
      }
    }
    fetchCities();
  }, []);

  async function fetchCurrentCity(id) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`${URL}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "city/loaded", payLoad: data });
    } catch (error) {
      dispatch({ type: "rejected" });
    }
  }
  async function createNewCity(newCity) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`${URL}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      dispatch({ type: "city/created", payLoad: data });
    } catch (error) {
      dispatch({ type: "rejected" });
    }
  }
  async function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      await fetch(`${URL}/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/deleted", payLoad: id });
    } catch (error) {
      dispatch({ type: "rejected" });
    }
  }
  return (
    <cityContext.Provider
      value={{
        cities,
        isLoading,
        fetchCurrentCity,
        currentCity,
        createNewCity,
        deleteCity,
        error,
      }}
    >
      {children}
    </cityContext.Provider>
  );
}
function useCities() {
  const context = useContext(cityContext);
  if (context === undefined) {
    throw new Error("cities context was used outside cities provider");
  }
  return context;
}

export { CitiesProvider, useCities };
