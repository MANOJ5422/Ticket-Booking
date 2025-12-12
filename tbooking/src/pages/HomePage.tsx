import React from 'react'
import { Link } from 'react-router-dom'
import { useShows } from '../contexts/ShowsContext'
import ShowCard from '../components/ShowCard'


export default function HomePage(){
const { shows, loading } = useShows()
if(loading) return <div>Loading shows...</div>
if(!shows || shows.length===0) return <div>No shows yet.</div>
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{shows.map(s=> (
<ShowCard key={s.id} show={s}>
<Link to={`/booking/${s.id}`} className="btn">Book</Link>
</ShowCard>
))}
</div>
)
}