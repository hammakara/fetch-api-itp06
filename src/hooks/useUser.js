import { useEffect, useState } from "react";

export function useUser() {
  const API_URL = "https://fake-json-api.mock.beeceptor.com/users";
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await fetch(API_URL)
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.log(error)
      setError(error.messsage)
    } finally {
      setLoading(false)
    }
  }
  const filterUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  useEffect(() => {
    fetchUsers()
  }, [])
  return {
    users,
    loading,
    error,
    setSearchTerm,
    filterUsers
  }

}
