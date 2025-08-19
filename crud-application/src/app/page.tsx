'use client'
import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();


  const handleViewProduct = () =>{
    const token = sessionStorage.getItem('token');
    if (!token) {
      router.push("auth/login");
    } else {
      router.push("/products");
    }
  }
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-300 p-6">
        <h1 className="text-4xl font-extrabold mb-4 text-gray-900">
            Welcome to product manager
        </h1>
        <p className="text-gray-600 mb-8  text-center">
        Manage your products easily. Add, update, or delete products with a few clicks.
      </p>
      <button
        onClick={handleViewProduct}
        className="w-48 h-12 bg-blue-600 text-white rounded-lg font-semibold shadow-md hover:bg-blue-700 transition"
      >
        View Products
      </button>
    </div>
  );
}
