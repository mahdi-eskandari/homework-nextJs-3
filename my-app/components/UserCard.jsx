'use client'

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Button } from '@mui/material';
import Link from 'next/link';
import "../app/globals.css"; // یا مسیر درست فایل CSS
const styleTiltles = { fontSize: "14px", color: "black", fontWeight: "600" }

export default function UserCard({ data, btnHref }) {
    return (
        <div className='conUserCard' >
            <Card className='userCard' sx={{
                backgroundColor: "transparent",
                boxShadow: 0
            }}>
                <CardMedia
                    component="img"
                    image={data.image}
                    alt={data.firstName}
                    sx={{ maxWidth: "80px", maxHeight: "80px" }}

                />
                <CardContent className='conTypo'>
                    <Typography gutterBottom variant="h4" component="div">
                        {data.firstName} {data.lastName}
                    </Typography>
                    <Typography gutterBottom variant="p" component="div">
                        <span style={styleTiltles}>age:</span> {data.age}
                    </Typography>
                    <Typography gutterBottom variant="p" component="div">
                        <span style={styleTiltles}>email: </span>{data.email}
                    </Typography>

                    <Typography gutterBottom variant="p" component="div">
                        <span style={styleTiltles}>Phone: </span>{data.phone}
                    </Typography>
                </CardContent>

            </Card >
            <Button className='btn' variant="outlined" sx={{ padding: "10px 30px", border: "1px solid #353535ff", color: "#353535ff", marginRight: "50px" }}>
                <Link href={btnHref}>Go Back</Link>
            </Button>
        </div>

    );
}
