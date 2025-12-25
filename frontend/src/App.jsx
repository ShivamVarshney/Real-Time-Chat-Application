
import './App.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './Component/Home'
import Signup from './Component/Signup'
import Login from './Component/Login'


const router=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/register",
    element:<Signup/>
  },
])

function App() {
 

  return (
    <div className='p-4 h-screen flex items-center justify-center'>
     <RouterProvider router={router}/>
    
    </div>
  )
}

export default App
