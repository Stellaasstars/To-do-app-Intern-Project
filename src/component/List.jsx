import React, { useState } from "react";
import Item from "./Item";
import {toast} from "react-toastify";
const List = ({ todos, setTodos }) => {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [todoToDelete, setTodoToDelete] = useState(null);

    const handleDeleteTask = () => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== todoToDelete.id)
    );

    setTodoToDelete(null);

    toast.success("Task deleted successfully!");
  };

 return (
  <>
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
          setTodoToDelete={setTodoToDelete}
        />
      ))
    )}
  </div>
 {todoToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-2">
              Delete Task
            </h2>

            <p className="mb-6">
              Are you sure you want to delete this task ?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setTodoToDelete(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteTask}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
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
