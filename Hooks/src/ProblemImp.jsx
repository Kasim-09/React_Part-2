import { useState } from 'react'
import img1 from "./img1.jpg"
import img2 from "./img2.jpg"
import img3 from "./img3.jpg"
import img4 from "./img4.jpg"
import img5 from "./img5.jpg"


function ProblemImp() {
    const arr = [img1,img2,img3,img4,img5]
    const [img, setImg] = useState(arr[0])
    function changeImg() {
        const i = Math.floor(Math.random()*arr.length)
        setImg(arr[i])
        

    }
    return(
        <>
            <img src={img}  width="300px" onClick={changeImg}/>
            <br />
            <button onClick={changeImg}>Change Image</button>
        </>
    )
}

export default ProblemImp;