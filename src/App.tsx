import { useState } from "react"


interface ToDo {
  id: number,
  title:string,
  content?:string,
  isComleted:boolean
}
const App = () => {

  const [toDos,setToDos] = useState<ToDo[]>([])
  const [inputValue, setInputValue]= useState('')
 const addToDo = ()=>{
        const newToDo :ToDo ={
          id: Date.now(),
          title: inputValue,
          isComleted: false
        }
        setToDos(oldState=>{
          const newState = [...oldState, newToDo]
          console.log("inside set state",newState)
          return newState
        })
        setInputValue('')
        console.log("outside set state state hasent yet commited",toDos)
 }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const deleteToDo = (id: number)=>{
      const newState = toDos.filter((todo: ToDo) => todo.id !== id)
      setToDos(newState)
  }

  const completeToDo = (id: number)=>{
    const newState = toDos.map((todo: ToDo) =>{
      return todo.id === id ? {...todo, isComleted: !todo.isComleted} : todo
    })
    setToDos(newState)
  }
  return (
    <div>
      <h1>To Do List</h1>
      <div>
        <input type="text" onChange={onInputChange} value={inputValue} />

        <button onClick={addToDo}>Add</button>
       
      </div>
      <div>
        {
          toDos.map((todo) => {
            return (
              <div key={todo.id} style={{
                backgroundColor: todo.isComleted?"gray":"green",
                margin:"4px",
                display:"flex",
                justifyContent:"space-between"
              }}>
                <h2>{todo.title}</h2>
                <button onClick={()=>deleteToDo(todo.id)}>Delete</button>
                <button onClick={()=>completeToDo(todo.id)}>{todo.isComleted?"Incomplete":"Complete"}</button>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default App