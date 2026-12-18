import { createHashRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Upgrades from './pages/Upgrades'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'upgrades', element: <Upgrades /> },
      { path: 'stats', element: <Stats /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
