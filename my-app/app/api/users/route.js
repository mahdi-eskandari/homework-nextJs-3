import { getData } from "@/utils/api.fetch"

export async function GET() {
    const data = await getData("https://dummyjson.com/users")

    return Response.json(data)
}