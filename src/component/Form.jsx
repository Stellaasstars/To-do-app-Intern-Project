import React from "react";
import { useState } from "react";

const Form = ({ setTodos }) => {
  const [input, setInput] = useState("");

  const handleAdd = (e) => {
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    e.preventDefault();
    // // practical
    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  return (
    <div>
      <form className="flex gap-2 mt-10" onSubmit={handleAdd}>
        <input
          className="border-2"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="border-2 border-black bg-blue-950 text-white p-3"
        >
          add
        </button>
      </form>
    </div>
  );
};

export default Form;
