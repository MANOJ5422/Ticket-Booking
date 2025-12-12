import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import AdminPage from './pages/AdminPage'
import HomePage from './pages/HomePage'
import BookingPage from './pages/BookingPage'
import { useAuth } from './contexts/AuthContext'


export default function App(){
const { user, toggleRole } = useAuth()
return (
<div className="min-h-screen bg-gray-50">
<header className="bg-white shadow p-4 flex justify-between items-center">
<div className="flex items-center gap-4">
<Link to="/" className="font-bold text-lg">Ticket Booking</Link>
<Link to="/admin" className="text-sm text-gray-600">Admin</Link>
</div>
<div className="flex items-center gap-4">
<span className="text-sm text-gray-700">Role: {user.role}</span>
<button onClick={toggleRole} className="btn">Toggle Role</button>
</div>
</header>


<main className="p-6">
<Routes>
<Route path="/" element={<HomePage/>} />
<Route path="/admin" element={<AdminPage/>} />
<Route path="/booking/:id" element={<BookingPage/>} />
</Routes>
</main>
</div>
)
}