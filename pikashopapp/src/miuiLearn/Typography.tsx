import AddToHomeScreenOutlinedIcon from '@mui/icons-material/AddToHomeScreenOutlined';

import { Button, ButtonGroup, IconButton, Snackbar, Stack, Typography } from "@mui/material"
import { useState } from 'react';

function Miypography() {
    const [open,setOpen]=useState(false);
    const handleClose=(event: Event | React.SyntheticEvent<any, Event>,reason?:string)=>{
if(reason==='clickaway'){
    return
}
setOpen(false)
    }
  return (
    <>
    <Typography variant="h1">h1 heading</Typography>
      <Typography variant="h3" component="h1" gutterBottom>h3 heading</Typography>
       <Typography variant="subtitle1">h4 heading</Typography>
        <Typography variant="body1">Search for the keywords to learn more about each warning.
To ignore, add // eslint-disable-next-line to the line before.

WARNING in [eslint] 
src\App.tsx
  Line 2:8:  'logo' is defined but never used  @typescript-eslint/no-unused-vars

webpack compiled with 1 warning
No issues found.</Typography>
<Stack spacing={2} direction='row'>
    <ButtonGroup variant='text' orientation='vertical' color='success'>
<Button variant="text" href="https://www.google.com">Text</Button>
<Button variant="contained" color="secondary">Contained</Button>
</ButtonGroup>
<Button variant="contained" color="success">success</Button>
<Button variant="contained" color="info">info</Button>
<Button variant="contained" color="error">error</Button>
<Button variant="outlined" color="success" startIcon={<AddToHomeScreenOutlinedIcon/>}>ICOn</Button>
{/* <Button variant="outlined" color="success" endIcon={<AddToHomeScreenOutlinedIcon/>}>ICOn</Button> */}
<IconButton>
    <AddToHomeScreenOutlinedIcon/>
</IconButton>
    </Stack>
    <br/>
    <Button onClick={()=>setOpen(true)}>submit</Button>
    <Snackbar
    anchorOrigin={{vertical:'bottom',horizontal:'center'}}
    open={open}
    message="Form submitted successfully"
    onClose={handleClose}
    autoHideDuration={5000}
    />


    </>
  )
}

export default Miypography