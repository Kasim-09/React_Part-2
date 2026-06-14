// Write a program to build React app having a button which changes image by clicking it. (Add two images and then if I click again it should change to first image and so on)

import { useState } from 'react'
import img1 from "./img1.jpg"
import img2 from "./img2.jpg"

function PB357() {
    const [img, setImg] = useState(img1)
    function changeImg() {
        if(img === img1) {
            setImg(img2)
        } else {
            setImg(img1)
        }
    }
    return(
        <>
            <img src={img}  width="300px" onClick={changeImg}/>
            <br />
            <button onClick={changeImg}>Change Image</button>
        </>
    )
}

export default PB357;