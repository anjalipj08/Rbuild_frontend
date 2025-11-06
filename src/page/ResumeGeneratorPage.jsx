import React from 'react'
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import './ResumeGeneratorPage.css'
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';

function ResumeGeneratorPage() {
  return (
    <Box className='d1'>
        <h3 style={{textAlign:'center'}}>Create a Job winning resume in minutes</h3>
        <Box className='d2' >
            <Box>
                {/* <TextSnippetIcon/> */}
                <h4>Add Your Information</h4>
                <p>Add pre written examples to each section</p>
                <h4>Step 1</h4>
            </Box>
            <Box>
                {/* <TextSnippetIcon/> */}
                <h4>Download Your Resume</h4>
                <p>Download and start applying</p>
                <h4>Step 2</h4>
            </Box>
        </Box>
        
        <Link to='/Form'>
          <button>Lets Go</button>
        </Link>
        
    </Box>
  )
}

export default ResumeGeneratorPage