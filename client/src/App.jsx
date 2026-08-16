import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import InfiniteScrollPage from "./pages/InfiniteScrollPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="top-nav">
          <span className="brand">Week 8 · Day 2</span>
          <div className="nav-links">
            <NavLink to="/" end>
              Pagination
            </NavLink>
            <NavLink to="/products/scroll">Infinite Scroll</NavLink>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/scroll" element={<InfiniteScrollPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
