import { useState } from "react"

function Counter(){
    const [ count, setCount] = useState(0)

    function increaseBtn(){
        setCount(function(count){
            return count +1
        })
    }

    function decreaseBtn(){
        setCount(function(count){
            // if(count===0){
            //     return
            // }
            return count -1
        })
    }    
    
    function resetBtn(){
        setCount(0)
    }

     return (
     <div className="counter">
     <h4>{count}</h4>
     <button onClick={increaseBtn}>increase</button>
     <button onClick={decreaseBtn} disabled={count===0}>decrease</button>
     <button onClick={resetBtn}>reset</button>
     
     
     </div>
     )

}

export default Counter