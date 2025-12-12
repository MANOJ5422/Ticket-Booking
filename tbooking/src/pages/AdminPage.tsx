import React, { useState } from 'react'
import { useShows } from '../contexts/ShowsContext'


export default function AdminPage(){
const { shows, createShow } = useShows()
const [name, setName] = useState('')
const [startTime, setStartTime] = useState('')
const [totalSeats, setTotalSeats] = useState<number | undefined>(10)
const [error, setError] = useState<string | null>(null)
const [busy, setBusy] = useState(false)


async function onSubmit(e: React.FormEvent){
e.preventDefault()
setError(null)
if(!name || !startTime) return setError('Name and start time required')
try{
setBusy(true)
await createShow({ name, startTime, totalSeats })
setName(''); setStartTime(''); setTotalSeats(10)
}catch(err:any){ setError(err?.message||'Failed') }
finally{ setBusy(false) }
}


return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<form onSubmit={onSubmit} className="p-4 bg-white rounded shadow">
<h2 className="font-bold mb-3">Create Show/Trip</h2>
{error && <div className="text-red-600">{error}</div>}
<label className="block">Name<input value={name} onChange={e=>setName(e.target.value)} className="input"/></label>
<label className="block">Start Time<input type="datetime-local" value={startTime} onChange={e=>setStartTime(e.target.value)} className="input"/></label>
<label className="block">Total Seats<input type="number" value={totalSeats||0} onChange={e=>setTotalSeats(Number(e.target.value))} className="input"/></label>
<button disabled={busy} className="btn mt-2">Create</button>
</form>


<div>
<h3 className="font-bold mb-2">All Shows</h3>
<div className="space-y-2">
{(shows||[]).map(s=> (
<div key={s.id} className="p-3 bg-white rounded shadow">{s.name} — {new Date(s.startTime).toLocaleString()}</div>
))}
</div>
</div>
</div>
)
}