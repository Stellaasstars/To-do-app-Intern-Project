import React from "react";

import { useState } from "react";
import { toast } from "react-toastify";

const Item = ({
  setTodosIds,
  setTodoMap,
  todo,
  editingId,
  setEditingId,
  editText,
  setEditText,
  setTodoToDelete,
}) => {
  const handleToggleComplete = (id) => {
    setTodoMap((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        completed: !prev[id].completed,
      },
    }));
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleSaveEdit = () => {
    const trimmedEditText = editText.trim();

    if (!trimmedEditText) {
      toast.error("Please enter a task!");
      return;
    }

    setTodoMap((prev) => ({
      ...prev,

      [editingId]: {
        ...prev[editingId],
        text: editText,
      },
    }));

    setEditingId(null);
    setEditText("");
    toast.success("Task updated!");
  };

  return (
    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleComplete(todo.id)}
              className="h-5 w-5 cursor-pointer accent-cyan-600"
            />

            <span
              className={todo.completed ? "min-w-0 flex-1 wrap-break-words text-slate-400 line-through" : "min-w-0 flex-1 wrap-break-words text-slate-800"}
            >
              {editingId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900  focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                />
              ) : (
                todo.text
              )}
            </span>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              onClick={() => setTodoToDelete(todo)}
              className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
            >
              Delete
            </button>
            <div>
              {editingId === todo.id ? (
                <button className="rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700" onClick={() => handleSaveEdit()}>Save</button>
              ) : (
                <button className="rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700" onClick={() => handleEdit(todo)}>Edit</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Item;
