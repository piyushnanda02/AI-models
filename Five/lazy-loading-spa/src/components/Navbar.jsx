import { Link } from "react-router-dom";

function Navbar(){

  return(

    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      padding:"15px",
      background:"#222",
      color:"white"
    }}>

      <h2>Lazy Loading SPA</h2>

      <div>

        <Link to="/" style={{marginRight:"15px",color:"white"}}>Home</Link>

        <Link to="/about" style={{marginRight:"15px",color:"white"}}>About</Link>

        <Link to="/contact" style={{color:"white"}}>Contact</Link>

      </div>

    </nav>

  )

}

export default Navbar