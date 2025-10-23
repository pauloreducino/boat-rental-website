// Reservations storage utilities using localStorage

export interface Reservation {
  id: string
  userId: string
  boatId: string
  boatName: string
  boatImage: string
  startDate: string
  endDate: string
  totalPrice: number
  status: "pending" | "confirmed" | "cancelled"
  paymentMethod: string
  createdAt: string
}

const RESERVATIONS_KEY = "boat_rental_reservations"

// Get all reservations
function getAllReservations(): Reservation[] {
  if (typeof window === "undefined") return []

  const data = localStorage.getItem(RESERVATIONS_KEY)
  if (!data) return []

  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

// Save all reservations
function saveAllReservations(reservations: Reservation[]): void {
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations))
}

// Get reservations for a specific user
export function getUserReservations(userId: string): Reservation[] {
  const allReservations = getAllReservations()
  return allReservations.filter((r) => r.userId === userId)
}

// Create new reservation
export function createReservation(reservation: Omit<Reservation, "id" | "createdAt">): Reservation {
  const allReservations = getAllReservations()

  const newReservation: Reservation = {
    ...reservation,
    id: `reservation_${Date.now()}`,
    createdAt: new Date().toISOString(),
  }

  allReservations.push(newReservation)
  saveAllReservations(allReservations)

  return newReservation
}

// Cancel reservation
export function cancelReservation(reservationId: string): boolean {
  const allReservations = getAllReservations()
  const index = allReservations.findIndex((r) => r.id === reservationId)

  if (index === -1) return false

  allReservations[index].status = "cancelled"
  saveAllReservations(allReservations)

  return true
}
