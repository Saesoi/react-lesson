import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useState } from 'react'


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

// a list of todos, each todo object has a task and an id
const todos = [
  { task: "mow the yard", id: crypto.randomUUID() },
  { task: "Work on Odin Projects", id: crypto.randomUUID() },
  { task: "feed the cat", id: crypto.randomUUID() },
];

function TodoList(){
  return(
    <ul>
      {todos.map((todo) =>{
        return <li key={todo.id}>{todo.task}</li>
      })}
    </ul>
  )
}

function Button({text="click me", color="red", fontSize=12}){
  const buttonStyle = {
    color: color,
    fontSize: fontSize + "px"
  }

  return(
    <button style={buttonStyle}>{text}</button>
  )
}

function ButtonApp(){
  return(
    <div>
      <Button />
      <Button text="Dont Click Me" color="blue"/>
      <Button fontSize={50} />
    </ div>
  )
}

function Person(){
  const [person, setPerson] = useState({ name: "Carl", age: 22})

    const handleIncreaseAge = () => {

      const newPerson = {...person, age: person.age + 1 }
      setPerson(newPerson)
    }

    const handleDecreaseAge = () => {
      const newPerson = {...person, age: person.age - 1}
      setPerson(newPerson);
    }
  

  return(
    <> 
    <h1>{person.name}</h1>
    <h1>{person.age}</h1>
    <button onClick={handleIncreaseAge}>Increase Age</button>
    <button onClick={handleDecreaseAge}>Decrease Age</button>
    </>
  )
}

function Personn() {
  const [person, setPerson] = useState({ name: "John", age: 100 });

  const handleIncreaseAge = () => {
    console.log("in handleIncreaseAge (before setPerson call): ", person);
    setPerson({ ...person, age: person.age + 1 });
    // we've called setPerson, surely person has updated?
    console.log("in handleIncreaseAge (after setPerson call): ", person);
  };

  // this console.log runs every time the component renders
  // what do you think this will print?
  console.log("during render: ", person);

  return (
    <>
      <h1>{person.name}</h1>
      <h2>{person.age}</h2>
      <button onClick={handleIncreaseAge}>Increase age</button>
    </>
  );
}

function CustomInput() {
  const [value, setValue] = useState("");

  return (
    <input
      type="text"
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Appp />
    <TodoList />
    <ButtonApp />
    <Person />
    <Personn />
    <CustomInput />
  </StrictMode>,
)
