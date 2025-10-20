import React, { useState } from 'react'
import { store_product } from '../Store/stored.jsx'

const CreatePage = () => {

  // Initialize as an object, not array
  const [newproduct, setNewproduct] = useState({
    name: "",
    price: "",
    image: ""
  })

  const [success, setSuccess] = useState("")

  // Get createProduct function from Zustand
  const { createProduct } = store_product()

  const handleAdd = async () => {
    // Convert price to number
    const productToSend = {
      ...newproduct,
      price: Number(newproduct.price)
    }

    const { msg } = await createProduct(productToSend)
    console.log("response msg:", msg)

    if (!msg) {
      setSuccess("Failed to add 😒")
    } else {
      setSuccess("Added successfully 🙌")
      // Clear the form
      setNewproduct({ name: "", price: "", image: "" })
    }

    // Remove success message after 2 seconds
    setTimeout(() => setSuccess(""), 2000)
  }

  return (
    <div className="container">
      <header className='text-center my-3'>
        <h1>Create the New Product</h1>
      </header>

      <div className='card w-58 rounded p-3'>
        <div className="card-header row d-inline gap-4" style={{ lineBreak: "100px" }}>
          <input
            type="text"
            placeholder='Product Name'
            value={newproduct.name}
            onChange={(e) => setNewproduct({ ...newproduct, name: e.target.value })}
          />
          <input
            type="text"
            placeholder='Product Price'
            value={newproduct.price}
            onChange={(e) => setNewproduct({ ...newproduct, price: e.target.value })}
          />
          <input
            type="text"
            placeholder='Product Image URL'
            value={newproduct.image}
            onChange={(e) => setNewproduct({ ...newproduct, image: e.target.value })}
          />
        </div>

        <button onClick={handleAdd} className='btn btn-info mt-3'>ADD</button>

        {success && <p className='mt-2'>{success}</p>}
      </div>
    </div>
  )
}

export default CreatePage
