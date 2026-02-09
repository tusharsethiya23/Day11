const express = require("express")

const app = express();
const cors = require('cors')
app.use(cors())


const noteModel = require("./models/notes.model")
app.use(express.json())


app.use(express.static('./public'))
app.post("/api/notes", async(req,res)=>{
    const{title, description} = req.body
    const note = await noteModel.create({
        title,description
    })

    res.status(201).json({
        message:"Note created successfully",
        
    })
})

app.get("/api/notes", async(req,res)=>{
    const note = await noteModel.find();
    res.status(200).json({
        message:"Note fetched successfully",
        note
    })
})

app.delete("/api/notes/:id", async(req, res)=>{
    const id = req.params.id;
    await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        message:"Note deleted successfully"
    })
})

app.patch("/api/notes/:id", async(req,res)=>{
    const id = req.params.id;
    const{title, description} = req.body;

    await noteModel.findByIdAndUpdate(id, {title, description})

    res.status(200).json({
        message:"Note updated successfully"
    })
})


app.use("*name",(req,res)=>{
    res.sendFile(__dirname + '..' + './public/index.html')
})

module.exports = app;