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
    <div className="flex justify-center items-center min-h-screen bg-[#40513B]">
      <form onSubmit={handleSubmit} className="bg-[#628141] p-8 rounded-lg shadow-lg w-full max-w-sm flex flex-col gap-4 border border-[#E5D9B6]/10">
        <h2 className="text-2xl font-bold text-[#E5D9B6] text-center mb-2">Register</h2>
        {error && <p className="text-red-300 text-sm text-center font-medium">{error}</p>}
        
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-semibold text-[#E5D9B6]">name</label>
          <input
            type="text"
            id='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 rounded-md px-3 py-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-semibold text-[#E5D9B6]">email</label>
          <input
            type="email"
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 rounded-md px-3 py-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-semibold text-[#E5D9B6]">password</label>
          <input
            type="password"
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 rounded-md px-3 py-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
          />
        </div>

        <button type="submit" className="mt-4 w-full bg-[#E67E22] hover:opacity-90 text-[#40513B] font-bold py-2 px-4 rounded-md transition-opacity">
          Register
        </button>
      </form>
    </div>
  )
}

export default Register
