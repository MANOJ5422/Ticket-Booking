import React, { createContext, useContext, useEffect, useState, useRef } from 'react'
import { Show } from '../types'
import * as api from '../utils/api'


const ShowsContext = createContext<any>(null)


export const ShowsProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
const [shows, setShows] = useState<Show[] | null>(null)
const [loading, setLoading] = useState(false)
const cacheRef = useRef<Record<string, Show[]>>({})


useEffect(()=>{
if(!shows) fetchShows()
}, [])


async function fetchShows(){
setLoading(true)
try{
// caching: simple in-memory
if(cacheRef.current['all']){
setShows(cacheRef.current['all'])
setLoading(false)
return
}
const data = await api.fetchShows()
cacheRef.current['all'] = data
setShows(data)
}catch(err){
console.error(err)
}finally{ setLoading(false) }
}


async function createShow(payload: Partial<Show>){
const created = await api.createShow(payload)
// update cache and state
cacheRef.current['all'] = [created, ...(cacheRef.current['all']||[])]
setShows(prev => prev ? [created, ...prev] : [created])
return created
}


async function bookSeats(showId: string, seatIds: number[]){
const res = await api.bookSeats(showId, seatIds)
// optimistic update: replace the show with fresh one from response
setShows(prev => prev ? prev.map(s => s.id === res.id ? res : s) : prev)
cacheRef.current['all'] = cacheRef.current['all']?.map((s:any)=> s.id===res.id?res:s)
return res
}


return (
<ShowsContext.Provider value={{shows, loading, fetchShows, createShow, bookSeats}}>
{children}
</ShowsContext.Provider>
)
}
export const useShows = ()=> useContext(ShowsContext)