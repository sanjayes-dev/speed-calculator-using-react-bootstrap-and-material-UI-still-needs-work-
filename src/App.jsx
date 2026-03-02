import { useState } from 'react'
import './App.css'
import { Col, Row } from 'react-bootstrap'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';


function App() {
 const[Value1,setValue1]=useState('')
 const[Value2,setValue2]=useState('')
 const[Result,setResult]=useState(0)

//  calculate speed 
const speed =()=>{
  console.log(Value1,Value2);
setResult(Number(Value1)/Number(Value2))


  
}
// calculate distance
const distance =()=>{
  console.log(Value1,Value2);
  setResult(Number(Value1)*Number(Value2))
}
// calculate time
const time =()=>{
  console.log(Value1,Value2);
  setResult(Number(Value1)/Number(Value2))
  
}


  return (
    <>
   
      <h1 className='my-4 text-center'>Speed Calculator</h1>
    
     <div className='text-center' >
       <Box
      component="form"
      sx={{ '& > :not(style)': { mx: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="value 1" variant="outlined" color='secondary' onChange={(e)=>{setValue1(Number(e.target.value))}} />
      <TextField id="outlined-basic" label="value 2" variant="outlined" color='secondary' onChange={(e)=>{setValue2(Number(e.target.value))}} />
     
    </Box>
    </div>
    <div className='text-center my-5'>
      <Stack spacing={2} direction="row" sx={{mx:70}}>
      <Button onClick={speed} variant="contained">Calculate speed</Button>
      <Button onClick={distance} variant="contained">Calculate distance</Button>
      <Button onClick={time} variant="contained">Calculate time</Button>
     </Stack>
    </div>
    <div className='text-center'>
      result:{Result}
    </div>
     
    
    </>
  )
}

export default App
