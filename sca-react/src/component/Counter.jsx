import React, {useState} from 'react';

const Counter = () => {
    const [count,setCount]=useState(0); 

    const increase = () => {
        if (count <10) {
        setCount(count + 1);
        }
    };

    const decrease = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    };

  return (
    <>
    <h1>{count}</h1> 
    <button onClick={increase}>count</button>
    <button onClick={decrease}>decrease</button>
    <button onClick={()=>setCount(0)}>reset</button>

    </>
  );
};

export default Counter