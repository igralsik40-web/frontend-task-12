import React, { Component } from 'react'

export default class AppHeader extends Component {
  render() {
    return (
      <div className="d-flex justify-content-between">
        <h2>Todo</h2>
        <h3>{this.props.active} more todo, {this.props.done} done</h3>
      </div>
    )
  }
}
