import { useContext } from "react"
import Button from "./Button"
import Nav2 from "./Nav2"
import { themeData } from "../Context/ThemeContext"

const Navbar = () => {


    const [theme] = useContext(themeData)
  return (
    <div className={theme}>
        <h3>Afzan</h3>
        <Nav2/>
        <Button/>
      
    </div>
  )
}

export default Navbar
