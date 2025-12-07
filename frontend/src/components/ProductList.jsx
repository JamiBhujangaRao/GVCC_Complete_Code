import { useEffect, useState } from "react";
import { instance } from "../axios/api";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const perPage = 6;

  const categoryList = [
    "All",
    "Electronics",
    "Furniture",
    "Home & Kitchen",
    "Wearables",
    "Cameras",
    "Sports",
    "Fashion",
    "Personal Care",
    "Accessories",
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = {
          page,
          limit: perPage,
        };
        if (search) params.search = search;
        if (category && category !== "All") params.category = category;

        const res = await instance.get("/products", { params });
        setProducts(res.data.products);
        setTotal(res.data.total);
      } catch (err) {
        console.error("Fetch products error:", err);
      }
    };
    fetchProducts();
  }, [search, category, page]);

  return (
    <div className="container">
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          {categoryList.map((c) => (
            <option value={c === "All" ? "" : c} key={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination
        total={total}
        perPage={perPage}
        current={page}
        onPageChange={setPage}
      />
    </div>
  );
};

export default ProductList;
