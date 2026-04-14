import {useState} from 'react';
function Condition(){
    const [count,setCount]=useState(0);
    //ager value 1 hoti to kuch nahi print hota
    return(
        <div>
            <h1>Multiple Condition in React js</h1>
            {
                count==0?<h1>Condition 1</h1>:null
            }
        </div>
    )
}
export default Condition;