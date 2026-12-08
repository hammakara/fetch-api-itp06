import { useEffect, useState } from "react";

function App() {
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
  console.log(searchTerm)
  return (
    <div className="max-w-6xl mx-auto">
      {/* search box */}
      <div className="w-full my-5">
        <input onChange={(e) => setSearchTerm(e.target.value)} type="text" placeholder="search...." className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 ring-blue-600" />
      </div>
      <div
        role="region"
        aria-label="Scrollable table"
        tabindex="0"
        class="overflow-x-auto rounded border border-gray-300 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
      >
        <table class="min-w-full divide-y-2 divide-gray-200">
          <thead class="ltr:text-left rtl:text-right">
            <tr class="*:font-medium *:text-gray-900">
              <th class="px-3 py-2 whitespace-nowrap">Profile</th>
              <th class="px-3 py-2 whitespace-nowrap">Name</th>
              <th class="px-3 py-2 whitespace-nowrap">Email</th>
              <th class="px-3 py-2 whitespace-nowrap">Phone</th>
              <th class="px-3 py-2 whitespace-nowrap">Address</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 space-y-6">
            {
              filterUsers.length > 0 ? filterUsers.map((u) => (
                <tr key={u.id} class="*:text-gray-900 *:first:font-medium">
                  <td class="px-3 py-2 whitespace-nowrap">
                    <img src={u.photo} alt="" className="w-12 h-12 rounded-full border border-gray-300 shadow-md" />
                  </td>
                  <td class="px-3 py-2 whitespace-nowrap">{u.name}</td>
                  <td class="px-3 py-2 whitespace-nowrap text-blue-500 underline">{u.email}</td>
                  <td class="px-3 py-2 whitespace-nowrap">{u.phone}</td>
                  <td class="px-3 py-2 whitespace-nowrap">{u.address}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="text-red-500 text-center p-4">No Data!</td>
                </tr>
              )
            }
          </tbody>

        </table>
      </div>
    </div>
  )
}
export default App;
