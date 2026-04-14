import {useState} from 'react';
import User from './user';
function Toggle(){
    const [display,setDisplay]=useState(true)
    return(
        <>
        <h1>Toggle in React js</h1>
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
        {/* {display ? <h1>Anil Sidhu</h1>:null} */}
        {display? <User />:null}


        </>
    )
}
export default Toggle;