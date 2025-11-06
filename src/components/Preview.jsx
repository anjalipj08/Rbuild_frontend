import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Link } from "react-router-dom";
import html2canvas from 'html2canvas'
import { jsPDF } from "jspdf";
import Swal from "sweetalert2";
import { FaGithub } from "react-icons/fa";
import Edit from './Edit';
import { addHistoryAPI } from '../services/allAPIs';

const Root = styled('div')(({ theme }) => ({
  width: '100%',
  ...theme.typography.body2,
  color: (theme.vars || theme).palette.text.secondary,
  '& > :not(style) ~ :not(style)': {
    marginTop: theme.spacing(2),
  },
}));

function Preview({formData}) {
  console.log(formData)
  const {personalDetails,contactDetails,education,professionalDetails,skills,summary}= formData
  const[buttonStatus,setButtonStatus]=useState(false)

  const handlePdfDownload = async () => {
    console.log("download clicked")
    //to get paper content as pdf
    //html2canvas library to take a "screenshot" of a specific html elemnt and convert to canvas elemnt
    console.log(document.getElementById("result"));
    const canvas=await html2canvas(document.getElementById("result"),{scale:3})
    console.log(canvas); //it returns a promise
    const imgData = canvas.toDataURL('image/png') //convert canvas to imgae using toDataURL
    console.log(imgData);
    //PDF generation using jspdf
    const pdf=new jsPDF('p','mm','a4')
    //define height and widht
    const pdfWidth= pdf.internal.pageSize.getWidth()
    const pdfHeight= (canvas.height*pdfWidth)/canvas.width
    pdf.addImage(imgData,'PNG',0,0,pdfWidth,pdfHeight)  //add imgae to pDF
    pdf.save('resume.pdf') //save the PDF

    //formated date and time
    const timezone = new Date()
    console.log(timezone);
    const formatedTime= `${timezone.toLocaleDateString()}, ${timezone.toLocaleTimeString()}`
    console.log(formatedTime)
    
    try{
      const response = await addHistoryAPI({...formData,formatedTime,imgData})
      console.log(response)
      if(response.status == 201){
        setButtonStatus(true)
        Swal.fire({
          title: "Resume Downloaded and Added to History",
          icon: "success",
          draggable: true
        });
      }
      else{
        console.log("Error")
        Swal.fire({
          title: "Failed to Download!",
          icon: "error",
          draggable: true
        });
      }
    }
    catch(err){
      console.log("Error"+err)
        Swal.fire({
          title: "Failed to Download!",
          icon: "error",
          draggable: true
        });
    }
    
  };

  
  

  return (
    <>
    <Box sx={{display: 'flex', flexWrap: 'wrap', '& > :not(style)': {m: 3, width: 450, height: 'auto', padding:3 },}}>
      
      <Stack direction='row' justifyContent={'space-between'} flexWrap={'wrap'} spacing={2} >
          <Button variant='contained' onClick={handlePdfDownload}>Download</Button>
          {buttonStatus &&
            <Stack direction='row' justifyContent={'space-between'} flexWrap={'wrap'} spacing={2}>
              <Edit/>
              <Link to={'/History'}>
                  <Button variant='contained'> History</Button>
              </Link>
            </Stack>
            
          }
          
      </Stack>

      <Paper elevation={3} id='result' >
        <Typography variant='h4' sx={{textAlign:'center'}} >{formData.personalDetails.name ? formData.personalDetails.name : "Full Name" }</Typography>
        <Typography variant='body1' sx={{textAlign:'center'}}>{formData.personalDetails.title ? formData.personalDetails.title : "Title" }</Typography>
        <Typography variant='body1' sx={{textAlign:'center'}}>{formData.contactDetails.phoneNumber ? formData.contactDetails.phoneNumber : "Phone" } | {formData.contactDetails.email ? formData.contactDetails.email : "Email" } | {formData.personalDetails.location ? formData.personalDetails.location : "Location" }</Typography>
        <Typography variant='body1' sx={{textAlign:'center'}}>{formData.contactDetails.github ? formData.contactDetails.github : "GitHub" } | {formData.contactDetails.linkedIn ? formData.contactDetails.linkedIn : "linkedIn" } | {formData.contactDetails.portfolio ? formData.contactDetails.portfolio : "Portfolio" }</Typography>
       {/* <Link href={contactDetails.github} target="_blank" style={{ color: 'black' }}>
          {contactDetails.github !== "" ? <span><FaGithub /></span> : <FaGithub />}
        </Link> */}
 

         <Root>
            <Divider>Summary</Divider>
              {formData.summary}

            <Divider>Education</Divider>
              <Box sx={{textAlign:'center'}}>
                <h6 >{formData.education.course ? formData.education.course : "BTech"}</h6>
                <p>{formData.education.collage ? formData.education.collage : "Collage" } | {formData.education.university ? formData.education.university : "University" } | {formData.education.year ? formData.education.year : "Year" }</p>
              </Box>
              
              
            

            <Divider>Professional Experience</Divider>
              <Box sx={{textAlign:'center'}}>
                <h6>{formData.professionalDetails.jobTitle ? formData.professionalDetails.jobTitle : "Job/Internship"}</h6>
                <p>{formData.professionalDetails.company ? formData.professionalDetails.company : "Company"} | {formData.professionalDetails.location ? formData.professionalDetails.location : "Location"} | {formData.professionalDetails.duration ? formData.professionalDetails.duration : "Duration"}</p>
              </Box>
              
            

            <Divider>Skills</Divider>
              <Box sx={{textAlign:'center'}}>
                {
                  skills.length>0? skills.map((skills,index)=> (
                    <Button variant="outlined" sx={{margin:'10px'}} key={index}>{skills}</Button>
                  )): "No skills Added"
                }
              
              </Box>
              
            
          </Root>
      </Paper>
    </Box>
  </>
  )
}

export default Preview