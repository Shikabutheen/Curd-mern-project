import { create } from 'zustand'

export const store_product = create((set) => ({
    product: [], // array of products
    setProduct: (prod) => set({ prod }),

    // Create new product
    createProduct: async (newproduct) => {
        if (!newproduct.name || !newproduct.image || !newproduct.price) {
            return { msg: "Please fill all fields" }
        }
        const response = await fetch("/api/products", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newproduct)
        })
        const data = await response.json()
        set((s) => ({ product: [...s.product, data.data] }))
        return { msg: "Successfully added" }
    },

    // Fetch all products
    fetchProduct: async () => {
        try{
               const res = await fetch('/api/products');
        const data = await res.json();
        set({ product: data.data })
        }
        catch(err){
            console.log("get err",err);
            
        }
     
    },

    // Delete a product
    deleteProduct: async (del) => {
        try {
            const res = await fetch(`/api/products/${del}`, {
                method: 'DELETE',
            })
            const data = await res.json()

            if (!data) return { msg: "Delete failed" }

            set((state) => ({
                product: state.product.filter((item) => item._id !== del)
            }))

            return { success: true, msg: "Deleted successfully" }
        } catch (err) {
            console.error("Delete error:", err)
            return { msg: "Delete failed" }
        }
    },


    //UPDATE DATA
    updatedProduct: async (pid, updatemodol) => {
  try {
    const res = await fetch(`/api/products/${pid}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatemodol)
    })

    const data = await res.json()

    if (!data) return { msg: "Update failed" }

    // Update without refresh
    set((state) => ({
      product: state.product.map((product) =>
        product._id === pid ? data.data : product
      )
    }))

    return { success: true, msg: "Updated successfully" }
  } catch (err) {
    console.error("Update error:", err)
    return { msg: "Update failed" }
  }
}

    
}))
