import React from 'react'
import TodoListItem from '../todoListItem/TodoListItem'

const TodoList = ({ todoData, delTodo, impTodo, doneTodo }) => {
    return (
        <ul className="list-group">

            {todoData.map((el) => {
                return (
                    <TodoListItem key={el.id} title={el.title} id={el.id} delTodo={delTodo} impTodo={impTodo} done={el.done} important={el.important} doneTodo={doneTodo} />
                )
            })}

        </ul>

    )
}

export default TodoList
