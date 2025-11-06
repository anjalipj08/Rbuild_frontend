import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { duration } from '@mui/material/styles';
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'


const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills', 'Review'];

function FormStep({formData,setFormData,isFinished,setIsFinished}) {
  console.log(formData);
  const {personalDetails,contactDetails,education,professionalDetails,skills,summary}= formData

  //(case4) to add skill from user side
  const[inputSkill, setinputSkill]=useState('')
  console.log(inputSkill);

  const addSkill=(skill)=>{
    console.log(skill);
    if(skills.includes(skill)){
      alert("Skill alredy existing...")
    }
    else{
      setFormData(data=>({...data,skills:[...data.skills,skill]}))
    }
  }

  const removeSkill=(skill)=>{
    setFormData(data=>({...data,skills:skills.filter(item=>item!=skill)}))
  }

  const suggesions=['React','Angular','NodeJs','Express','MongoDB']

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleAddResume=async ()=>{
    try{
      const response = await addResumeAPI(formData)
      console.log(response)
      if(response.status == 201){
        Swal.fire({
          title: "Resume Sucessfully Sumbitted!",
          icon: "success",
          draggable: true
        });
        setIsFinished(true)
      }
      else{
        console.log("Error")
        Swal.fire({
          title: "Failed to submit!",
          icon: "error",
          draggable: true
        });
      }
    }
    catch(err){
      console.log("Error"+err)
        Swal.fire({
          title: "Failed to submit!",
          icon: "error",
          draggable: true
        });
    }
      
  }

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent =(step)=>{
    switch(step){
        case 0: 
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Personal Details</Typography>
                    <Stack sx={{width:600}}>
                    <TextField id="standard-basic" label="Full Name" variant="standard"  value={personalDetails.name}
                        onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,name:e.target.value}})}/>
                    <TextField id="standard-basic" label="Job Title" variant="standard" value={personalDetails.title}
                        onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,title:e.target.value}})}/>
                    <TextField id="standard-basic" label="Location" variant="standard"  value={personalDetails.location}
                        onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,location:e.target.value}})}/>
                    </Stack>
                </Box>
                )
        case 1:
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Contact Details</Typography>
                    <Stack sx={{width:600}}> 
                    <TextField id="standard-basic" label="Email" variant="standard" value={contactDetails.email}
                        onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,email:e.target.value}})}/>
                    <TextField id="standard-basic" label="Phone Number" variant="standard"  value={contactDetails.phoneNumber}
                        onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,phoneNumber:e.target.value}})}/>
                    <TextField id="standard-basic" label="GitHub Profile Link" variant="standard"  value={contactDetails.github}
                        onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,github:e.target.value}})} />
                    <TextField id="standard-basic" label="LinkedIn Profile Link" variant="standard" value={contactDetails.linkedIn}
                        onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,linkedIn:e.target.value}})} />
                    <TextField id="standard-basic" label="Portfolio Link" variant="standard"  value={contactDetails.portfolio}
                        onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,portfolio:e.target.value}})} />
                    </Stack>
                </Box>
            )
        case 2: 
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Education Details</Typography>
                    <Stack sx={{width:600}}>
                    <TextField id="standard-basic" label="Course Name" variant="standard"   value={education.course}
                      onChange={(e)=>setFormData({...formData,education:{...formData.education,course:e.target.value}})}/>
                    <TextField id="standard-basic" label="Collage Name" variant="standard"  value={education.collage}
                      onChange={(e)=>setFormData({...formData,education:{...formData.education,collage:e.target.value}})}/>
                    <TextField id="standard-basic" label="University" variant="standard"   value={education.university}
                      onChange={(e)=>setFormData({...formData,education:{...formData.education,university:e.target.value}})}/>
                    <TextField id="standard-basic" label="Year Of Passout" variant="standard"  value={education.year}
                        onChange={(e)=>setFormData({...formData,education:{...formData.education,year:e.target.value}})} />
                    </Stack>
                </Box>
                )
        case 3: 
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Porfessional Details</Typography>
                    <Stack sx={{width:600}}>
                    <TextField id="standard-basic" label="Job or Internship" variant="standard" value={professionalDetails.jobTitle}
                        onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,jobTitle:e.target.value}})} />
                    <TextField id="standard-basic" label="Company Name" variant="standard" value={professionalDetails.company}
                        onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,company:e.target.value}})} />
                    <TextField id="standard-basic" label="Location" variant="standard"  value={professionalDetails.location}
                        onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,location:e.target.value}})} />
                    <TextField id="standard-basic" label="Duration" variant="standard"  value={professionalDetails.duration}
                        onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,duration:e.target.value}})} />
                    </Stack>
                </Box>
                )
        case 4: 
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Skills</Typography>

                    <TextField id="standard-basic" label="Add Skills" variant="standard"  onChange={(e)=>setinputSkill(e.target.value)}  sx={{width:300}}/>
                    <Button onClick={()=>addSkill(inputSkill)} sx={{width:10}}>ADD</Button> <br/><br/>

                    <Typography sx={{fontSize:20}}>Sugessions:</Typography>
                      <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
                        {
                          suggesions.map(item=>(
                            <Button variant='outlined' sx={{width:100}}  onClick={()=>addSkill(item)} >{item}</Button>
                          ))
                        }
                      </Stack>   <br/><br/>
                    
                    <Typography sx={{fontSize:20}}>Added Skills:</Typography>
                      <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
                        {
                          skills.map(item=>(
                              <Button variant="contained">{item}  <span onClick={()=>removeSkill(item)} className='text-danger 2 fw-bolder ms-2'> X</span></Button>
                          ) )
                        }
                      </Stack>
                </Box>
                )
        case 5: 
            return(
                <Box>
                    <Typography sx={{fontSize:30}}>Porfessional Summary</Typography>
                    <TextField
                        id="standard-multiline-static"
                        label="Summary of yourself"
                        multiline
                        rows={4}
                        defaultValue=""
                        variant="standard"
                        value={summary}
                        onChange={(e)=>setFormData({...formData,summary:e.target.value})}
                        />
                </Box>
                )
        default:
            return('null')
    }
  }
  return (
    <Box sx={{ width: '600px',marginLeft:'40px' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {
                renderStepContent(activeStep)
            }
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <>
              {activeStep === steps.length - 1 ? 
                  (
                    <Button onClick={handleAddResume}>Finish</Button>
                  ): 
                  (
                    <Button onClick={handleNext}>Next</Button>
                  )}
            </>
          </Box>
        </React.Fragment>
      )}
    </Box>
  )
}

export default FormStep