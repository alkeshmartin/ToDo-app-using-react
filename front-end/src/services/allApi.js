import { commonApi } from "./commonApi"
import { serverURL } from "./serverURL"



// add todo data
export const addTodoDataAPI = async (reqBody)=>{
    return await commonApi("POST", `${serverURL}/todo`, reqBody)
}

// api to get all data

export const getallTodoDataAPI = async ()=>{
    return await commonApi("GET", `${serverURL}/todo`, "")
}

// api to delete

export const deleteTodoDataAPI = async (id)=>{
    return await commonApi("DELETE", `${serverURL}/todo/${id}`,"")
}

// Api to edit

export const getEditTodoDataAPI = async (id)=>{
    return await commonApi("GET",`${serverURL}/todo/${id}`,"")
}

// Api to update 
export const getUpdateTodoDataAPI = async (id, reqBody)=>{
    return await commonApi("PUT",`${serverURL}/todo/${id}`,reqBody)
}