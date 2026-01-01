import React, { useEffect, useState } from 'react'
import { user, userForm } from './types'
import { createUserData, deleteUserData, getUserData, updateUserData } from './api'
import { AppBar, Button, Container, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Snackbar, Table, TableBody, TableCell, TableHead, TableRow, TextField, Toolbar, Typography } from '@mui/material'
import LoupeSharpIcon from '@mui/icons-material/LoupeSharp';
import ModeSharpIcon from '@mui/icons-material/ModeSharp';
import RestoreFromTrashSharpIcon from '@mui/icons-material/RestoreFromTrashSharp';
function Home() {
    const[users,setUsers]=useState<user[]>([])
    const [open,setOpen]=useState(false)
    const [snack,setsnack]=useState(false)
    const [editUser,seteditUSer]=useState<user|null>(null)
    const [form,setform]=useState<userForm>({
        name:'',
        email:''
    })
    useEffect(()=>{
        getUserData().then((dt)=>setUsers(dt.data))
    },[])
    const handleAddd=()=>{
        setform({name:'',email:''});
        setOpen(true);
        seteditUSer(null)
    }
    const handlesave=async()=>{
        if(editUser){
            const dt= await updateUserData(editUser.id,form)
            setUsers(users.map((dtt)=>dtt.id===editUser.id?dt.data:dtt))

        }
        else{
        const res=await createUserData(form)
        setUsers([...users,res.data])
    }
        setsnack(true)
        setOpen(false)
        
    }
    const handleDelete=async (id:number)=>{
        deleteUserData(id);
        
        setUsers(users.filter((dtt)=>dtt.id!==id))
    }
    const handleedit=(formdata:user)=>{
         seteditUSer(formdata)
        setform({...form,name:formdata.name,email:formdata.email})
       
        setOpen(true)
    }
  return (
    <>
    <AppBar position='static'>
        <Toolbar>
            <Typography variant='h5'>MIUI CRUD</Typography>
            <Button color='warning' startIcon={<LoupeSharpIcon/>} onClick={handleAddd}>ADD User</Button>
        </Toolbar>
    </AppBar>
    <Container sx={{mt:4}}>
<Table>
    <TableHead>
        <TableRow>
            <TableCell>NAME</TableCell>
            <TableCell>EMAIL</TableCell>
            <TableCell align='right'>ACTIONS</TableCell>
        </TableRow>
    </TableHead>
    <TableBody>
        {users.map((dt)=>{
            return(
                <TableRow key={dt.id}>
                    <TableCell>{dt.name}</TableCell>
                    <TableCell>{dt.email}</TableCell>
                     <TableCell align='right'>
                        <IconButton onClick={()=>handleedit(dt)}>
<ModeSharpIcon/>
                        </IconButton>
                        <IconButton onClick={()=>handleDelete(dt.id)}>
<RestoreFromTrashSharpIcon/>
                        </IconButton>
                     </TableCell>
                </TableRow>
            )
        })}
    </TableBody>
</Table>
    </Container>
    <Dialog open={open} onClose={()=>setOpen(false)}>
<DialogTitle>
    {editUser?'EDIT USER':'ADD USER'}
</DialogTitle>
<DialogContent>
    <TextField
    fullWidth
    label="name"
    margin='dense'
    value={form.name}
    onChange={(e)=>setform({...form,name:e.target.value})}
    />
    <TextField
    fullWidth
    label="email"
    margin='dense'
    value={form.email}
    onChange={(e)=>setform({...form,email:e.target.value})}
    />
</DialogContent>
<DialogActions>
    <Button onClick={()=>setOpen(false)}>cancel</Button>
     <Button variant='contained' onClick={handlesave}>Save</Button>
</DialogActions>
    </Dialog>
    <Snackbar
    open={snack}
    autoHideDuration={4000}
    message="User added successfully"
    onClose={()=>setsnack(false)}
    anchorOrigin={{vertical:'bottom',horizontal:'center'}}
    />
    </>
  )
}

export default Home