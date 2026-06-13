import { useState } from "react"
import SkillBadge from "./SkillBadge"
import './index.css'

 function StudendCard(props){
    const [mybio, setBio] = useState(true)
    const [favorite, setFavorite] = useState(true)
     
    function toggleFace(){
        setBio(function(previousBio){
            return !previousBio
        })
    }
    function myFavorite(){
        setFavorite(function(prevfavorite){
            return !prevfavorite
        })
    }

    let level, levelClass;
    if(props.skills.length<3){
         level="Beginner"
         levelClass="beginner"
    }
    if(props.skills.length>3 &&
       props.skills.length<=5){
        level="Intemediate"
        levelClass="intermediate"
    }
    if(props.skills.length>5){
        level= "Advance"
        levelClass="advance"
    }
 
       return(
       <main className="student-card">
        <div>
            {<h2>Name: {props.name} {favorite &&<span>❤</span> } {!favorite && <span></span>}</h2>}
        </div>
        <h2>Age: {props.age}</h2>
        <h2>Course: {props.course}</h2>
        <h2>Location: {props.location}</h2>
        <div>
            {mybio && <h2> My Bio: {props.bio}</h2>}
            <button onClick={toggleFace}>{mybio? 'Hide Bio': 'Show Bio'}</button><br/>
            <button onClick={myFavorite}>{favorite? 'Unlike': 'Like'}</button>
        </div>

        <p className={levelClass}>Level: {level}</p>

        <div className="profilestyle">
            {props.skills.map(function( tskill, index){
                return(
                    <div>
                      <SkillBadge
                      key={`${tskill}-${index}`}
                      skill= {tskill}
                      />
                   </div>
               
                )
            }
            )}
        </div>
        <hr/>
       </main>
       )
    }

     export default StudendCard
// this using props to pass parametter dont forget