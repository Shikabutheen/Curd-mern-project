import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { store_product } from '../Store/stored'

const ProductCard = ({ protect }) => {

    const{deleteProduct}=store_product()


 const [showmsg,setShowMsg]=useState("")

 const [updatemodol,setModol]=useState(protect)

const handledelete=async(del)=>{
    const {msg}=await deleteProduct(del)


     if(!msg){
        setShowMsg("deleted fails 😒")

    }
    else{
        setShowMsg("successfully deleted 🙌")
    }
    setTimeout(() => {
        
        setShowMsg("")
    }, 2000);


   
}

const {updatedProduct}=store_product()
const handleupdate=async(pid,updatemodol)=>{
  await  updatedProduct(pid,updatemodol)

}

  return (
    <>
<div className='col-12 col-md-4 mt-4 hed'>

       <div className="mb-3">
            <div className="card p-3 shadow-sm procard ">

               <div className="card-img col-12 " style={{width: "18rem"}}>
                        <img  src={protect.image} className="card-img-top col-12 col-md-4" alt=""/>
                   <div className="card-body">
                        <h5 className="card-title">{protect.name}</h5>
                        <p className="card-text">${protect.price}</p>

                     <Link to={'#'}>  
              <button 
                    className='btn ed border-outline-white'
                    data-bs-toggle="modal"
                   data-bs-target={`#editModal-${protect._id}`} // id with product id

                    onClick={() => setModol(protect)}   //  Set selected product first
                    >
                    <i className="bi bi-pencil-square"></i>
                    </button>

                        <button 
                        className='btn ed border-outline-danger' 
                        onClick={() => handledelete(protect._id)}
                        >
                        <i className="bi bi-trash"></i>
                        </button>
                     </Link>

                     {showmsg&& <p>{showmsg}</p>}

                     

                    </div>
                </div>
    
            </div>
        </div>

   
</div>

{/*  IT`S show the when u click edit and come to like alert msg */}
   <div className="modal fade" id={`editModal-${protect._id}`} tabIndex="-1"> 

  <div className="modal-dialog">
    <div className="modal-content">

      <div className="modal-header">
        <h5 className="modal-title">Edit Product</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <div className="modal-body">
                    <input 
            type="text" 
            className="form-control mb-2" 
            placeholder="Product Name"
            value={updatemodol.name} 
            onChange={(e) => setModol({ ...updatemodol, name: e.target.value })}
            />

            <input 
            type="text" 
            className="form-control mb-2" 
            placeholder="Product Price" 
            value={updatemodol.price}
            onChange={(e) => setModol({ ...updatemodol, price: e.target.value })}
            />

            <input 
            type="text" 
            className="form-control mb-2" 
            placeholder="Product Image" 
            value={updatemodol.image}
            onChange={(e) => setModol({ ...updatemodol, image: e.target.value })}
            />

      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button 
                        type="button" 
                        className="btn btn-primary" 
                        data-bs-dismiss="modal"
                        onClick={() => {
                            handleupdate(protect._id, updatemodol);
                            document.getElementById(`editModal-${protect._id}`).click(); // closes modal
                        }}
                        >
                        Save Changes
                        </button>


      </div>

    </div>
  </div>
</div>


    </>
  )
}

export default ProductCard
