import React, { Component } from 'react'

class Lifecycle1 extends Component {
    state={count:0}
    handle=()=>{
        this.setState({count:this.state.count+1})
    }
    componentDidMount(){
        // alert("welcome to skcet")
        console.log("componentdigmount=========")
    }
    componentDidUpdate(){
        console.log("componentdigupdate========")
    }
  render() {
    return (
      <div>
        <center>
            <button onClick={this.handle}>update</button>
            <h1>{this.state.count}</h1>
        </center>
      </div>
    )
  }
}

export default Lifecycle1