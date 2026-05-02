import React from 'react'
import StudentCard from './StudentCard'

function StudentList(props) {
console.log(props.student)

  return (
    <>
 
    <StudentCard students={props.student}>/</StudentCard>
    </>
  )
}

export default StudentList