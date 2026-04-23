import React , {useState} from 'react'

function  TodoList(){

    const [tasks,setTasks] = useState([])
    const [newtask,setNewTask] = useState("")

    function handleInputChnage(event){
            setNewTask(event.target.value)
    }

    function addtasks(){
        if(newtask.trim()!==""){
            setTasks(t =>[...t,newtask])
            setNewTask("");
        }
       
    }


    function deleteTasks(index){
        const updatedTasks = tasks.filter((_,i)=>i!==index);
        setTasks(updatedTasks)
    }



    function moveTaskUp(index){
        if(index>0){
            const updatedTasks = [...tasks];
            [updatedTasks[index] , updatedTasks[index-1]] = [updatedTasks[index-1],updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }


    function moveTasksDown(index){
        if(index<tasks.length-1){
            const updatedTasks = [...tasks];
            [updatedTasks[index] , updatedTasks[index+1]] = [updatedTasks[index+1],updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }

    return (
        <div className='to-do-list'>
            <h1>To-Do List</h1>

            <div>
                <input
                type='text'
                placeholder='Enter a Task...'
                value={newtask}
                onChange={handleInputChnage}/>
                <button
                className='add-button'
                onClick = {addtasks}>
                    Add
                </button>
        </div>

        <ol>
            {tasks.map((task,index) => (
                <li key={index}>
                    <span className='text'>{task}</span>
                    <button className='delete-button'
                    onClick={() => deleteTasks(index)}>
                        Delete
                        </button>
                        <button className='up-button'
                        onClick={() => moveTaskUp(index)}>
                        👆🏻
                        </button>
                        <button className='down-button'
                        onClick={() => moveTasksDown(index)}>
                        👇🏻
                        </button>
                </li>
            ))}
        </ol>
    </div>

)
}
export default TodoList;