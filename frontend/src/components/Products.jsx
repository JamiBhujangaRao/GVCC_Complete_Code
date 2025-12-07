import { useState, useEffect } from "react";
import { instance } from "../axios/api";
function Products() {
  const [productsList, setProductsList] = useState([]);

  useEffect(() => {
    const productList = async () => {
      const responseList = await instance.get("/products");
      console.log(responseList.data);
      const formattedProductsList = responseList.data.map((each) => ({
        id: each.id,
        name: each.name,
        category: each.category,
        shortDesc: each.short_desc,
        longDesc: each.long_desc,
        price: each.price,
        imageUrl: each.image_url,
        createdAt: each.created_at,
      }));

      setProductsList(formattedProductsList);
      console.log(productList);
    };

    productList();
  }, []);

  return (
    <div>
      <ul>
        {productsList.map((each) => (
          <li className="each-product" key={each.id}>
            <img className="product-image" src={each.imageUrl} />
            <p>{each.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
