//api.js

import {showUser} from "./dom.js"

const api = "http://localhost:3001/users"

export async function GetData() {
    try{
        const response = await axios.get(api)
        return response.data
    }catch(error){
        console.error(error);
    }
}

export async function appendData() {
    let data = await GetData()
    console.log(data);
    
    showUser(data)
}

export async function CheckData(obj) {
    try{
        await axios.put(`${api}/${obj.id}`,obj)
    }catch(error){
        console.error(error);
    }
}
