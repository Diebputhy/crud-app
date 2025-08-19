
"use client";
import React, { useEffect, useState } from "react";


type Product = {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
};

type ModalMode = "add" | "edit" | null;

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [qty, setQty] = useState<number>(0);
  const [image, setImage] = useState<File | null>(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:3001/product");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data: Product[] = await res.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Open Modal
  const openAddModal = () => {
    setModalMode("add");
    setSelectedProduct(null);
    setName("");
    setPrice(0);
    setQty(0);
    setImage(null);
  };

  const openEditModal = (product: Product) => {
    setModalMode("edit");
    setSelectedProduct(product);
    setName(product.name);
    setPrice(product.price);
    setQty(product.qty);
    setImage(null);
  };

  // Handle Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price.toString());
    formData.append("qty", qty.toString());
    if (image) {
    // If new image is chosen, send it
    formData.append("image", image);
      } else if (modalMode === "edit" && selectedProduct?.image) {
    // If no new image, still send the old filename
    formData.append("oldImage", selectedProduct.image);
    }
    try {
      let url = "http://localhost:3001/product";
      let method = "POST";

      if (modalMode === "edit" && selectedProduct) {
        url = `http://localhost:3001/product/${selectedProduct.id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to save product");

      fetchProducts();
      setModalMode(null);
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Product
  const deleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:3001/product/${id}`, {
      method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-800 text-white py-4 px-6 text-xl font-semibold text-center">
        Product Management App
      </div>

      <div className="container mx-auto p-6">
        {/* Title + Add Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Product List</h2>
          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Product
          </button>
        </div>

        {/* Table */}
        <table className="w-screen md:w-full bg-white shadow-md rounded border">
          <thead className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Image</th>
              <th className="py-3 px-6 text-left">Product Name</th>
              <th className="py-3 px-6 text-left">Quantity</th>
              <th className="py-3 px-6 text-left">Price</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id}>
                  <td className="py-3 px-6">
                    <img
                      src={`http://localhost:3001/uploads/${product.image}`}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="py-3 px-6">{product.name}</td>
                  <td className="py-3 px-6">{product.qty}</td>
                  <td className="py-3 px-6">${product.price}</td>
                  <td className="py-3 px-6 text-center">
                    <div className="flex justify-center space-x-2">
                      <button
                        onClick={() => openEditModal(product)}
                        className="bg-teal-500 text-white px-3 py-1 rounded hover:bg-teal-600"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        
        
      </div>

      {/* Modal */}
      {/* {modalMode && (
        <div className="fixed inset-0 bg-gray-400 bg-opacity-50 flex justify-center items-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded shadow-lg w-1/3 space-y-6"
          >
            <h3 className="text-lg font-bold">
              {modalMode === "add" ? "Add Product" : "Update Product"}
            </h3>

            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="file"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="border p-2 w-full rounded"
              accept="image/*"
              {...(modalMode === "add" ? { required: true } : {})}
            />

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="bg-gray-400 px-4 py-2 rounded text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 px-4 py-2 rounded text-white"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )} */}
    </div>
  );
}

export default ProductList;
