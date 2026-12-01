import { Route, Routes, useLocation } from "react-router"
import HomePage from "../pages/home"
import BaseLayout from "./layouts/BaseLayout"
import Catalog from "../pages/catalog"


const ROUTE_COLORS = {
  '/catalog': '#FBF7F2'
}



function App() {
  const { pathname } = useLocation();
  const backgroundColor = ROUTE_COLORS[pathname] ?? '#ffffff';
  
  return (
    <div style={{minHeight: '100vh', backgroundColor}}>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route index element={<HomePage />} />
          <Route path='catalog' element={<Catalog />}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
