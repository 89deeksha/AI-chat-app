const express=require('express');
require('dotenv').config()
const axios=require('axios')
const PORT=process.env.PORT ||4000
const app=express()
const connectDB=require('./Configue')

connectDB()


app.use(express.json())


app.get('/',(req,res)=>{
    res.send("Hello world")

})
app.post('/chat',async(req,res)=>{
    try {
        const message = req.body.message;
        console.log("Sending to Python:", message);

        const response = await axios.post('http://localhost:8000/chat', {
            message: message
            
        }
        
    
    );

        res.json({
            reply: response.data.reply
        }
        
    
    );

    } catch (error) {
        console.log("Error:", error.message);
        res.status(500).json({ error: "Something went wrong" });
    }
    
}

)


app.listen(PORT,()=>{
    console.log("server started at port:",PORT)
})
