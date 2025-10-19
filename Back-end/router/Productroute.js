import express from 'express'

import { creationporudct, deleteproduct, getmethod, updatedproduct } from '../controller/product_controller.js'


const router =express.Router()


// Get creation 

router.get('/',getmethod)

// post creation

router.post('/', creationporudct)


// Put Creaton 
router.put('/:id',updatedproduct)

// Delete 

router.delete('/:id',deleteproduct)

console.log(process.env.MONGO_URI);

export default router;