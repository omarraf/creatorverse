import { useRoutes } from 'react-router-dom';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import EditCreator from './pages/EditCreator';
import AddCreator from './pages/AddCreator';
import './App.css'

function App() {
  let element = useRoutes([
    {
      path: "/",
      element: <ShowCreators />
    },
    {
      path: "/creator/:id",
      element: <ViewCreator />
    },
    {
      path: "/new",
      element: <AddCreator />
    },
    {
      path: "/edit/:id",
      element: <EditCreator />
    }
  ]);

  return element;
}

export default App
