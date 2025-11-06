import React from 'react'

import './LandingPage.css'
// import Link from '@mui/material/Link';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
function LandingPage() {
  return (
    <>
    <Box className='s1'>
        <Box className='s1d1'>
            <h3>Turn your details into a professional resume <br /> with just a few clicks!</h3>
            <Link to='/ResumeGeneratorPage'>
                <Button>Build Resume</Button>
            </Link>
        </Box>
    </Box>


    <Box className='s2'>
        <h2 style={{textAlign:'center'}}>Tools</h2>
        <Box className='s2d1'>
            <Box>
                <h4>Resume</h4>
                <p>create unlimited resumes and easily edit them afterwards.</p>
                <h4>Cover Letters</h4>
                <p>Easily write professional cover letters.</p>
                <h4>Jobs</h4>
                <p>Automaticaly recive new and relvent job postings.</p>
                <h4>Applications</h4>
                <p>Effortlessly manage and track your job applications in an organizaed manner.</p>
            </Box>
            <Box>
                <img src="https://img.freepik.com/premium-vector/resume-work-woman-create-cv-new-job-young-woman-search-job-outline-style-flat_397674-243.jpg" alt="" width={400}/>
            </Box>
        </Box>
    </Box>

    <Box className='s3'></Box>

    <Box className='s4'>
        <h3 style={{textAlign:'center'}}>What our users say</h3>
        <Box className='s2d1'>
            <Box className='reviews'>
                <h5>Elizhabath Jeff</h5>
                <p>"I built my entire resume in under 10 minutes. The templates are clean, modern, and perfect for job applications."</p>
            </Box>
            <Box className='reviews'>
                <h5>Sneha Patel</h5>
                <p>"This Resume Builder made creating my resume so quick and professional! I loved how easy it was to customize everything."</p>
            </Box>
            <Box className='reviews'>
                <h5>Rahul Nair</h5>
                <p>"Super easy to use and beautifully designed! I didn’t expect making a resume online could be this smooth."</p>
            </Box>
        </Box>
    </Box>

    </>
  )
}

export default LandingPage