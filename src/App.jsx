import React from 'react'
import BookCart from './components/bookCart' // เปลี่ยนเป็นตัวพิมพ์ใหญ่ B
import books from './data/books'

const App = () => {
  return (
    <div>
      <h1>ข้อมูลบัตรนักเรียน</h1>
      
      {/* วนลูปเพื่อนำข้อมูลหนังสือแต่ละเล่มมาแสดงผลผ่านคอมโพเนนต์ BookCart */}
      {books.map((std) => (
        <BookCart
          key={std.id}
          name={std.name}
          img={std.img}ใ
          namebook={std.namebook} // แก้ไขชื่อ Prop ให้ตรงกับที่ bookCart เรียกใช้
          Releasedate={std.Releasedate} // เพิ่มการส่งค่า Releasedate ไปแสดงผล
        />
      ))}
    </div>
  )
}

export default App