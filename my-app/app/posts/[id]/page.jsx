import PostCard from '@/components/PostCard'
import { getById, getData } from '@/utils/api.fetch'
import React from 'react'


export async function generateMetadata({ params }) {
    const { id } = params
    const post = await getById("http://localhost:3000/api/posts", id)

    return {
        title: `${post.title}`
    }
}




export default async function page({ params }) {
    const { id } = params

    const data = await getById("http://localhost:3000/api/posts", id)

    return (
        <div>


            <PostCard post={data} btnHref={"/"} />

        </div>
    )
}
