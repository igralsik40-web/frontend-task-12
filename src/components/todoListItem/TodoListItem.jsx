import React, { Component } from 'react'
import './TodoListItem.css'

export default class TodoListItem extends Component {
    render() {
        let clazz = "";
        const { title, id, delTodo, done, important, impTodo, doneTodo } = this.props
        if (important) {
            clazz += " imp"
        }
        if (done) {
            clazz += " done"
        }
        return (
            <li className={`list-group-item d-flex align-items-center${clazz}`}>
                <span
                    onClick={() => doneTodo(id)}
                    className="flex-grow-1">{title}</span>
                <button
                    className="btn btn-outline-danger"
                    onClick={() => delTodo(id)}>
                    <i className="bi bi-trash3-fill"></i></button>
                <button className="btn btn-outline-warning" onClick={() => impTodo(id)}><i className="bi bi-exclamation-octagon"></i></button>
            </li>
        )
    }
}
  