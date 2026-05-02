import React from 'react'
import StudentList from '../component/StudentList'

function Home(props) {

  return (
    <>
   

    <div className='but'>
     <h1>Student Directory</h1>
    <p>showing {props.students.length} students</p>
    <input type="text" id='search' placeholder='search by name' />
    <button type="button">All</button>
    <button type="button">Enrolled</button>
    <button type="button">Alumini</button>
    

   
   <div>
<StudentList student={props.students}>/</StudentList>

   </div>
   
    </div>
    </>
  )
}

export default Home