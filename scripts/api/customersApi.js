const BASE_URL = 'http://localhost:3000/customers';

export async function createCustomer(customer) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  });

  if (!response.ok) {
    throw new Error('Kunde inte skapa kund.');
  }

  return await response.json();
}

export async function getCustomers() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Kunde inte hämta kunder.');
  }

  return await response.json();
}
