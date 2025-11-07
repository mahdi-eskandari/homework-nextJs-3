import { getData } from '@/utils/api.fetch'
import Link from 'next/link'
import React from 'react'

export default async function HomeFetchDataPost() {

    const postsData = await getData("https://dummyjson.com/posts")

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                justifyContent: "center", // وسط‌چین کل گرید
                maxWidth: "1000px",       // برای محدود کردن عرض
                margin: "0 auto",         // وسط‌چین کل container
                // backgroundColor: "red",
                marginTop: "20px",
                // marginBottom: "100px"
            }}
        >
            {postsData.posts.slice(0, 10).map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`}>
                    <div
                        style={{

                            display: "flex",
                            flexDirection: "column",         // چینش عمودی
                            justifyContent: "space-around", // فاصله بالا و پایین
                            padding: "15px 20px",
                            border: "1px solid #D3DAD9",
                            borderRadius: "10px",
                            cursor: "pointer",
                            height: "250px",                 // ارتفاع ثابت تا بتونی فاصله درست ببینی
                            // backgroundColor: "red",
                        }}
                    >
                        <div>
                            <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>
                                {post.title}
                            </h3>
                            <p style={{ color: "gray", fontSize: "14px" }}>
                                {post.body.split(" ").slice(0, 20).join(" ")}...
                            </p>

                        </div>

                        <div>
                            <div style={{ marginTop: "10px", fontSize: "12px", color: "blue" }}>
                                {post.tags.map((tag) => (
                                    <span key={tag} style={{ marginRight: "8px" }}>
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>


                    </div>

                </Link>
            ))}
        </div>
    )
}
