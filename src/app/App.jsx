import { Route, Routes } from "react-router"
import HomePage from "../pages/home"
import BaseLayout from "./layouts/BaseLayout"
import Catalog from "../pages/catalog"

function App() {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route index element={<HomePage />} />
        <Route path='catalog' element={<Catalog />}/>
      </Route>
    </Routes>
  )
}

export default App
