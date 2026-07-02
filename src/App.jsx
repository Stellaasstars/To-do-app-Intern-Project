
import { useState } from 'react'
import Form from './component/Form';
import List from './component/List';

function App() {
  const [todos, setTodos] = useState([]);

  return (
    <div className='flex flex-col justify-center items-center min-h-screen'>
      <div className = "font-orbitron font-bold text-5xl">To Do App</div>
      <Form 
      setTodos = {setTodos}
      />
      <List todos = {todos}
      setTodos={setTodos} />
    </div>
  );
}

export default App;
