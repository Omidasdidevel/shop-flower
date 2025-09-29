import { React, useState } from 'react'
import { useRoutes } from 'react-router-dom'
import Home from './component/Home'
function App() {

 const routes = useRoutes([
  { path:"/", element:<Home /> },
 ]);
  return (
    <div>
      {routes}
    </div>
  )
}

export default App
