import { createBrowserRouter } from 'react-router'
import { Home } from '@/FSD/pages/home'
import { Profile } from '@/FSD/pages/profile'
import App from '@/App'

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {path: "/home", element: <Home text="C'EST L'ACCUEIL"/>},
      {path: "/profile", element: <Profile text="C'EST LE PROFIL"/>}
    ]
  }
])