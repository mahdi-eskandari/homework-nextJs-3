

import UserCard from '@/components/UserCard'
import { getById, getData } from '@/utils/api.fetch'
import React from 'react'



export async function generateMetadata({ params }) {
    const { id } = params
    const user = await getById("http://localhost:3000/api/users", id)

    return {
        title: `${user.firstName} ${user.lastName}`
    }
}





export default async function page({ params }) {
    const { id } = params

    const data = await getById("http://localhost:3000/api/users", id)

    return (
        <div style={{ marginTop: "100px", background: " linear-gradient(40deg, #661496ff, rgba(207, 46, 46, 0.95))", borderRadius: "20px" }}>
            <UserCard data={data} btnHref={"/"} />
        </div>
    )
}
