import { getById } from "@/utils/api.fetch"

export async function GET(request, { params }) {

    const { id } = params
    const data = await getById("https://dummyjson.com/posts", id)

    return Response.json(data)

}
