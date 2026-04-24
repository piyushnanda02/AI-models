import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function Counter(){

    const { count, increment, decrement } = useContext(CounterContext);

    return(

        <div style={{textAlign:"center"}}>

            <h2>Count: {count}</h2>

            <button onClick={increment}>
                Increase
            </button>

            <button onClick={decrement}>
                Decrease
            </button>

        </div>

    )

}

export default Counter