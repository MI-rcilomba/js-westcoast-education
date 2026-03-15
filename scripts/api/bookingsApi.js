const BASE_URL = 'http://localhost:3000/bookings';

export async function createBooking(booking) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(booking),
  });

  if (!response.ok) {
    throw new Error('Kunde inte skapa bokning.');
  }

  return await response.json();
}

export async function getBookings() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Kunde inte hämta bokningar.');
  }

  return await response.json();
}
