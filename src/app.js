const express=require('express');
const noteModel=require('./models/note.model');
const cors=require('cors');

const app=express();
app.use(express.json());
app.use(cors());
app.use(express.static('./public'));

//note create api-->
app.post("/api/note",async(req,res)=>{
    const {title,description}=req.body;
   const notes=await noteModel.create({
        title,description
    })

    res.status(201).json({
        message:'note created succesfully',
        notes
    })
})

//note get api-->
app.get('/api/note',async(req,res)=>{
    const notes=await noteModel.find();
    res.status(200).json({
        message:"note fetched succesfully",
        notes
    })
})


//delete note api-->

app.delete('/api/note/:id',async (req,res)=>{
    const id=req.params.id;
     await noteModel.findByIdAndDelete(id);
     res.status(200).json({
        message:"note deleted succesfully",
     })
})


//not update api-->
app.patch("/api/note/:id",async(req,res)=>{
    const id=req.params.id;
    const{description}=req.body;
    await noteModel.findByIdAndUpdate(id,{description});
    res.status(200).json({
        message:"note updates succesfully"
    })
})

module.exports=app;