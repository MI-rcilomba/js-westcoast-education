import { getCourseById } from '../../scripts/api/coursesApi.js';
import { createCustomer } from '../../scripts/api/customersApi.js';
import { createBooking } from '../../scripts/api/bookingsApi.js';
import { getQueryParam } from '../../scripts/utils/getQueryParam.js';

const selectedCourse = document.querySelector('#selected-course');
const bookingForm = document.querySelector('#booking-form');
const message = document.querySelector('#message');

let currentCourseId = null;

async function loadSelectedCourse() {
  try {
    const courseId = getQueryParam('id');

    if (!courseId) {
      selectedCourse.innerHTML = '<p>Ingen kurs vald.</p>';
      return;
    }

    currentCourseId = Number(courseId);

    const course = await getCourseById(courseId);

    selectedCourse.innerHTML = `
      <div class="selected-course-card">
        <h3>${course.title}</h3>
        <p><strong>Kursnummer:</strong> ${course.courseNumber}</p>
        <p><strong>Startdatum:</strong> ${course.startDate}</p>
        <p><strong>Pris:</strong> ${course.price} kr</p>
      </div>
    `;
  } catch (error) {
    selectedCourse.innerHTML = `<p>${error.message}</p>`;
  }
}

bookingForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const customer = {
      name: document.querySelector('#name').value,
      address: document.querySelector('#address').value,
      email: document.querySelector('#email').value,
      phone: document.querySelector('#phone').value,
    };

    const createdCustomer = await createCustomer(customer);

    const booking = {
      courseId: currentCourseId,
      customerId: createdCustomer.id,
    };

    const createdBooking = await createBooking(booking);

    message.textContent = 'Bokningen har sparats!';
    bookingForm.reset();

    // setTimeout(() => {
    //   window.location.href = '/index.html';
    // }, 10000);
  } catch (error) {
    message.textContent = error.message;
  }
});

loadSelectedCourse();
