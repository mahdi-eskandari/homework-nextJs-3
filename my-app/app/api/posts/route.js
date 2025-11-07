import { getData } from "@/utils/api.fetch"




export async function GET() {
    const data = await getData("https://dummyjson.com/posts")


    return Response.json(data)
}