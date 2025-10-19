import express from 'express'

import mongoose from 'mongoose'

import { Product } from '../models/products.js'



export const getmethod=async(req,res)=>{
    try{
        const prod=await Product.find({});
        res.status(200).json({msg:"okk " ,data:prod})
    }
    catch (err){
        console.log('err canno get',err.message);
        res.status(500).json({msg:'server err'})
        

    }

}


// post 

export const creationporudct=async(req,res)=>{
    const product =req.body;
    if(!product.name || !product.price || !product.image){
       return res.status(400).json({ success:false, msg :"please  all requird"})

    }
    const savedata=new Product(product)

    try{
        await savedata.save();
        res.status(201).json({success:true,data:savedata})
    }
    catch(err){
        console.log('error creation ',err.message);
        res.status(500).json({success:false,msg :"server fails"})
        
    }

}


//update

export const updatedproduct=async(req,res)=>{
    const {id}=req.params;
    const produ=req.body

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({msg:"invalid user"})  // if data doest not fid shoe this
    }
    try{
 const updats= await Product.findByIdAndUpdate(id,produ,{new:true});
  res.status(200).json({msg:"okk ",data:updats})
    }
    catch(err){
        res.status(404).json({msg:"server err"})
    }
}


// delete
export const deleteproduct=async (req,res)=>{
    const {id} =req.params;
    
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({msg:"invalid user"})  // if data doest not fid shoe this
    }
    try{
        await Product.findByIdAndDelete(id);
        res.status(200).json({msg:"success"})
    }
    catch(err){
        res.status(500).json({msg :"product is not found"})
    }
}