import {useState} from 'react';

function US2() {
    const [c, setColor] = useState("yellow")
    return(
        <>
            <h1 style={{color: c}}>LJ UNIVERSITY</h1>
            <button onClick={()=>setColor("red")}>Red</button>
            <button onClick={()=>setColor("blue")}>Blue</button>
            <button onClick={()=>setColor("green")}>Green</button>
        </>
    )
}
export default US2;