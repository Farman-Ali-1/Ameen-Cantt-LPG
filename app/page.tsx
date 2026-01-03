'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

function Page() {
  const router = useRouter()
  const [userdata, setUserdata] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setUserdata(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleRole = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('data of user:', userdata)

    if (
      userdata.email === 'admin@gmail.com' &&
      userdata.password === 'admin'
    ) {
      localStorage.setItem('role', 'admin')
      router.push('/admin')
    } else if(userdata.email === 'hr@gmail.com' && userdata.password === 'hr') {
      localStorage.setItem('role', 'hr')
      router.push('/hr')
    }
     else {
      setUserdata({})
      alert('Invalid Credentials')
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
      <form
        onSubmit={handleRole}
        className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg flex flex-col gap-5"
      >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          User Form
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={userdata.email || ''}
          onChange={handleChange}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={userdata.password || ''}
          onChange={handleChange}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          className="mt-4 bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Page
