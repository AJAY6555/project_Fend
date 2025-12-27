import { useEffect, useState } from 'react'
import api from "./api/axios";

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const getData = async () => {
    try {
      const res = await api.get("/users")
      setUsers(res.data)
    } catch (err) {
      console.log(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      {users.map((item) => (
        <div key={item.id}>
          <div>{item.name}</div>
          <div>{item.age}</div>
          <div>{item.gender}</div>
          <div>{item.address}</div>
          
        </div>
      ))}
    </div>
  )
}

export default App
