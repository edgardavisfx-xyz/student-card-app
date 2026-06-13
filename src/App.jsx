import { useState } from 'react'
import StudentCard from './StudentCard.jsx'
import SkillBadge from './SkillBadge.jsx'
import Counter from './Counter.jsx'
import './App.css'

function App() {
  
  const students=[
    {
      id:1,
      name:"Ada Johnson",
      age:34,
      course:"React Development",
      location:"Lagos, Nigeria",
      bio:" i am leaning react Develoment",
      skills:["html","css", "javascript","react"]
    },
     {
      id:2,
      name:"Son John",
      age:54,
      course:"frontend Development",
      location:"Lagos, Nigeria",
      bio:" i am leaning frontend Develoment",
      skills:["python","express.js"]
    },
    {
      id:3,
      name:"Ada Hasson",
      age:24,
      course:"backend Development",
      location:"Lagos, Nigeria",
      bio:" i am leaning backend Develoment",
      skills:["ui/ux","Node.js","csharp","tailwind","figma","bootstrap"]
    },
]



 

  return (
  <>
  <StudentCard
   name="John Paul"
   age={40}
   course="Biology"
   location="London. UK"
   bio="i am am learning Mchine Language"
   skills={["html", "css","react","javascript","python","csharp"]}
  />

  <StudentCard
   name="Smith Hidge"
   age={30}
   course="chemistry"
   location="lagos Nigeria"
   bio="i am am learning react"
   skills={["html", "css","javascript","python"]}
  />

  <StudentCard
   name="War Saul"
   age={20}
   course="English"
   location="Warsaw, Poland"
   bio="i am am learning DevOps"
   skills={["html","javascript"]}
  />

  <div>
    {students.map(function(student){
      return(
      <StudentCard
      key={student.id}
      name={student.name}
      age={student.age}
      course={student.course}
      location={student.location}
      bio={student.bio}
      skills={student.skills}
      />
      )
    })}
  </div>

  <div>
    <Counter/>
  </div>

  
  </>
  )
}

export default App
