import React, { createContext } from 'react'
import { useState } from 'react'
        
export const  themeData =  createContext()

const ThemeContext = ({children}) => {
    const [theme, setTheme] = useState('light')
  return (
    <div>
        <themeData.Provider value={[theme,setTheme]}>

      {children}
        </themeData.Provider>
    </div>
  )
}

export default ThemeContext
