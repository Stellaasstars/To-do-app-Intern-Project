
import { useState, useEffect , useRef } from 'react'
import Form from './component/Form';
import List from './component/List';
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  const [todosIds, setTodosIds] = useState([]);
  const [todoMap, setTodoMap] = useState({});
  const firstRender = useRef(true);

useEffect(() => {
  

  const savedTodoIds = localStorage.getItem("todoIds");
  const savedTodoMap = localStorage.getItem("todoMap");

  if (savedTodoIds !== null && savedTodoMap !== null) {

    setTodosIds(JSON.parse(savedTodoIds));
    setTodoMap(JSON.parse(savedTodoMap));
  }
}, []);


useEffect(() => {
  if (firstRender.current) {
    firstRender.current = false;
    return;
  }

  
  localStorage.setItem("todoIds", JSON.stringify(todosIds));
  localStorage.setItem("todoMap", JSON.stringify(todoMap));
}, [todosIds, todoMap]);


  return (
 
    <div className='min-h-screen bg-slate-100 px-4 py-10 text-slate-950'>
      <main className="mx-auto flex w-full max-w-2xl flex-col items-center">
      <div className = "font-orbitron text-center text-4xl font-bold tracking-wide text-slate-900 sm:text-5xl">To Do App</div>
      <p className="mt-3 text-center text-sm font-medium text-slate-500">Plan the day, clear the noise.</p>
      <Form 
      setTodosIds = {setTodosIds}
      setTodoMap = {setTodoMap}
      />
      <List 
      todosIds = {todosIds}
      todoMap = {todoMap}
      setTodosIds = {setTodosIds}
      setTodoMap = {setTodoMap}
      />
      <ToastContainer />
      </main>
    </div>
  );
}

export default App;

