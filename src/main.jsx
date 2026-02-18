import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


function List(props){
  if (!props.animals){
    return <div>loading...</div>;
  }

  if (props.animals.length === 0){
    return <div>There are no animals on the List</div>
  }

  return (
    <ul>  
      {props.animals.map((animal) => {
        return <li key={animal}>{animal}</li>;
      })}
    </ul>
  )
}

function Appp() {
  const animals = ["dog"];

  return (
    <>
      <h1>Animals: </h1>
      <List animals={animals} />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Appp />
  </StrictMode>,
)
