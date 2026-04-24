import Home from "./pages/Home";
import { CounterProvider } from "./context/CounterContext";

function App() {

  return (

    <CounterProvider>

        <Home />

    </CounterProvider>

  );

}

export default App;