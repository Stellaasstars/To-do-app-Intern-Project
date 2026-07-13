import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";

const Form = ({ setTodosIds, setTodoMap }) => {
  const [input, setInput] = useState("");

  
  const handleAdd = (e) => {
      e.preventDefault();
      const trimmedInput = input.trim();

  if (!trimmedInput) {  
    toast.error("Please enter a task!");
    return;
  }
  
    const id = Date.now();
    const newTodo = {
      id: id,
      text: trimmedInput,
      completed: false,
    };
  
    // // practical
    setTodosIds((prev) => [...prev, newTodo.id]);
    setTodoMap((prev) => ( { ...prev, [newTodo.id]: newTodo }));
    setInput("");

    toast.success("Task added!");
    
  };

  return (
    <div className="mt-8 w-full">
      <form name="form" className="flex w-full flex-col gap-3 rounded-lg border border-white/70 bg-white p-3 shadow-sm sm:flex-row" onSubmit={handleAdd}>
        <input
          id="todo-input"
          placeholder="Add your task"
          className="min-h-12 flex-1 rounded-md border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="min-h-12 rounded-md bg-cyan-600 px-6 font-bold text-white shadow-sm transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-200"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default Form;
