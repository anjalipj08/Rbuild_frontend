import Stack from '@mui/material/Stack'

import React, { useState } from 'react'
import FormStep from './FormStep'
import Preview from './Preview'

function Form() {
  //for state lifting
  const [formData,setFormData]=useState({
    personalDetails:{
      name:'',
      title:'',
      location:''
    },
    contactDetails:{
      email:'',
      phoneNumber:'',
      github:'',
      linkedIn:'',
      portfolio:''
    },
    education:{
      course:'',
      collage:'',
      university:'',
      year:''
    },
    professionalDetails:{
      jobTitle:'',
      company:'',
      location:'',
      duration:''
    },
    skills:[],
    summary:''
  })

  const[isFinished,setIsFinished]=useState(false)

  return (
    <div>
      <Stack
          direction='row'
          spacing={2}
          sx={{
              justifyContent:"space-between",
              alignItems:"center"
          }}
      >
        {isFinished? 
            <Stack direction='row' spacing={2} sx={{justifyContent:'center' , alignItems:'center', padding:'20px'}}>
              <Preview formData={formData}/>
            </Stack>
            
        :
          <Stack direction="row" spacing={2} sx={{justifyContent:'center' , alignItems:'center', padding:'20px'}}>
            <FormStep formData={formData} setFormData={setFormData} isFinished={isFinished} setIsFinished={setIsFinished}/>
            <Preview formData={formData}  />
          </Stack>
            
        }
        
      </Stack>
    </div>
  )
}

export default Form