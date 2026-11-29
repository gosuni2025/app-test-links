const search = document.querySelector("#app-search");
const apps = Array.from(document.querySelectorAll(".app"));
const noResults = document.querySelector("#no-results");

document.querySelector("#search").hidden = false;
search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("ko");
  let hasResults = false;

  for (const app of apps) {
    const matches = app.dataset.search.toLocaleLowerCase("ko").includes(query);
    app.hidden = !matches;
    hasResults ||= matches;
  }

  noResults.hidden = hasResults;
});
