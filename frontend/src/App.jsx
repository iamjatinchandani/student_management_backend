import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState('')

  const BASE_URL = "https://student-management-backend-wl5k.onrender.com"

  // Get all students
  async function fetchAllStudents() {
    const response = await axios.get(`${BASE_URL}/students`)
    const result = response.data
    setStudents(result)
  }

  useEffect(() => {
    fetchAllStudents()
  }, [])

  // Save input values
  function saveId(event) {
    setId(event.target.value)
  }

  function saveName(event) {
    setName(event.target.value)
  }

  function saveCourse(event) {
    setCourse(event.target.value)
  }

  // Submit or Update student
  async function submitForm(event) {
    event.preventDefault()

    try {
      if (isEdit) {
        const response = await axios.put(
          `${BASE_URL}/students/${editId}`,
          {
            id: Number(id),
            name: name,
            course: course
          }
        )

        window.alert(response.data.detail || "Student updated successfully!")
      } else {
        const response = await axios.post(
          `${BASE_URL}/students`,
          {
            id: Number(id),
            name: name,
            course: course
          }
        )

        window.alert(response.data.detail || "Student added successfully!")
      }

      // Refresh student table
      fetchAllStudents()

      // Clear input fields
      setId('')
      setName('')
      setCourse('')
      setIsEdit(false)
      setEditId('')
    } catch (error) {
      window.alert(
        error.response?.data?.detail || "Something went wrong!"
      )
    }
  }

  // Edit student
  function editData(s) {
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }

  // Delete student
  async function deleteData(id) {
    try {
      const response = await axios.delete(
        `${BASE_URL}/students/${id}`
      )

      window.alert(response.data.detail || "Student deleted successfully!")

      fetchAllStudents()
    } catch (error) {
      window.alert(
        error.response?.data?.detail || "Something went wrong!"
      )
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form className='student-form' onSubmit={submitForm}>
        <input
          type="number"
          placeholder='ID'
          onChange={saveId}
          value={id}
          required
        />

        <input
          type="text"
          placeholder='name'
          onChange={saveName}
          value={name}
          required
        />

        <input
          type="text"
          placeholder='Course'
          onChange={saveCourse}
          value={course}
          required
        />

        <button type="submit">
          {isEdit ? 'Update' : 'Submit'}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            return (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>

                <td>
                  <button
                    type="button"
                    className='edit-btn'
                    onClick={() => editData(s)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    type="button"
                    className='delete-btn'
                    onClick={() => deleteData(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default App
