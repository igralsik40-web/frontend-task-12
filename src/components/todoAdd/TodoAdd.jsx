import React, { Component } from 'react'

class TodoAdd extends Component {
  state={
    inputText:""
  }
  onAddClick=()=>{
    if(this.state.inputText.trim()===""){
      return
    }
    this.props.onAdd(this.state.inputText)
    this.setState({inputText:""})
  }
  render() {
    return (
      <div className='d-flex'>
        <input type="text" className="form-control" value={this.state.inputText} onChange={(e)=>this.setState({inputText:e.target.value})}/>
        <button className='btn btn-info' onClick={this.onAddClick}>Add</button>
      </div>
    )
  }
}

export default TodoAdd
