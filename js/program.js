fetch("./data/program.json")
  .then(response => {
    if (!response.ok) { throw new Error("HTTP " + response.status) }
    return response.json()
  })

  .then(data => {
    document.title = data.program.title;
    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-details").textContent = data.program.details;
    document.querySelector("#programUrl").innerHTML =
      `<a href="${data.program.programUrl}" target="_blank" rel="noopener"><br>Ссылка на сайт образовательной программы</a>`;

  document.querySelector("#people-list").innerHTML = data.people
      .map(person => `
        <div class="col">
          <div class="person-card d-flex flex-column m-1 p-1 border bg-body">
            <img src="${person.photo}" class="card-img people" alt="${person.alt}">
            <div class="card-body">
              <p class="card-subtitle text-secondary">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a>
              <ul class="mb-0">
                ${person.links.map(link => `<li><a href="${link.url}" target="_blank" rel="noopener">${link.title}</a></li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `)
      .join("");
  })

  .catch(error => {
    console.error("Не удалось загрузить данные о программе:", error);
    document.querySelector("#program-description").textContent =
      "Не удалось загрузить данные о программе.";
  });
