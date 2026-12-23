import axios from "axios"
import {useEffect, useState} from "react"
function App() {
  const [todo, setTodos] = useState("")
  useEffect(() => {
    const todos = async () => {
      try {
        // const result = await axios.get("https://todos-be-fhazfmeqa6b2hpgc.westus3-01.azurewebsites.net/")
        const result = await axios.get("http://localhost:8080/")

        setTodos(result.data)
      } catch (err) {
        console.log(err)
      }
    }

    todos()
  }, [])
  return (
    <>
      <h1>Hello Azure Deployment 02. From backend {todo}</h1>
    </>
  )
}

export default App
