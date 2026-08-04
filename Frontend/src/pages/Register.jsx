import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import { apiFetch } from "../services/api";

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("")
    if (!password || !email || !name) {
      setError("Name, email and password are required")
      return
    }
    setLoading(true)
    try {
      await apiFetch("/api/auth/register", {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      setEmail("")
      setPassword("")
      setName("")
      navigate('/login')
    } catch (err) {
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#40513B] p-4 font-sans">
      <form onSubmit={handleSubmit} className="bg-[#E5D9B6] p-8 rounded-xl w-full max-w-sm flex flex-col gap-5 border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B]">
        <h2 className="text-3xl font-black text-[#2F3D2B] text-center mb-2 tracking-tight">Register</h2>
        {error && <p className="bg-red-500/10 border-2 border-red-500 text-red-600 p-2 rounded-lg text-sm text-center font-bold shadow-[2px_2px_0px_#ef4444]">{error}</p>}
        
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">name</label>
          <input
            type="text"
            id='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#2F3D2B] font-bold placeholder-[#2F3D2B]/50 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">email</label>
          <input
            type="email"
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#2F3D2B] font-bold placeholder-[#2F3D2B]/50 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 pr-12 text-[#2F3D2B] font-bold placeholder-[#2F3D2B]/50 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#2F3D2B] hover:text-[#E67E22] transition-colors"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="mt-4 w-full bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg py-3 px-4 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-[#2F3D2B]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Registering...</span>
            </>
          ) : (
            "Register"
          )}
        </button>

        <div className="text-center mt-2">
          <p className="text-[#2F3D2B] font-bold text-sm">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-[#E67E22] hover:text-[#2F3D2B] underline decoration-[3px] underline-offset-2 transition-colors font-black uppercase tracking-wide"
            >
              Login here
            </button>
          </p>
        </div>
      </form>
    </div>
  )
}

export default Register
