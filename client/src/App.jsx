import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home';
import Note from './components/Note';
import Newnote from './components/Newnote';
import Login from './routes/Login';
import Register from './routes/Register';
import UserProfile from './routes/UserProfile';
import Updatenote from './components/Updatenote';
import Updateprofile from './components/Updateprofile';
import Archived from './components/Archived';
const App = () => {
  const router=createBrowserRouter([{
    path:"/",
    element:<Navbar/>,
    children:[{
      path:"/",
      element:<Home/>
    },]
  },{path:"/note",
    element:<Note/>},
  {path:"/newnote",
    element:<Newnote/>
  },
{path:"/login",
  element:<Login/>
},
{path:"/register",
  element:<Register/>
},
{path:"/userProfile",
  element:<UserProfile/>
},
{path:"/updatenote",
  element:<Updatenote/>
},
{path:"/updateprofile",
  element:<Updateprofile/>
},
{path:"/archived",
  element:<Archived/>
}]);
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
export default App;