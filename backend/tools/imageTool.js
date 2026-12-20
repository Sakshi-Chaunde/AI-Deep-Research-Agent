import { tool } from "@langchain/core/tools";
import ateve from "../config/ateve.js";
import z from "zod";
const imageTool = tool(

     async({query})=>{
        const response = await ateve.searchImages({
            query,
            "maxResults":10,
            "safeSearch":true
        })
        console.log(response)
        return response

    },
    {
        name: "image_search",
        description:
            "Search the internet for relevant images. Use this tool when the user explicitly requests pictures, images, visual references, or image results.",
        schema: z.object({
            query: z.string().describe(
                "Describe the images to search for"
            )
    })
}
);

export default imageTool;