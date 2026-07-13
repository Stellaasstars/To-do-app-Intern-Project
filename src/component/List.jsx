import React, { useState } from "react";
import Item from "./Item";
import {toast} from "react-toastify";
const List = ({ todosIds, todoMap ,setTodosIds, setTodoMap}) => {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [todoToDelete, setTodoToDelete] = useState(null);

    const handleDeleteTask = () => {
    setTodosIds((prev) =>
      prev.filter((id) => id !== todoToDelete.id)
    );

    setTodoMap((prev) => {
      const updatedMap = { ...prev };
      delete updatedMap[todoToDelete.id];
      return updatedMap;
    })

    setTodoToDelete(null);

    toast.success("Task deleted successfully!");
  };

 return (
  <>
  <div className="mt-6 w-full">
    {todosIds.length === 0 ? (
      <p className="rounded-lg border border-dashed border-slate-400 bg-white/70 px-6 py-10 text-center text-slate-500">
        No tasks yet. Add your first task!
      </p>
    ) : (
      todosIds.map((id) => (
        <Item
          key={id}
          todo={todoMap[id]}
          setTodosIds={setTodosIds}
          setTodoMap={setTodoMap}
          editingId={editingId}
          setEditingId={setEditingId}
          editText={editText}
          setEditText={setEditText}
          setTodoToDelete={setTodoToDelete}
        />
      ))
    )}
  </div>
 {todoToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-2xl">
            <h2 className="mb-2 text-xl font-bold text-slate-950">
              Delete Task
            </h2>

            <p className="mb-6 text-slate-600">
              Are you sure you want to delete this task ?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setTodoToDelete(null)}
                className="rounded-md border border-slate-200 px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteTask}
                className="rounded-md bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
);
}

export default List;
