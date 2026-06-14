import {useState, useEffect} from "react"
function DigitalClock() {
    const [date, setDate] = useState(new Date())
    useEffect(()=>{
        const timer = setInterval(()=>{
            setDate(new Date())
        },1000)},[])
        return(
            <>
                <h1>{date.getHours()}:{date.getMinutes()}:{date.getSeconds()}</h1>
            </>
        )
}
export default DigitalClock;