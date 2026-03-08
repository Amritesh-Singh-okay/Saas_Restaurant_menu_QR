import { useState } from "react"
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("")
    if (!password || !email || !name) {
      setError("Name, email and password are required")
      return
    }
    let res
    try {
      res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      })
    } catch (error) {
      setError("Something went wrong :")
      return
    }
    const data = await res.json()
    if (!res.ok) {
      setError(data.message || "Something went wrong")
    } else {
      setEmail("")
      setPassword("")
      setName("")
      navigate('/login')
    }

  }
  return (
    <div>

      <form onSubmit={handleSubmit} >
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <label htmlFor="name">name</label>
        <input
          type="text"
          id='name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="email">email</label>
        <input
          type="email"
          id='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">password</label>
        <input
          type="password"
          id='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" >Register</button>
      </form>
    </div>
  )
}

export default Register
