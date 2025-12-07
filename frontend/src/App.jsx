import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import EnquiryForm from "./components/EnquiryForm";

export default function App() {
  return (
    <div>
      <header className="app-header">
        <Link to="/" className="brand">
          Product Showcase & Enquiry
        </Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/enquiry/:id" element={<EnquiryForm />} />
        </Routes>
      </main>
    </div>
  );
}
