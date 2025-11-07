'use client'


import { Button } from '@mui/material';
import Link from 'next/link';

const styleSpans = { color: "#1b1b1bff", fontWeight: "600" }

export default function PostCard({ post, btnHref }) {
    return (


        <div style={{ display: "flex", gap: "50px", justifyContent: "center", alignItems: "center" }}>
            <div style={{ maxWidth: "600px", margin: "100px", border: "1px solid #D3DAD9", padding: "50px", borderRadius: "10px", background: " linear-gradient(40deg, #661496ff, rgba(207, 46, 46, 0.95))" }}>
                <h1>{post.title}</h1>
                <p style={{ marginTop: "10px" }}>{post.body}</p>
                <div style={{ marginTop: "15px", color: "#222222ff", fontSize: "15px" }}>
                    <p>👀 <span style={styleSpans}>Views:</span> {post.views}</p>
                    <p>👍 <span style={styleSpans}>Likes:</span> {post.reactions.likes}</p>
                    <p>👎<span style={styleSpans}> Dislikes:</span> {post.reactions.dislikes}</p>
                    <p><span style={styleSpans}>Tags:</span> {post.tags.join(", ")}</p>
                </div>


            </div>

            <Button variant="outlined" sx={{ padding: "10px 30px", border: "1px solid gray", color: "gray" }}>
                <Link href={btnHref}>Go Back</Link>
            </Button>
        </div>
    );
}
