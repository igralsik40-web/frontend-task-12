import React, { useState } from 'react'
import AppHeader from './components/appHeader/AppHeader'
import TodoSearch from './components/todoSearch/TodoSearch'
import TodoList from './components/todoList/TodoList'
import TodoAdd from './components/todoAdd/TodoAdd'
//props-propetties
//state-состояние хранит данные

const App = () => {
  const [data, setData]=useState(
    [
    {title:"Learn React", id:1, done:false, important:false},
    {title:"Practice HTML", id:2, done:false, important:false},
    {title:"Practice CSS", id:3, done:false, important:false},
    {title:"Practice JS", id:4, done:false, important:false},
    {title:"Pran ", id:5, done:false, important:false},
  ]
  )
  const [text, setText]=useState("")
  const [btnStatus, setBtnStatus]=useState("All") //active done
  const onSetText=(title)=>{
    setText(title)

  }
  const onAddTodo=(title)=>{
    const newTodo={title, id:Date.now(), done:false, important:false}
    setData([...data, newTodo])
  }
  const onDelTodo=(id)=>{
    console.log(id);
    const newData=data.filter(el=>el.id!==id)
    setData(newData)
  }
  const onImpTodo=(id)=>{
    const index=data.findIndex(el=>el.id===id)
    const before=data.slice(0, index)
    const after=data.slice(index+1)
    const oldTodo=data[index]
    const updTodo={...oldTodo, important:!oldTodo.important}
    setData([...before, updTodo, ...after])
  }
  const onDoneTodo=(id)=>{
    const index=data.findIndex(el=>el.id===id)
    const before=data.slice(0, index)
    const after=data.slice(index+1)
    const oldTodo=data[index]
    const updTodo={...oldTodo, done:!oldTodo.done}
    setData([...before, updTodo, ...after])
  }

  const searchTodo=(todos, textSearch)=>{
    if(textSearch.length===0){
      return todos
    }
    return todos.filter(todo=>{
      return todo.title.toLowerCase().indexOf(textSearch.toLowerCase())>-1
    })
  }

  const onSetBtn=(name)=>{
    setBtnStatus(name)
  }
  const filter=(todos, btnSt)=>{
    switch (btnSt) {
      case "All":
        return todos;
      case "Active":
        return todos.filter(todo=>!todo.done)
        case "Done":
          return todos.filter(todo=>todo.done)
        default:
          return todos

    }
  }
  const done=data.filter(el=>el.done).length
  const active=data.length-done

  const updateData=filter(searchTodo(data, text), btnStatus)
  return (
    <div style={{width:"500px", margin:"0 auto"}}>
      <AppHeader done={done} active={active} onSetBtn={onSetBtn}/>
      <TodoSearch onSetText={onSetText} btnStatus={btnStatus} onSetBtn={onSetBtn}/>
      <TodoList todoData={updateData} delTodo={onDelTodo} impTodo={onImpTodo} doneTodo={onDoneTodo}/>
      <TodoAdd onAdd={onAddTodo}/>
    </div>
  )
}

export default App
