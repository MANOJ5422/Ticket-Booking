import React from 'react'
import { Show } from '../types'


const ShowCard: React.FC<{show: Show; children?: React.ReactNode}> = ({show, children}) => {
return (
<div className="p-4 bg-white rounded shadow">
<h3 className="font-semibold">{show.name}</h3>
<p className="text-sm text-gray-600">Start: {new Date(show.startTime).toLocaleString()}</p>
{show.totalSeats !== undefined && <p className="text-sm">Seats: {show.totalSeats}</p>}
<div className="mt-3 flex gap-2">{children}</div>
</div>
)
}
export default ShowCard