import {useState} from 'react';

function US1() {
    const [count, setCount] = useState(10);
    function increment() {
        setCount(count+1)
    }
    function decrement() {
        setCount(count-1)
    }
    return(
        <>
            <h1>Count: {count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </>
    )
}
export default US1;