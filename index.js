const form = document.querySelector(".form");
const input = document.querySelector(".form__input");
const button = document.querySelector(".form__button");

const content = document.querySelector(".content");
const error = document.querySelector(".content__error");

function search(name) {
  return fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
}

function renderResult(text, url, weight, height) {
  content.classList.remove("no_visible");
  const pokemonName = document.querySelector(".content__title");
  pokemonName.textContent = text;
  const pokemonPicture = document.querySelector(".content__img");
  pokemonPicture.src = url;
  const pokemonWeight = document.querySelector(".weight");
  pokemonWeight.textContent = weight;
  const pokemonHeight = document.querySelector(".height");
  pokemonHeight.textContent = height;
  error.textContent = "";
  error.classList.add("no_visible");
}

function renderError(err) {
  error.textContent = err;
  content.classList.add("no_visible");
  error.classList.remove("no_visible");
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();

  if (!input.value) {
    renderError("Введите имя покемона");
    return;
  }

  search(input.value)
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
      return Promise.reject("Ошибка загрузки покемона");
    })
    .then((res) => {
      console.log(res);
      renderResult(
        res.name,
        res.sprites["front_default"],
        res.weight,
        res.height,
      );
    })
    .catch((err) => renderError(err));
});
