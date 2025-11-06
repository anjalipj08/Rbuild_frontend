import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

//add resume api call
export const addResumeAPI =async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`, reqBody)
}

//add resume history api call
export const addHistoryAPI= async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/History`,reqBody)
}

//get all history data
export const getHistoryAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/History`,{})
}

//delete history
export const deleteHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/History/${id}`,{})
}