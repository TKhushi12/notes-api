  const Note=require('./models/Note')
  
  require('dotenv').config();
 
 const express=require('express');
 const mongoose=require('mongoose');
  mongoose.connect(process.env.MONGO_URI)
   .then(()=>console.log('Connected to MongoDB'))
   .catch((err)=>console.log('Connection Failed',err))

 const app=express();

 app.use(express.json());


 app.get('/notes',async(req,res)=>{
          try{
              const notes= await Note.find();
              res.send(notes);
          }
          catch(error){
            console.log(error);
           res.status(500).send('Not found')
          }
 })
  app.post('/notes',async (req,res)=>{
     try{
        const note=await Note.create({text:req.body.text})
        res.status(201).send(note);
     }
     catch(error){
      console.log(error)
           res.status(500).send('not found')
     }
 })

 app.get('/notes/:id', async(req,res)=>{
   try{
       
       const note=await Note.findById(req.params.id);
       if(note){
         res.send(note);
       }
       else return res.status(404).send('Note not found');
   }
   catch(error){
          res.status(500).send('Server error');
   }

 })


 app.put('/notes/:id',async (req,res)=>{
 try{
         const note= await  Note.findByIdAndUpdate(
               req.params.id,
               {text:req.body.text},
               {new:true}
            )
            if(!note){
               return res.status(404).send('Note not found')
            }
            else res.send(note)
         }
         catch(error){
                res.status(500).send('Server error');
         }
 })

 app.delete('/notes/:id',async(req,res)=>{
   try{
        const note= await Note.findByIdAndDelete(req.params.id )
        if(!note){
         return res.status(404).send('Note not found');
        }
        else res.send(note);
   }  
   catch(error){
           res.status(500).send('Server not found');
   }
 })







//  app.get('/notes',(req,res)=>{
//     res.send(notes);
//  })

//  app.get('/notes/:id',(req,res)=>{
//     const note=notes.find((note)=>note.id===Number(req.params.id))
//     if(!note){
//         return res.status(404).send('Note not found');
//     }
//     res.send(note);
//  })

//  app.post('/notes',(req,res)=>{
//    const newNote={
//       id:Date.now(),
//       text:req.body.text,
//       createdAt:new Date()
//    }
//     notes.push(newNote)
//     res.status(201).send(newNote);
//  })
//  app.put('/notes/:id',(req,res)=>{
//   const note=  notes.find((note)=>
//      note.id===Number(req.params.id)
//    )
//    if(!note){
//       return res.status(404).send('note not found');
//    }
//    note.text=req.body.text;
//    res.send(note)
//     })

//    app.delete('/notes/:id',(req,res)=>{
//        notes=notes.filter((note)=>
//          note.id!==Number(req.params.id) 
         
//       )
//       res.send(notes);
//    })


 app.listen(3000,()=>{
     console.log("Server Running");
 })