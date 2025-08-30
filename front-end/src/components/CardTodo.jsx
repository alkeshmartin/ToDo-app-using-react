// jobcard
import React from 'react'
import Card from 'react-bootstrap/Card';
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import ManageList from './ManageList';
import { deleteTodoDataAPI } from '../services/allApi';

function CardTodo({ todo, setIsTodoAdded , setIsTodoUpdated}) {
    console.log(todo);
    const handleDelete = async (id) =>{
        // console.log(id);
        try {
            const result = await deleteTodoDataAPI(id)
            console.log(result);
            setIsTodoAdded(result)
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <Card style={{ width: '100%', backgroundColor: "rgb(217 249 157)" }} className='mb-3'>
                <Card.Body>
                    <Card.Title>Todo</Card.Title>
                    <Card.Text>
                        {todo?.id}
                    </Card.Text>
                    <Card.Text>
                        {todo?.task}
                    </Card.Text>
                    <div className='d-flex justify-content-between flex-wrap gap-2'>
                        <ManageList isEdit={true} todoID={todo?.id} setIsTodoUpdated={setIsTodoUpdated} />
                        <button className='btn btn-danger' onClick={()=>handleDelete(todo?.id)}><MdDeleteForever /></button>
                    </div>
                </Card.Body>
            </Card>
        </>
    )
}

export default CardTodo
