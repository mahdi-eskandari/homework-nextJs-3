'use client'
import { Button } from '@mui/material'
import Link from 'next/link'
import React from 'react'

const styleSpans = { fontSize: "16px", fontWeight: "600", color: "black" }
const stylePara = { color: "#242424ff" }

export default function RecipesCard({ recipe, btnHref }) {
    return (
        <div>

            <div style={{ borderRadius: "20px", background: " linear-gradient(40deg, #661496ff, rgba(207, 46, 46, 0.95))", marginTop: "100px", display: "flex", justifyContent: "center", alignItems: "center", gap: "100px", height: "500px" }}>

                <div style={{ width: "35%", padding: "40px" }}>
                    <img style={{ width: "100%", borderRadius: "20px" }} src={recipe.image} alt={recipe.name} />
                </div>



                <div style={{ width: "40%", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
                    <h2>{recipe.name}</h2>
                    <p style={stylePara}><span style={styleSpans}>ingredients: </span>{recipe.ingredients}</p>
                    <p style={stylePara}><span style={styleSpans}>instructions: </span>{recipe.instructions}</p>
                    <p style={stylePara}><span style={styleSpans}>difficulty: </span>{recipe.difficulty}</p>
                    <p style={stylePara}><span style={styleSpans}>rating: </span>{recipe.rating}</p>
                    <p style={stylePara}><span style={styleSpans}>tags: </span>{recipe.tags}</p>

                </div>

            </div>
            <div style={{ textAlign: "center" }}>
                <Button variant="outlined" sx={{ padding: "10px 30px", border: "1px solid #3b3a3aff", color: "#3b3a3aff", margin: "30px 0", borderRadius: "10px", width: "350px", fontSize: "18px" }}>
                    <Link href={btnHref}>Go Back</Link>
                </Button>

            </div>
        </div>


    )
}
