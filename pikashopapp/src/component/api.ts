import axios from "axios"
import { user, userForm } from "./types"

const api_url="https://jsonplaceholder.typicode.com/users"
export const getUserData=()=>{
    return axios.get<user[]>(api_url)
}
export const createUserData=(form:userForm)=>{
    return axios.post<user>(api_url,form)
}
export const updateUserData=(id:number,form:userForm)=>{
    return axios.put<user>(`${api_url}/${id}`,form)
}
export const deleteUserData=(id:number)=>{
    axios.delete(`${api_url}/${id}`)
}