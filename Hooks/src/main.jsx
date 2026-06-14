import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PB357 from './PB357.jsx'
import PB357_modify from './357_modify.jsx'
import ProblemImp from './ProblemImp.jsx'
// import UE from './useEffectProgram.jsx'
import DigitalClock from './DigitalClock.jsx'
import UseEffect from './PB385.jsx'
import Api from './Api.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <PB357/> */}
    {/* <PB357_modify/> */}
    {/* <ProblemImp/> */}
    {/* <UseEffect/> */}
    {/* <UE/> */}
    {/* <DigitalClock/> */}
    <Api/>
  </StrictMode>,
)
