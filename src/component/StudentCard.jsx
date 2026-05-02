import React from 'react'

function StudentCard(ele) {


let studentData=ele.students;



// let enrolledFilter=studentData.enrolledFilter
// ((ele)=>{
//   return ele.Active==true;
// }); 
  return (<>

<ul className='list'>
  {
    studentData.map((ele,id)=>{
      return <li key= {id} style={{listStyle:"none"}}>
    <div className='card'>


{ele.isActive?<p className='enrolled'>✅Enrolled</p>:
<p className='alumni'>🎓Alumini</p>}


<p className='name'><b>{ele.name}</b></p>
<p className='age'>Age:{ele.age}</p>
<p className='course'>Course:{ele.course}</p>
<p className='id'>Student Id:{ele.id}</p>
<button className="button">select</button>




</div>
      
      
        </li>
    })
  }
</ul>



 

    </>
  )
}

export default StudentCard