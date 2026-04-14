import {useState} from 'react';
const Counter=()=>{
    const [count, setCount]=useState(0);
    const [rCounter, setRCounter]=useState(100);
    return(
        <div>
            <h1>Counter: {count}</h1>
            <h1>RCounter: {rCounter}</h1>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setRCounter(rCounter-1)}>Decrement</button>
        </div>
    )
}
export default Counter;