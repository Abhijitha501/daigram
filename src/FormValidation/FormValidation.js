import React, { useState} from 'react'

const FormValidation = () => {
    const mailregex= /^\S+@\S+\.\S+$/;
    const [username,setusername]= useState("")
    const [password,setpassword] = useState("")
    const [email,setemail] = useState("")
    const [userErr,setuserErr] = useState(false)
    const [passErr,setpassErr] = useState(false)
    const [mailErr,setmailErr] = useState(false)
    const handleUser = (e) =>{
        setusername(e.target.value)  
      }
      const handlePass = (e) =>{
        setpassword(e.target.value)  
      }
      const handlemail = (e) =>{
        setemail(e.target.value)
      }
      const handleSubmit =(e) =>{
        e.preventDefault();
        if (username === "" && password ==="" && email ===""){
            alert("Input Fields cannot be empty!!!")
        }
        else if (username.length <6){
        setuserErr(!userErr)
        }
        else if(password.length <6){
            setpassErr(!passErr)
        }
        else if(!mailregex.test(email)){
       setmailErr(!mailErr)
        }
        else{
            alert("Form Submitted Sucessfully");
            setemail("");
            setpassword("");
            setusername("");
        }
      }
  return (
    <div>
        <center>
        <h1>FORMVALIDATION </h1>
        
        <form>
            <label>Username :</label>
            <input onChange={handleUser} value={username}></input>
            {userErr && <p style={{color:"red"}}>Username maximum 6 character !!</p>}
            <br></br>
            <label>Password :</label>
            <input onChange={handlePass} value={password}></input>
            {passErr && <p style={{color:"red"}}> Password contain atleast 8 character!!</p>}
            <br></br>
            <label>Email :</label>
            <input onChange={handlemail} value={email}></input>
            { mailErr && <p style={{color:"red"}}>Invalid Email</p>}
            <br></br>
            <button onClick={handleSubmit}>Submit</button>
        </form>
        </center>
    </div>
  )
}

export default FormValidation