import Button from '@mui/material/Button'
import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight:'90vh',
  overflowY: 'auto', 
};


function Edit() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <div>
      <Button variant='contained' onClick={handleOpen}>Edit</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">Update Resume</Typography> <br/>

          <Typography >Personal Details</Typography>
          <Stack>
            <TextField id="standard-basic" label="Full Name" variant="standard"/>
            <TextField id="standard-basic" label="Job Title" variant="standard" />
            <TextField id="standard-basic" label="Location" variant="standard"/>
          </Stack> <br/>

          <Typography >Contact Details</Typography>
          <Stack > 
            <TextField id="standard-basic" label="Email" variant="standard" />
            <TextField id="standard-basic" label="Phone Number" variant="standard"/>
            <TextField id="standard-basic" label="GitHub Profile Link" variant="standard" />
            <TextField id="standard-basic" label="LinkedIn Profile Link" variant="standard"/>
            <TextField id="standard-basic" label="Portfolio Link" variant="standard"/>
          </Stack><br/>

          <Typography>Education Details</Typography>
          <Stack >
            <TextField id="standard-basic" label="Course Name" variant="standard"/>
            <TextField id="standard-basic" label="Collage Name" variant="standard"/>
            <TextField id="standard-basic" label="University" variant="standard"/>
            <TextField id="standard-basic" label="Year Of Passout" variant="standard" />
          </Stack> <br/>

          <Typography>Porfessional Details</Typography>
          <Stack>
            <TextField id="standard-basic" label="Job or Internship" variant="standard" />
            <TextField id="standard-basic" label="Company Name" variant="standard" />
            <TextField id="standard-basic" label="Location" variant="standard" />
            <TextField id="standard-basic" label="Duration" variant="standard"/>
          </Stack> <br/>

          <Typography>Porfessional Summary</Typography>
          <TextField
              id="standard-multiline-static"
              label="Summary of yourself"
              multiline
              rows={4}
              defaultValue=""
              variant="standard"
              />
        </Box>
      </Modal>
    </div>
  )
}

export default Edit