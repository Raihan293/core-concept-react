
import './App.css'
import Todo from './Todo.jsx'

function App() {


  return (
    <>
    <h1>Hello React</h1>
    {/* <Test></Test>
      <Student></Student>
      <Student></Student>
      <Developer name="Mozumder" tech="Python"></Developer>
      <Developer name="Rajon" tech="C++"></Developer>
      <Developer name="Puspo" tech="C"></Developer> */}
      <Todo task="Learn React" isdone={true}></Todo>
      <Todo task="Revise JS" isdone={true}></Todo>
      <Todo task="Take a shower" isdone={false}></Todo>
    </>
  )
}
function Test() {
  return (
    <h1>I am Raihan mia</h1>
  )
}
function Student(){
  return(
    <div className='student'>
      <p>Name</p>
      <p>Department</p>
    </div>
  )
}

function Developer(props){
  console.log(props);
  return(
    <div style={{
      border: '2px solid red',
      borderRadius: '10px'
    }}>
      <h3>Developer: {props.name} </h3>
      <p>Technology: {props.tech} </p>
    </div>
  )
}

export default App
