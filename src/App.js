import logo from './platzi.webp';
import './App.css';
import { TodoCounter } from './components/TodoCounter/TodoCounter';
import { TodoSearch } from './components/TodoSearch/TodoSearch';
import { TodoList } from './components/TodoList/TodoList';
import { TodoItem } from './components/TodoItem/TodoItem';
import {  CreateTodoBottom } from './components/CreateTodoBottom/CreateTodoBottom';
import React from 'react';


const defaultTodos = [
  { text: 'Trabajar 1 hora en un proyecto', completed: true },
  { text: 'Tomar el curso de React en Platzi', completed: false },
  { text: 'Estudiar Ingles', completed: false },
  { text: 'Ir a monitoria', completed: false },
];


function App() { 

  const [searchValue, setSearchValue] = React.useState('');
  const [todos, setTodos] = React.useState(defaultTodos);
  const completedTodos = todos.filter(todo => !!todo.completed).length
  const totalTodos = todos.length
  const searchedTodos = todos.filter(
    (todo) => {
      const todoText = todo.text.toLowerCase();
      const searchText = searchValue.toLowerCase();
      return todoText.includes(searchText);
    }
  )

  const toggleTodo = (text) => { 
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(todo => todo.text === text);
    // if (newTodos[todoIndex].completed) {
    //   newTodos[todoIndex].completed = false;
    // } else {
    //   newTodos[todoIndex].completed = true;
    // }  

    //JavaScript puedes simplificar ese if/else usando el operador de negación (!). Esto hace que el código sea más limpio
    newTodos[todoIndex].completed = !newTodos[todoIndex].completed; // Si es true pasa a false, si es false pasa a true
    setTodos(newTodos);
  }

  const deleteTodo = (text) => {
    const newTodos = [...todos];
    const todoIndex = newTodos.findIndex(todo => todo.text === text);
    newTodos.splice(todoIndex, 1);
    setTodos(newTodos);
  }

  const addTodo = (text) => { 
    const newTodos = [...todos];
    newTodos.push({text, completed: false});
    setTodos(newTodos);
  }


  return (
    <React.Fragment>

      <TodoCounter completed={completedTodos} total={totalTodos} />
      <TodoSearch 
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />
      <TodoList>
        {searchedTodos.map(todo => (
          <TodoItem 
          key={todo.text} 
          text={todo.text} 
          completed={todo.completed}
          onComplete={() => toggleTodo(todo.text)}
          onDelete={() => deleteTodo(todo.text)}
          />
        ))}
      </TodoList>

      <CreateTodoBottom />

    
    </React.Fragment>
  );
}

export default App;
