import React, { Component } from 'react'
import Taskchild from './Taskchild'

export class Task extends Component {
    state={data1:"",Ldata2:"",data3:"",data4:"",}
   
    handleupdate1 = (a) =>{
this.setState({data1:a.target.value})
    }
    handleupdate2 = (b) =>{
        this.setState({data2:b.target.value})
    }
    handleupdate3 = (c) =>{
        this.setState({dara3:c.target.value})
    }
    handleupdate4 = (d) =>{
        this.setState({data4:d.target.value})
    }

    render() {
    return (
      <div style={{color:"green",textAlign:'center'}}>
        First Name: <input onChange={this.handleupdate1}></input><br></br>
        Last Name: <input onChange={this.handleupdate2}></input><br></br>
         Rollno: <input onChange={this.handleupdate3}></input><br></br>
         Dept: <input onChange={this.handleupdate4}></input><br></br>
         <Taskchild  Fn={this.state.data1} Ln={this.state.data2} Rn={this.state.dara3} Dt={this.state.data4}/>
         
      </div>
    )
  }
}

export default Task