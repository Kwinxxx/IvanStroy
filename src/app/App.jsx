import { Route, Routes, useLocation } from "react-router"
import HomePage from "../pages/home"
import BaseLayout from "./layouts/BaseLayout"
import Catalog from "../pages/catalog"
import ProductPage from "../pages/product"
import CartPage from "../pages/cart"
import AdminPage from "../pages/admin"
import { CartProvider } from "@/entities/cart"
import { ROUTES } from "@/shared/config/routes"


const CATALOG_BACKGROUND = '#FBF7F2'

const getBackgroundColor = (pathname) => {
  const isTinted = pathname.startsWith(ROUTES.CATALOG) || pathname.startsWith(ROUTES.CART)

  return isTinted ? CATALOG_BACKGROUND : '#ffffff'
}

function App() {
  const { pathname } = useLocation();
  const backgroundColor = getBackgroundColor(pathname);

  return (
    <CartProvider>
      <div style={{minHeight: '100vh', backgroundColor}}>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route index element={<HomePage />} />
            <Route path='catalog' element={<Catalog />}/>
            <Route path='catalog/:slug' element={<ProductPage />}/>
            <Route path='cart' element={<CartPage />}/>
            <Route path='admin' element={<AdminPage />}/>
          </Route>
        </Routes>
      </div>
    </CartProvider>
  )
}

export default App
