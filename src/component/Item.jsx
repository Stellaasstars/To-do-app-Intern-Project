import React from 'react'

import { useState } from 'react';

const Item = ({setTodos, todo , editingId, setEditingId, editText, setEditText}) => {
  

  const handleDeleteTask = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (!confirmDelete) return;

    setTodos((prev) => {
      return prev.filter((todo) => todo.id !== id);
    });
  };

  const handleToggleComplete = (id) => {
    setTodos((prev) => {
      return prev.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        }

        return todo;
      });
    });
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleSaveEdit = () => {
    setTodos((prev) => {
      return prev.map((todo) => {
        if (todo.id === editingId) {
          return {
            ...todo,
            text: editText,
          };
        }
        return todo;
      });
    });
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className="border-2 mt-2 p-6 flex flex-col gap-3">
     
        <div  className="p-3 border-2 border-amber-600">
          <div className="flex justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
                className="w-5 h-5 cursor-pointer"
              />

              <span
                className={todo.completed ? "line-through text-gray-500" : ""}
              >
                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="border bg-red-400"
                  />
                ) : (
                  todo.text
                )}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleDeleteTask(todo.id)}
                className="border-2 border-black bg-red-800 text-yellow-100 p-1"
              >
                Delete
              </button>
              <div className=" border-2 p-2 bg-amber-400">
                {editingId === todo.id ? (
                  <button onClick={() => handleSaveEdit()}>Save</button>
                ) : (
                  <button onClick={() => handleEdit(todo)}>Edit</button>
                )}
              </div>
            </div>
          </div>
        </div>
      
    </div>
  );
};


export default Item;
