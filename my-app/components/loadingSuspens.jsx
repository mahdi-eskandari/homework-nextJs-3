import React from 'react'


const divStyles = { width: "190px", height: "230px", backgroundColor: "#cececeff", border: "none", borderRadius: "10px" }

export default function LoadingSuspens() {
    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, 200px)", // عرض ستون = عرض کارت
            gap: "20px",
            justifyContent: "center",  // ردیف‌ها در وسط صفحه
            justifyItems: "start"
        }}>

            <div style={divStyles}></div>




            <div style={divStyles}></div>
            <div style={divStyles}></div>
            <div style={divStyles}></div>
            <div style={divStyles}></div>
            <div style={divStyles}></div>
            <div style={divStyles}></div>
            <div style={divStyles}></div>

        </div>
    )
}
