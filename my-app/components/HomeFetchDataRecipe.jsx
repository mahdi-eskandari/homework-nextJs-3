import { getData } from '@/utils/api.fetch'
import Link from 'next/link'
import React from 'react'



const styleSpans = { color: "#161616ff", fontSize: "15px" }

export default async function HomeFetchDataRecipe() {

    const recipesData = await getData("https://dummyjson.com/recipes")


    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            maxWidth: "1000px",
            margin: "0 auto",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "50px"
        }}>
            {recipesData.recipes.slice(0, 6).map((recipe) => (
                <Link href={`/recipes/${recipe.id}`}>

                    <div style={{
                        display: "flex",
                        flexDirection: "column",         // چینش عمودی
                        justifyContent: "space-around", // فاصله بالا و پایین
                        // padding: "15px 20px",
                        border: "1px solid #D3DAD9",
                        borderRadius: "20px",
                        cursor: "pointer",
                        height: "400px",                 // ارتفاع ثابت تا بتونی فاصله درست ببینی
                        // backgroundColor: "red",

                    }}>
                        <div style={{
                            width: "100%", borderRadius: "20px",
                        }}>
                            <img src={recipe.image} alt={recipe.name} style={{ width: "100%", height: "100%", borderRadius: "10px", padding: "10px", borderRadius: "20px" }} />
                        </div>


                        <div style={{ fontSize: "15px", color: "#44444E", padding: "15px" }}>
                            <h3>{recipe.name}</h3>

                            <p><span style={styleSpans}>cookTimeMinutes: </span> {recipe.cookTimeMinutes}</p>
                            <p><span style={styleSpans}>difficulty: </span> {recipe.difficulty}</p>
                            <p><span style={styleSpans}>rating: </span> {recipe.rating}</p>
                        </div>

                    </div>

                </Link>
            ))}

        </div>
    )
}
