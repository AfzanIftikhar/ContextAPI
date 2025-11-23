import React, { useContext } from 'react'
import { themeData } from '../Context/ThemeContext'

const Nav2 = () => {

    const [theme,setTheme]= useContext(themeData)

  return (
    <div className='nav'>
        <h4>Home</h4>
        <h4>About</h4>
        <h4>Services</h4>
        <h4>{theme}</h4>
      
    </div>
  )
}

export default Nav2
