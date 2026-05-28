import React from 'react'

// เปลี่ยน b เป็นตัวพิมพ์ใหญ่ B เพื่อให้ React รู้ว่าเป็น Component
const BookCart = (props) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
        <h2>{props.name}</h2>
        {/* เปลี่ยนจาก <p> เป็นแท็ก <img> เพื่อให้แสดงรูปภาพได้จริง */}
        <img src={props.img} alt={props.namebook} style={{ width: '150px', height: 'auto' }} />
        <p>ชื่อหนังสือ: {props.namebook}</p>
        <p>วันที่วางจำหน่าย: {props.Releasedate}</p>
    </div>
  )
}

export default BookCart