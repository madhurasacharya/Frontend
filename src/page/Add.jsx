import { Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {host} from "../components/Api"
import { toast } from 'react-toastify'
export default function Form() {
    const navigate=useNavigate()
    const [formdata,setFormdata]=useState({
        title:"",
        amount:"",
        category:""
    })

    const handleSubmit=async()=>{
try {
    const res = await axios.post(`${host}/add`,formdata);
    // 
    if(res.data.success){
        toast.success(res.data.message)
    }
        navigate("/");
} catch (error) {
    console.log(error)
    toast.error(res.data.message)
}
    }
  return (
    <div>
       <Box>
        <Typography align='center'>Insert the Expense</Typography>
        </Box> 
        <Box>
            <Paper>
                <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{mb:2}} onChange={(e)=>setFormdata({...formdata,title:e.target.value})}
                    value={formdata.title}/>

                <TextField type="number" id="outlined-basic" label="Amount" variant="outlined" fullWidth sx={{mb:2}} onChange={(e)=>setFormdata({...formdata,amount:e.target.value})}
                    value={formdata.amount}/>

                <FormControl fullWidth sx={{mb:2}}>
                <InputLabel id="demo-simple-select-label">Category</InputLabel>
<Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    label="Category"
   onChange={(e)=>setFormdata({...formdata,category:e.target.value})}
                    value={formdata.category}
  >
    <MenuItem value='Food'>Food</MenuItem>
    <MenuItem value='Travel'>Travel</MenuItem>
    <MenuItem value='Others'>Others</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={handleSubmit}>Submit</Button>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Returned to Expense</Button>

            </Paper>
        </Box>
    </div>
  )
}
