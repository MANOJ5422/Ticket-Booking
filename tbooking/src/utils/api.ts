import axios from 'axios'
import { Show } from '../types'


const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api' })


export async function fetchShows(): Promise<Show[]>{
const r = await client.get('/shows')
return r.data
}
export async function createShow(payload: Partial<Show>): Promise<Show>{
const r = await client.post('/shows', payload)
return r.data
}
export async function fetchShow(id: string): Promise<Show>{
const r = await client.get(`/shows/${id}`)
return r.data
}
export async function bookSeats(showId: string, seatIds: number[]): Promise<Show>{
const r = await client.post(`/shows/${showId}/book`, { seats: seatIds })
return r.data
}