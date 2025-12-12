export type BookingStatus = 'PENDING'|'CONFIRMED'|'FAILED'


export interface Show {
id: string
name: string
startTime: string
totalSeats?: number
seats?: { id:number; status: 'AVAILABLE'|'BOOKED' }[]
}