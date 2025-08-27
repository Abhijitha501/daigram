import React, { Component } from 'react'

export class Task1 extends Component {
    state={name:"user"}
    handlechange=()=>{
this.setState({name:"JITHENDIRAA S"})
    }
  render() {
    return (
      <div>
        <center>
        <h1 style={{color:"purple"}}>task 1</h1>
        <h1 style={{color:"darkgoldenrod"}}>Welcome: {this.state.name}</h1>
        <button onClick={this.handlechange} style={{color:"blue"}}>Update</button>
        </center>
      </div>
    )
  }
}

export default Task1