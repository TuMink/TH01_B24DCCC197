import {useState} from "react";
import TaskDisplay from "./TaskDisplay";

const ToDoApp = () => {
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState("")
    const handleAddTasks = () => {
        if (newTask === "") return;
        setTasks([...tasks, newTask]);
        setNewTask("");
    }
    return (
        <div>
            <input
                type = "text"
                placeholder= "Nhập công việc"
                onChange={(e) => setNewTask(e.target.value)}
            ></input>
            <button onClick = {handleAddTasks}>Thêm</button>
            <ul>
                {tasks.map((t, index) => (
                    <TaskDisplay key = {index} value = {t}/>
                ))}
            </ul>
        </div>
    )
}
export default ToDoApp;