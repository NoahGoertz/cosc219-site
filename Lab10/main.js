/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";

/* Collect the four state panels, as in Lab 9. */

const panels = {
  loading: document.querySelector("#state-loading"),
  error: document.querySelector("#state-error"),
  empty: document.querySelector("#state-empty"),
  loaded: document.querySelector("#state-loaded")
};

/* show(state) — toggle d-none so exactly one panel is visible. */

function show(state){
  for(const name in panels){
    panels[name].classList.toggle("d-none", name !== state);
  }
}

/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */

function card(trail){
  const col = document.createElement("div");
  col.className = "col";
  col.innerHTML = `
    <div class="card h-100">
      <div class="card-body">
        <h3 class="card-title h5"></h3>
        <p class="card-text"></p>
      </div>
    </div>
  `;

  col.querySelector(".card-title").textContent = trail.name;
  col.querySelector(".card-text").textContent = `${trail.km} km - rating: ${trail.rating} - gain: ${trail.gain}`;

  return col;
}

/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/

function load(url){
  withState(url, {
    onLoading: () => show("loading"),
    onLoaded: (trails) => {panels.loaded.replaceChildren(...trails.map(card)); 
    show("loaded")
    },
    onEmpty: () => show("empty"),
    onError: (err) => {
      panels.error.textContent = err;
      show("error");
    }    
  });

  
}

const loadBtn = document.querySelector("#load");
loadBtn.addEventListener("click", load);
load("data/trails.json");