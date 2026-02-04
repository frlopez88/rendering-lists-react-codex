import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const stringVariable = "Just a sentence!"
  const numericVariable = 777
  const boolVariable = false
  const objVariable = {
    name : "Fernando",
    lastname:  "Lopez", 
    age: 37
  }

  const arrayVariable = [ 1,2,3,4,5 ]
  const arrayObjects = [
    {
      name : "Hanna", 
      lastname:  "Bryant",
      age: 28
    }, 
    {
      name : "Ashley", 
      lastname : "Brousand", 
      age : 25
    }, 
    {
      name : "Alessandra", 
      lastname : "Ferguson", 
      age : 28
    }
  ]

  return (
    <>
      <p>{stringVariable}</p>

      <p>{numericVariable}</p>

      <p>This is the bool variable: {boolVariable ? "True value" : "False value" }</p>

      <p>This is an Object: {JSON.stringify(objVariable)} </p>

      <p> This is an array: {arrayVariable}</p>

      <h3>List of Students</h3>
      <ul>
      {
        arrayObjects.map( (item, pos) => (
          <li key={pos} > name: {item.name} - last name: {item.lastname} -  age: {item.age} </li>
        ) )
      }
      </ul>
    </>
  )
}

export default App
