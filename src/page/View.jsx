import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Table from '../components/Table'
import Float from '../components/Float'
import axios from 'axios'
import { host } from '../components/Api'
export default function View() {

  const [expense,setExpense]=useState([]);

  const fetchData=async()=>{
    try {
      const res=await axios.get(`${host}/view`);
      // 
      if(res.data.success){
        setExpense(res.data.data)
        
      }
    } catch (error) {
      console.log(error)
      toast.error(res.data.message)
    }
  }
  console.log("Thus is inserted Data",expense)
  // useeffect
  useEffect(()=>{
fetchData();
  },[])

  return (
    <div>
        <Typography sx={{textAlign:'center',fontWeight:'bold'}}>
            Student Information
        </Typography>
        <Box>
<Table fetchData={expense}/>
<Float/>
        </Box>
        </div>
  )
}
