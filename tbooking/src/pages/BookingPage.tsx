import React, { useEffect, useState, useRef } from 'react'
el.classList.remove('ring')
} else {
setSelected(prev=> [...prev, seatId])
el.classList.add('ring')
}
}
}


async function confirmBooking(){
if(!show) return
try{
// show PENDING status UI
await bookSeats(show.id, selected)
// refetch local show
const fresh = await api.fetchShow(show.id)
setShow(fresh)
setSelected([])
alert('Booking request submitted')
}catch(err:any){
alert('Booking failed: '+(err?.message||'unknown'))
}
}


if(loading) return <div>Loading...</div>
if(!show) return <div>Show not found</div>


const seats = show.seats || Array.from({length: show.totalSeats||0}, (_,i)=>({id:i+1, status: 'AVAILABLE'}))


return (
<div>
<h2 className="font-bold">{show.name}</h2>
<p>Start: {new Date(show.startTime).toLocaleString()}</p>
<div ref={gridRef} className="grid grid-cols-8 gap-2 mt-4">
{seats.map(s=> (
<div key={s.id}
id={`seat-${s.id}`}
onClick={()=> s.status==='AVAILABLE' && toggleSeat(s.id)}
className={`p-2 text-center rounded border cursor-pointer ${s.status==='BOOKED' ? 'opacity-40 cursor-not-allowed bg-gray-200' : 'bg-white'}`}>
{s.id}
</div>
))}
</div>
<div className="mt-4">
<div>Selected: {selected.join(', ') || '—'}</div>
<button onClick={confirmBooking} disabled={selected.length===0} className="btn mt-2">Confirm Booking</button>
</div>
</div>
)
}