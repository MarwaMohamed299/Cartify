
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { RouterProvider } from 'react-router-dom';
import { render } from './routes/AppRoutes';

function App() {
  return <RouterProvider router={render} />
}

export default App
