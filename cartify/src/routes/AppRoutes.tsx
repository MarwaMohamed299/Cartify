import { createBrowserRouter } from "react-router-dom";
import App from "../App";

export const render =  createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

