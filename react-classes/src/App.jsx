import {useState} from 'react';
import Counter from './counter';
import Toggle from './Toggle';
import User from './user';
import multiCondition from './multiCondition';
import Condition from './condition';
function App(){
  const [fruit, setFruit]=useState('Apple');
  const handleFruit=()=>{
    setFruit('Banana');
  }
  return(
    <div>
      <h1>State in React Js</h1>
      <h1>{fruit}</h1>
      <button onClick={handleFruit}>Change Fruit</button>
      <Counter />
      <Toggle />
      <User />
      <Condition />
      <multiCondition />
    </div>
    
  )
}
export default App;