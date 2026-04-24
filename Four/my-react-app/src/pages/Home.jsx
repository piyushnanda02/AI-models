import Counter from "../components/Counter";

function Home(){

    return(

        <div style={{padding:"40px"}}>

            <h1>Context API State Management</h1>

            <p>
            This example demonstrates global state management using Context API.
            </p>

            <Counter />

        </div>

    )

}

export default Home