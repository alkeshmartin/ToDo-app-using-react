// Dashboard
import React, { useEffect, useState } from 'react'
import CardTodo from '../components/CardTodo'
import ManageList from '../components/ManageList'
import { getallTodoDataAPI } from '../services/allApi'

function MainHome() {
    const [tododatacard, setTodoDataCard] = useState([])
    const [isTodoAdded, setIsTodoAdded] = useState()
    const [isTodoUpdated, setIsTodoUpdated] = useState()

    const getallTodoData = async () => {
        try {
            const result = await getallTodoDataAPI()
            console.log(result);
            setTodoDataCard(result.data)
        } catch (error) {
            console.log(error);
        }
    }
    console.log(tododatacard);
    useEffect(() => {
        getallTodoData()
    }, [isTodoAdded, isTodoUpdated])
    return (
            <div className="container mt-5">
                <div className="d-flex justify-content-center">
                    <ManageList setIsTodoAdded = {setIsTodoAdded} />
                </div>
                <div className="row mt-5">
                    {
                        tododatacard?.length > 0 ? (
                            tododatacard.map((todo)=>(
                                <div className="col-4">
                                    <CardTodo setIsTodoAdded={setIsTodoAdded} todo={todo} setIsTodoUpdated={setIsTodoUpdated}/>
                                </div>
                            ))):
                            <h4 className='text-center text-danger w-100'>No task Added</h4>
                    }
                </div>
            </div>
    )
}

export default MainHome