import React, { useContext } from 'react'
import { themeData } from '../Context/ThemeContext'

const Button = () => {

    const [theme,setTheme]=useContext(themeData)

    function ChangeTheme(){
        if(theme == 'light'){
            setTheme('dark')
        }
        else{
            setTheme('light')
        }
    }
  return (
    <div>
      <button
      onClick={ChangeTheme}
      >
        Click to change theme</button>
    </div>
  )
}

export default Button
