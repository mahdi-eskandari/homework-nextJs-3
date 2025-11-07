import RecipesCard from '@/components/RecipesCard'
import { getById, getData } from '@/utils/api.fetch'
import { Button } from '@mui/material'
import React from 'react'


export async function generateMetadata({ params }) {
    const { id } = params
    const recipe = await getById("https://dummyjson.com/recipes", id)

    return {
        title: recipe.name
    }

}



export default async function page({ params }) {
    const { id } = params

    const data = await getById("https://dummyjson.com/recipes", id)
    // console.log(data);



    return (
        <div>

            <RecipesCard recipe={data} btnHref={"/"} />
        </div>
    )
}
