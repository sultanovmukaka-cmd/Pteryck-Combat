import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Upgrades from './pages/Upgrades'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'upgrades', element: <Upgrades /> },
      { path: 'stats', element: <Stats /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
