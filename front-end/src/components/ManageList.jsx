// ManageJob
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FaRegEdit } from "react-icons/fa";
import { addTodoDataAPI, getEditTodoDataAPI, getUpdateTodoDataAPI } from '../services/allApi';

function ManageList({ isEdit, setIsTodoAdded , todoID, setIsTodoUpdated}) {
    console.log(todoID);
    const [show, setShow] = useState(false);

    // jobdata - tododata
    const [todoData, setTodoData] = useState({
        id: "",
        task: ""
    })
    console.log(todoData);



    const handleAddtask = async () => {
        const { id, task } = todoData;
        console.log(id, task);
        if (!id || !task) {
            alert(`Fill the data`)
        }
        else {
            try {
                const result = await addTodoDataAPI(todoData)
                console.log(result);
                setIsTodoAdded(result)
                handleClose()
            } catch (error) {
                console.log(error);
            }
        }
    }

    const getEditTodoData =async () =>{
        try {
                const result = await getEditTodoDataAPI(todoID)
                console.log(result);
                setTodoData(result.data)
            } catch (error) {
                console.log(error);
            }
    }

    const handleUpdateTodo = async () =>{
        const { id, task } = todoData;
        console.log(id, task);
        if (!id || !task) {
            alert(`Fill the data`)
        }
        else {
            try {
                const result = await getUpdateTodoDataAPI(todoID, todoData)
                console.log(result);
                setIsTodoUpdated(result)
                handleClose()
            } catch (error) {
                console.log(error);
            }
        }
    }

    const handleClose = () => setShow(false);
    const handleShow = () => {
        getEditTodoData()
        setShow(true)
    };

    return (
        <>
            {isEdit ? <Button style={{ backgroundColor: "rgb(101 163 13)" }} onClick={handleShow}>
                <FaRegEdit />
            </Button>
                :
                <Button style={{ backgroundColor: "rgb(101 163 13)" }} onClick={handleShow}>
                    Add List
                </Button>}
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    {isEdit ? <Modal.Title>Edit To Do List</Modal.Title> :
                        <Modal.Title>Add To Do List</Modal.Title>}
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <label htmlFor="">ID:</label>
                        <input type="number" onChange={(e) => setTodoData({ ...todoData, id: e.target.value })} value={todoData?.id} className='form-control'  />
                    </div>
                    <div>
                        <label htmlFor="">Task</label>
                        <input type="text" onChange={(e) => setTodoData({ ...todoData, task: e.target.value })} value={todoData?.task} placeholder='Enter details' className='form-control mt-2'  />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={handleClose}>
                        Close
                    </Button>
                    {isEdit ? <Button variant="success" onClick={()=>handleUpdateTodo(todoID)}>Update</Button> :
                        <Button variant="success" onClick={handleAddtask} >Add</Button>}
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ManageList