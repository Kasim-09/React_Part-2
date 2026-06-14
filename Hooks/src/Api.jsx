import { useState,useEffect } from "react";
import axios from "axios";
const Api = () => {
    const [img, setImg] = useState("")
    useEffect(()=>{
        axios.get("https://dog.ceo/api/breeds/image/random")
        .then((res)=>{
            setImg(res.data.message)
        })
        .catch((err)=>{
            console.log(err)
        },[])
})
    return(
        <>
            <img src={img} width="300px"/>
        </>
    )
}
export default Api;