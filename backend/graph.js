import  { MessagesAnnotation } from "@langchain/langgraph";
 import { StateGraph } from "@langchain/langgraph";
import llm from "./config/llm.js"
import {ToolNode} from "@langchain/langgraph/prebuilt"
import websearchTool from "./tools/websearchTool.js";
import fetchTool from "./tools/fetchTool.js";
import imageTool from "./tools/imageTool.js";


const tools=[websearchTool,fetchTool,imageTool]

const llmWithTools = llm.bindTools(tools)
const llmres = async (state)=>{
   const response = await llmWithTools.invoke(state.messages)
   return {
    messages:[response],
   }

}

const toolNode = new ToolNode(tools)

const shouldContinue = async (state)=>{

    const lastMessage = state.messages[state.messages.length - 1]

    if(lastMessage?.tool_calls?.length>0){
        return "toolNode"
    }else{
        return "__end__"
    }

}


const graph = new StateGraph(MessagesAnnotation)
.addNode("llm",llmres)
.addNode("toolNode" ,toolNode )
.addEdge("__start__" , "llm")
.addConditionalEdges("llm" , shouldContinue)
.addEdge("toolNode",'llm')
// .addEdge("llm" , "__end__")
.compile();


export default graph ;