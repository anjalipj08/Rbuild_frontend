import React, { useEffect, useState } from 'react'
import { getHistoryAPI , deleteHistoryAPI } from '../services/allAPIs'
import { ClassNames } from '@emotion/react';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";

function History() {
  const[historyData, setHistoryData]=useState([])
 
  const getHistory=async()=>{
    try{
        const response = await getHistoryAPI()
        console.log(response);
        // if (response.status==200){
        //   console.log(response.data);
          setHistoryData(response.data)
        // }
      }
    catch(err){
      console.log("error"+err); 
    }
  }
  useEffect(()=>{ getHistory()},[])
  console.log(historyData);


  const deleteHistory=async(id)=>{
      try{
          const response= await deleteHistoryAPI(id)
          console.log(response);
          getHistory()
          
      }
      catch(err){
        console.log("Error"+err);
        
      }
  }
  
  
  return (
    <>
      <h1>History</h1>
      <Stack direction='col' justifyContent={'space-evenly'} flexWrap={'wrap'} spacing={0}> 
          
            {
              historyData.length>0
                ? historyData.map((item,index)=>(
                       <Card sx={{ width: 400 ,height:500}} key={index}>
                        <Stack direction='col'  justifyContent={'space-evenly'} flexWrap={'wrap'}>
                          <p>Downloded at: {item.formatedTime}</p>
                          <MdDelete onClick={()=>deleteHistory(item.id)}/>
                        </Stack>
                        
                        <CardMedia
                          sx={{ height: 400, paddingTop:20}}
                          image={item.imgData}
                          title="green iguana"
                        />
                        
                        <CardActions>
                          <Button size="small">Share</Button>
                          <Button size="small">Learn More</Button>
                        </CardActions>
                      </Card>
                    ))
                : "No data found"

            }
          
      </Stack>
    
    </>
  )
}

export default History