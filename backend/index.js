import express from "express";
import dotenv from "dotenv";
import llm from "./config/llm.js"
import graph from "./graph.js";

// import {HumanMessage,SystemMessage} from "@langchain/core/messages";
dotenv.config();

const app= express();
const port = process.env.PORT || 5000;
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
});
app.use(express.json())

app.get("/health" , (req,res)=>{
    return res.json({"message":"healthy"});
})

app.post("/chat" ,async(req,res)=>{
    const {query} =req.body;

    // const aiMsg = await llm.invoke([
    //     new SystemMessage(
    //         "You are a helpful assistant"
    //     ),
    //     new HumanMessage(query),
    // ]);

    const aiMsg =await graph.invoke({"messages": [{"role": "user", "content":query}]})
console.log(aiMsg.messages[aiMsg.messages.length-1]?.content)
    return res.json({response:aiMsg?.messages[aiMsg.messages.length-1]?.content})
})

app.listen(port ,"0.0.0.0", ()=>{
    console.log(`server started at port ${port}`);
})

