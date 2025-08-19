"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [qty, setQty] = useState<number>(0);
  const [image, setImage] = useState<File | null>(null);

  const router = useRouter();
  const params = useParams();
  const id = params?.productId;

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3001/product/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setName(data.name);
          setPrice(data.price);
          setQty(data.qty);
        });
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price.toString());
    formData.append("qty", qty.toString());
    if (image) formData.append("image", image);

    const res = await fetch(`http://localhost:3001/product/${id}`, {
      method: "PUT",
      body: formData,
    });

    if (res.ok) {
      router.push("/products");
    } else {
      console.log("Failed to update product");
    }
  };
  return (
    <div className='min-h-screen flex justify-center  bg-gray-300 items-center p-6'>
      <div className="p-6 bg-white md:w-1/2 w-full rounded-2xl shadow-2xl">
        <h1 className="text-xl font-bold mb-4 text-center">
          Edit Product</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block font-medium mb-1">Product Name</label>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 w-full rounded"
            required
          />
          <label className="block font-medium mb-1">Price($)</label>
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="border p-2 w-full rounded"
            required
          /><label className="block font-medium mb-1">Quantity</label>
          <input
            type="number"
            placeholder="Quantity"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="border p-2 w-full rounded"
            required
          />
          {/* <label className="block font-medium mb-1">Product Image</label>
          <input
            type="file"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="border p-2 w-full rounded"
            accept="image/*"
          /> */}
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Update
          </button>
          <button type="button" className="bg-red-500 text-white px-4 py-2 ml-6 rounded" onClick={() => router.push('/products')}>
          Cancel
        </button>
        </form>
      </div>
    </div>
  );
}
