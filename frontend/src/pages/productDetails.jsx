import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">{product.name}</h2>

      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <p>Stock: {product.quantity}</p>
      <p>Status: {product.status}</p>
    </div>
  );
}
