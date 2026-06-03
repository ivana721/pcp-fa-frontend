import { createContext, useEffect, useReducer } from "react";
import appReducer, { initialState } from "../reducer/appReducer";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState
  );

  useEffect(() => {
    window.appState = state;
  }, [state]);

  return (
    <AppContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </AppContext.Provider>
  );
};