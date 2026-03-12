import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API } from "../config/api"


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
    if (!password || !email) {
      setError("email or password cant be empty")
      return
    }
    let res
    try {
      res = await fetch(`${API}/api/auth/login`, {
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
    <div className="flex justify-center items-center min-h-screen bg-[#40513B] p-4 font-sans">
      <form onSubmit={handleSubmit} className="bg-[#E5D9B6] p-8 rounded-xl w-full max-w-sm flex flex-col gap-5 border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B]">
        <h2 className="text-3xl font-black text-[#2F3D2B] text-center mb-2 tracking-tight">Login</h2>
        {error && <p className="bg-red-500/10 border-2 border-red-500 text-red-600 p-2 rounded-lg text-sm text-center font-bold shadow-[2px_2px_0px_#ef4444]">{error}</p>}
        
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">email</label>
          <input
            type="email"
            id='email'
            value={email}
            onChange={handleEmail}
            required
            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#E5D9B6] font-medium placeholder-[#E5D9B6]/60 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">password</label>
          <input
            type="password"
            id='password'
            value={password}
            onChange={handlePassword}
            required
            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#E5D9B6] font-medium placeholder-[#E5D9B6]/60 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
          />
        </div>

        <button type="submit" className="mt-4 w-full bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg py-3 px-4 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide">
          login
        </button>

        <div className="text-center mt-2">
          <p className="text-[#2F3D2B] font-bold text-sm">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="text-[#E67E22] hover:text-[#2F3D2B] underline decoration-[3px] underline-offset-2 transition-colors font-black uppercase tracking-wide"
            >
              Register here
            </button>
          </p>
        </div>
      </form>
    </div>
  )
}

export default Login
