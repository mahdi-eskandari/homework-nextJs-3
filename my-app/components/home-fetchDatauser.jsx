import { getData } from '@/utils/api.fetch'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function HomeFetchDatauser() {

    const userData = await getData("https://dummyjson.com/users")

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
            {userData.users.slice(0, 14).map((user) => (
                <Link key={user.id} href={`/users/${user.id}`}>
                    <div
                        style={{

                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "15px 20px",
                            border: "1px solid #D3DAD9",
                            borderRadius: "10px"
                        }}
                    >
                        <Image
                            src={user.image}
                            alt={user.firstName}
                            width={64}
                            height={64}
                            style={{ borderRadius: "50%", objectFit: "cover" }}
                        />
                        <p style={{ color: "gray", fontSize: "14px" }}>
                            {user.firstName} {user.lastName}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    )
}
