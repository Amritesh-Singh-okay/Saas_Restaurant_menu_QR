import { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("");
  const navigate = useNavigate()

  const handleEmail = (e) => {
    setEmail(e.target.value)

  }
  const handlePassword = (e) => {
    setPassword(e.target.value)

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("")
    if(!password || !email){
      setError("email or password cant be empty")
      return
    }
    let res
    try {
      res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
    } catch (error) {
      setError("Something went wrong :")
      return
    }
    console.log("res => ", res);
    const data = await res.json()
    if (!res.ok) {
      // console.log("this works");
      setError(data.message || "Something went wrong")
    } else {
      localStorage.setItem("token", data.token)
      setEmail("")
      setPassword("")
      navigate('/dashboard');
    }

  }


  return (
    <form onSubmit={handleSubmit} >
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <label htmlFor="email">email</label>
      <input
        type="email"
        id='email'
        value={email}
        onChange={handleEmail}
        required
      />

      <label htmlFor="password">password</label>
      <input
        type="password"
        id='password'
        value={password}
        onChange={handlePassword}
        required
      />

      <button type="submit" >login</button>
    </form>
  )
}

export default Login
