import React, { useState } from "react";
import Item from "./Item";
const List = ({ todos, setTodos }) => {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
 return (
  <div>
    {todos.length === 0 ? (
      <p className="text-gray-500 text-center mt-5">
        No tasks yet. Add your first task!
      </p>
    ) : (
      todos.map((todo) => (
        <Item
          key={todo.id}
          todo={todo}
          setTodos={setTodos}
          editingId={editingId}
          setEditingId={setEditingId}
          editText={editText}
          setEditText={setEditText}
        />
      ))
    )}
  </div>
);
}

export default List;
