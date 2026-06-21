import React,{ useState } from "react"

function Services(){

    const [tasks, setTasks] = useState([""]);
    const [newTask, setNewTask] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newId, setNewId] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [editTask, setEditTask] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [editId, setEditId] = useState("");

    function handleInputChange (event){
        setNewTask (event.target.value);
    }

    function handlePriceChange(event){
        setNewPrice(event.target.value);
    }

    function handleIdChange(event){
        setNewId(event.target.value);
    }

    function addTask(){

        if(newTask.trim() !== "" ){
            setTasks(t =>[...t, { name: newTask, price: newPrice, id: newId }]);
            setNewTask("");
            setNewPrice("");
            setNewId("");
        }

    }

    function deleteTask(index){

        const updatedTask = tasks.filter((_, i) => i !== index );
        setTasks(updatedTask);

    }

    function startEdit(index){
        setEditIndex(index);
        setEditTask(tasks[index].name);
        setEditPrice(tasks[index].price);
        setEditId(tasks[index].id);
    }

    function saveEdit(index){
        const updatedTask = tasks.map((task, i) =>
            i === index ? { name: editTask, price: editPrice, id: editId } : task
        );
        setTasks(updatedTask);
        setEditIndex(null);
        setEditTask("");
        setEditPrice("");
        setEditId("");
    }



    return(<div className="to-do-list">

         <div className="title">
            <div className="item">s</div>
            <div className="item">e</div>
            <div className="item">r</div>
            <div className="item">v</div>
            <div className="item">i</div>
            <div className="item">c</div>
            <div className="item">e</div>
            <div className="item">s</div>
          </div>
          
          <div className="p">
         <div className="pitem">Marnage</div> 
          <div className="pitem">your</div> 
          <div className="pitem">Services</div>
          </div>
        

        <div>
            <input
                   type="text"
                   placeholder="Enter Name..."
                   value={newTask}
                   onChange={handleInputChange}/>

            <input
                   type="text"
                   placeholder="Enter ID..."
                   value={newId}
                   onChange={handleIdChange}/>


            <input
                   type="text"
                   placeholder="Enter Price..."
                   value={newPrice}
                   onChange={handlePriceChange}/>

                   <button
                   className="add-button"
                   onClick={addTask}>
                    Add
                   </button>
        </div>

        <ol>
            {tasks.map((task,index) => 
            <li key={index}>

                {editIndex === index ? (
                    <>
                        <input
                            type="text"
                            value={editId}
                            onChange={(e) => setEditId(e.target.value)}/>

                        <input
                            type="text"
                            value={editTask}
                            onChange={(e) => setEditTask(e.target.value)}/>

                        <input
                            type="text"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}/>

                        <button
                            className="add-button"
                            onClick={() => saveEdit(index)}>
                            Save
                        </button>
                    </>
                ) : (
                    <>
                        <span className="text">{task.name} -id{task.id} -  R{task.price}</span>
                        <button
                            className="delete-button"
                            onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                        <button
                            className="move-button"
                            onClick={() => startEdit(index)}>
                            Edit
                        </button>
                    </>
                )}
                
            </li>
            )}
        </ol>

    </div>);

}
export default Services