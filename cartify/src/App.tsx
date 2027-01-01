import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { RouterProvider } from "react-router-dom";
import { render } from "./routes/AppRoutes";
import AuthContextProvider from "./context/AuthContextProvider";
import { Toast } from "@heroui/react";

function App() {
  return (
    <AuthContextProvider>
      <Toast.Provider placement="top end" />
      <RouterProvider router={render} />
    </AuthContextProvider>
  );
}

export default App;
