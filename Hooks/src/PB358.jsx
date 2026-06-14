// Write a program to build React app having 2 input text fields (First name and last name) and display the entered value on the same page.

import { useState } from 'react'
import img1 from "./img1.jpg"
import img2 from "./img2.jpg"


function PB358() {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    return(
        <>
            <input type="text" placeholder='First Name' onChange={(e)=>setFirstName(e.target.value)}/>
            <input type="text" placeholder='Last Name' onChange={(e)=>setLastName(e.target.value)}/>
            <h1>First Name: {firstName}</h1>
            <h1>Last Name: {lastName}</h1>
        </>
    )
}
export default PB358;