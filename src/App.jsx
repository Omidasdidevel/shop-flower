import { React, useState } from 'react'
import { useRoutes } from 'react-router-dom'
import Home from './component/Home'
import Course from './component/Course';
function App() {

 const routes = useRoutes([
  { path:"/", element:<Home /> },
  { path:"/products/:id" , element:<Course />},
  
 ]);
  return (
    <div>
      {routes}
    </div>
  )
}

export default App
