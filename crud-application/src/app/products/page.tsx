
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";


type Product = {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
};


function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productPerPage = 5;
  const router = useRouter()


  // Check login
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      router.push("auth/login");
    } else {
      fetchProducts(token);
    }
  }, []);
  // Fetch products
  const fetchProducts = async (token : string) => {
    try {
      const res = await fetch("http://localhost:3001/product",{
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch products");
      const data: Product[] = await res.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Product
  const deleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("auth/login");
        return;
      }
      const res = await fetch(`http://localhost:3001/product/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to delete");
      fetchProducts(token);
    } catch (error) {
      console.error(error);
    }
  };

  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("token"); // remove token
    router.push("auth/login");          // redirect to login
  };

  //pagination
  const totalPage = Math.ceil(products.length / productPerPage);
  const indexOfLastProduct = currentPage * productPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productPerPage;
  const currentProduct = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const goToPage = (page:number) =>{
    if(page < 1 || page > totalPage) return;
    setCurrentPage(page);
  }


  return (
    <div className="min-h-screen bg-gray-300">
      <div className="bg-gray-800 text-white py-4 px-6 text-xl flex items-center justify-between">
        {/* Title in the middle */}
        <h1 className="font-semibold text-center flex-1">Product Management App</h1>

        {/* Button at the end */}
        <button 
        onClick={handleLogout}
        className="bg-red-500 text-white px-3 py-1 rounded">
          Logout
        </button>
    </div>

      <div className="container mx-auto p-6">
        {/* Title + Add Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Product List</h2>
          <div className="">
            <Link href="/products/add">
              <button className="bg-blue-600 text-white px-4 py-2 rounded mr-4">Add Product</button>
            </Link>
             {/* <button
              className="bg-red-500 text-white px-3 py-2 rounded items-end"
              >
              Logout
            </button> */}
          </div>
          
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
            {currentProduct.length > 0 ? (
              currentProduct.map((product) => (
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
                      <Link href={`/products/edit/${product.id}`}>
                        <button className="bg-teal-500 text-white px-3 py-1 rounded">Update</button>
                      </Link>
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
                  Product not found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {/* Pagination */}
        {totalPage > 0 && (
          <div className="flex justify-center mt-6 space-x-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled = {currentPage === 1}
              className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
            > 
            Prev 
            </button>
            {Array.from({length : totalPage}, (_, i) =>(
              <button
                key={i + 1}
                onClick={() => goToPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i+1
                  ? "bg-blue-500 text-white": "bg-gray-300"
                }`}
              >
                {i+1}
              </button>
            ))}
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled = {currentPage === totalPage}
              className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
