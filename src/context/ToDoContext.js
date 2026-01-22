import { createContext, useContext } from "react";
export const ToDoContext = createContext({
  todo: [{}],
  addToDo: (work) => {},
  updateToDo: (id, work) => {},
  deleteToDo: (id) => {},
  toggleComplete: (id) => {},
});

export const useToDo = () => {
  return useContext(ToDoContext);
};

export const ToDoProvider = ToDoContext.Provider;