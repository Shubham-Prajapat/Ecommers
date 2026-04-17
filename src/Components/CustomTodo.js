import React, { useState , useEffect} from 'react'

const CustomTodo = () => {

    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

      useEffect (()=> {
        const savedTodos = JSON.parse(localStorage.getItem('todos'));
        if(savedTodos){
            setTodos(savedTodos)
        }
    }, [])
       
        const handleChange = (e) =>{
          setInputValue(e.target.value);  
        }
        const handleSubmit = (e) => {
            e.preventDefault();
            if(!inputValue.trim()) return;
            const updatedTodos = [...todos, inputValue];
            setTodos(updatedTodos)
                localStorage.setItem('todos', JSON.stringify(updatedTodos));
            setInputValue('');
        }
        
        const deleteTodo = (index) =>{
            const newTodos = todos.filter((_, i)=> i !== index);
            setTodos(newTodos);
        }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type='text'
                    value={inputValue}
                    onChange={handleChange}
                />
                <button type='submit'>Add To Do</button>
            </form>
            <ul>
                {todos.map((todo, index) =>(
                <li key={index}>
                    {todo}
                    <button onClick={() => deleteTodo(index)}>Delete</button>
                </li>
                ))}
            </ul>
        </div >
    )
}

export default CustomTodo