// Create a React app:• Add Start and Stop buttons• When Start is clicked, counter increments every second• When Stop is clicked, counter stops• Use useEffect with cleanup
import { useState, useEffect } from "react";
function UseEffect() {
    const [count, setCount] = useState(0)
    useEffect(()=>{
        const interval = setInterval(()=>{
            setCount(count+1)
        },1000)
        return()=>{
            clearInterval(interval)
        }
    },[count])
    return(
        <>
            <h1>{count}</h1>
            <button onClick={()=>setCount(0)}>Stop</button>
        </>
    )
}
export default UseEffect;