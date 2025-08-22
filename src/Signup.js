import React,{useState} from 'react'
import './Signup.css'


function Signup() {
  const [formData, setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    password:''  

  })
  const handleInputChange=(event)=>{
    const{name,value}=event.target;
    setFormData((prevData)=>({...prevData,[name]:value})
    )

  }
const handleSubmit=(event)=>{
  event.preventDefault();
  console.log(formData,'The input Data')
}
  return (
    <div className='sign-up-card'>
        <h1>Registration</h1>
        <form onSubmit={handleSubmit}>
            <label>First Name</label>
            <input placeholder='First Name' type='text' name='firstName' value={formData.firstName}onChange={(event)=>handleInputChange(event)}/>

            <label>Last Name</label>
            <input placeholder='Last Name' type='text' name='lastName'value={formData.lastName}onChange={(event)=>handleInputChange(event)}/>

            <label>Email</label>
            <input placeholder='Email' type='email' name='email'value={formData.email}onChange={(event)=>handleInputChange(event)}/>

            <label>Password</label>
            <input placeholder='Password' type='password'   name='password'value={formData.password}onChange={(event)=>handleInputChange(event)}/>
            <button type='submit'>Sign Up</button>
            
        </form>
    </div>
  )
}

export default Signup