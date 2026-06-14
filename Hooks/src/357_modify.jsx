// Write a program to build React app having a button which changes image by clicking it. (Add two images and then if I click again it should change to first image and so on if I click on image then also it should change the image button and image both should work and if I click on image then another image height and width increase to 500)


import { useState } from 'react'
import img1 from "./img1.jpg"
import img2 from "./img2.jpg"

function PB357() {
    const [img, setImg] = useState(img1)
    const [size, setSize] = useState({width: "300px", height: "300px"})
    function changeImg() {
        if(img === img1) {
            setImg(img2)
            setSize({width: "500px", height: "500px"})
        } else {
            setImg(img1)
            setSize({width: "300px", height: "300px"})
        }
    }
    return(
        <>
            <img src={img}  width={size.width} height={size.height} onClick={changeImg}/>
            <br />
            <button onClick={changeImg}>Change Image</button>
        </>
    )
}


export default PB357;