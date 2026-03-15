import { getCourseById } from '../../scripts/api/coursesApi.js';
import { getQueryParam } from '../../scripts/utils/getQueryParam.js';

const courseDetailsContainer = document.querySelector(
  '#course-details-container',
);

async function loadCourseDetails() {
  try {
    const courseId = getQueryParam('id');

    if (!courseId) {
      courseDetailsContainer.innerHTML = '<p>Ingen kurs är vald.</p>';
      return;
    }

    const course = await getCourseById(courseId);
    renderCourseDetails(course);
  } catch (error) {
    courseDetailsContainer.innerHTML = `<p>${error.message}</p>`;
  }
}

function renderCourseDetails(course) {
  courseDetailsContainer.innerHTML = `
    <article class="course-details-card">
      <img class="course-details-card__image" src="${course.image}" alt="${course.title}">
      
      <div class="course-details-card__content">
        <h2>${course.title}</h2>
        <p><strong>Kursnummer:</strong> ${course.courseNumber}</p>
        <p><strong>Antal dagar:</strong> ${course.days}</p>
        <p><strong>Startdatum:</strong> ${course.startDate}</p>
        <p><strong>Pris:</strong> ${course.price} kr</p>
        <p><strong>Klassrum:</strong> ${course.classroom ? 'Ja' : 'Nej'}</p>
        <p><strong>Distans:</strong> ${course.distance ? 'Ja' : 'Nej'}</p>
        <p><strong>Beskrivning:</strong> ${course.description || 'Ingen beskrivning tillgänglig.'}</p>

        <a class="course-details-card__button" href="../booking/booking.html?id=${course.id}">
          Boka kurs
        </a>
      </div>
    </article>
  `;
}

loadCourseDetails();
