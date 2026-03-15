import { getCourses, createCourse } from '../../scripts/api/coursesApi.js';
import { getBookings } from '../../scripts/api/bookingsApi.js';
import { getCustomers } from '../../scripts/api/customersApi.js';

const courseForm = document.querySelector('#course-form');
const courseMessage = document.querySelector('#course-message');
const bookingsContainer = document.querySelector('#bookings-container');

async function loadBookingsOverview() {
  try {
    const courses = await getCourses();
    const bookings = await getBookings();
    const customers = await getCustomers();

    renderBookingsOverview(courses, bookings, customers);
  } catch (error) {
    bookingsContainer.innerHTML = `<p>${error.message}</p>`;
  }
}

function renderBookingsOverview(courses, bookings, customers) {
  bookingsContainer.innerHTML = '';

  if (courses.length === 0) {
    bookingsContainer.innerHTML = '<p>Inga kurser hittades.</p>';
    return;
  }

  courses.forEach((course) => {
    const courseBookings = bookings.filter(
      (booking) => booking.courseId === course.id,
    );

    const article = document.createElement('article');
    article.classList.add('booking-overview-card');

    let customersHtml = '<p>Inga bokningar ännu.</p>';

    if (courseBookings.length > 0) {
      customersHtml = `
        <ul>
          ${courseBookings
            .map((booking) => {
              const customer = customers.find(
                (customer) => customer.id === booking.customerId,
              );

              if (!customer) {
                return '<li>Kund hittades inte.</li>';
              }

              return `
                <li>
                  <strong>${customer.name}</strong><br>
                  ${customer.email}<br>
                  ${customer.phone}
                </li>
              `;
            })
            .join('')}
        </ul>
      `;
    }

    article.innerHTML = `
      <h4>${course.title}</h4>
      <p><strong>Kursnummer:</strong> ${course.courseNumber}</p>
      ${customersHtml}
    `;

    bookingsContainer.appendChild(article);
  });
}

courseForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const newCourse = {
      title: document.querySelector('#title').value,
      courseNumber: document.querySelector('#courseNumber').value,
      days: Number(document.querySelector('#days').value),
      price: Number(document.querySelector('#price').value),
      image: document.querySelector('#image').value,
      startDate: document.querySelector('#startDate').value,
      classroom: document.querySelector('#classroom').checked,
      distance: document.querySelector('#distance').checked,
      description: document.querySelector('#description').value,
    };

    await createCourse(newCourse);

    courseMessage.textContent = 'Kursen har lagts till!';
    courseForm.reset();

    setTimeout(() => {
      window.location.href = '/index.html';
    }, 1500);

    loadBookingsOverview();
  } catch (error) {
    courseMessage.textContent = error.message;
  }
});

loadBookingsOverview();
