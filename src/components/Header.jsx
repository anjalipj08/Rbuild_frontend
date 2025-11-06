import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import Tooltip from '@mui/material/Tooltip';

function Header() {
  return (

    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: 'rgba(16, 45, 94)' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            RBuild
          </Typography>
          <Tooltip title="See what our Resume Builder can do: Build your perfect resume with industry-specific suggestions and professionally written content. Build my resume.">
            <Button color="inherit">About Us</Button>
          </Tooltip>
          
        </Toolbar>
      </AppBar>
    </Box>

  )
}

export default Header