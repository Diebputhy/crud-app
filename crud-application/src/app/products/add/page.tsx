'use client'
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [qty, setQty] = useState<number>(0);
  const [image, setImage] = useState<File | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name)
    formData.append("price", price.toString())
    formData.append("qty", qty.toString())
    if(image) formData.append("image", image)

    const res = await fetch("http://localhost:3001/product", {
      method : "post",
      body : formData

    });
    if(res.ok){
      router.push("/products");
    }else{
      console.log('Failed to add data');
    }
  }
  return (
    <div className='min-h-screen flex justify-center  bg-gray-300 items-center p-6'>
      <div className='p-6 bg-white md:w-1/2 w-full rounded-2xl shadow-2xl'>
      <h1 className='text-xl font-bold mb-4 text-center'>Add Product</h1>
      <form onSubmit={handleSubmit} className='space-y-4  w-full'>
        <label className="block font-medium mb-1">Product Name</label>
        <input type="text" 
          placeholder='name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='border p-2 w-full rounded'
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
        />
         <label className="block font-medium mb-1">Quantity</label>
        <input
          type="number"
          placeholder="Quantity"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          className="border p-2 w-full rounded"
          required
        />
         <label className="block font-medium mb-1">Product Image</label>
        <input
          type="file"
          placeholder="Image"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          className="border p-2 w-full rounded"
          accept='image/*'
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2  rounded">
          Save
        </button>
         <button type="button" 
            className="bg-red-500 text-white px-4 py-2 ml-6 rounded" 
            onClick={() => router.push('/products')}>
          Cancel
        </button>
      </form>
    </div>
    </div>
  )
}

export default AddProduct