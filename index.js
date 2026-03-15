import { getCourses } from './scripts/api/coursesApi.js';

const coursesContainer = document.querySelector('#courses-container');

async function loadCourses() {
  try {
    const courses = await getCourses();
    renderCourses(courses);
  } catch (error) {
    coursesContainer.innerHTML = `<p>${error.message}</p>`;
  }
}

function renderCourses(courses) {
  coursesContainer.innerHTML = '';

  courses.forEach((course) => {
    const article = document.createElement('article');

    article.innerHTML = `
      <img src="${course.image}" alt="${course.title}">
      <h2>${course.title}</h2>
      <p>Kursnummer: ${course.courseNumber}</p>
      <p>Antal dagar: ${course.days}</p>
      <p>Startdatum: ${course.startDate}</p>
      <p>Pris: ${course.price} kr</p>
      <p>Klassrum: ${course.classroom ? 'Ja' : 'Nej'}</p>
      <p>Distans: ${course.distance ? 'Ja' : 'Nej'}</p>
      <a href="./pages/course-details/course-details.html?id=${course.id}">Visa kurs</a>
    `;

    coursesContainer.appendChild(article);
  });
}

loadCourses();
