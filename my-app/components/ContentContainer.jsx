'use client'; // مهم: حتماً بالای فایل باشد

import { Container } from "@mui/material";

export default function ContentContainer({ children }) {
    return <Container maxWidth="lg">{children}</Container>;
}