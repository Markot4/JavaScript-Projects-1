let inputs = document.querySelectorAll("input");
let errors = {
  ime_prezime: [],
  korisnicko_ime: [],
  email: [],
  lozinka: [],
  ponovi_lozinku: [],
};

inputs.forEach((element) => {
  element.addEventListener("change", (e) => {
    let currentInput = e.target;
    let inputValue = currentInput.value;
    let inputName = currentInput.getAttribute("name");

    if (inputValue.length > 4) {
      errors[inputName] = [];

      switch (inputName) {
        case "ime_prezime":
          let validation = inputValue.trim();
          validation = validation.split(" ");
          if (validation.length < 2) {
            errors[inputName].push("Moras napisati i ime i prezime");
          }
          break;

        case "email":
          if (!validateEmail(inputValue)) {
            errors[inputName].push("Neispravna email adresa");
          }
          break;

        case "ponovi_lozinku":
          let lozinka = document.querySelector('input[name="lozinka"]').value;
          if (inputValue !== lozinka) {
            errors[inputName].push("Lozinke se ne poklapaju");
          }
          break;
      }
    } else {
      errors[inputName] = ["Polje ne moze imati manje od 5 karaktera"];
    }
    /*let lista = document.querySelector('ul');
        console.log(lista);
        */

    /*document.querySelector('ul').innerHTML = '<ul><li>${errors[inputName][0]}</li></ul>';*/
    populateErrors();
  });
});

const populateErrors = () => {
  for (let elem of document.querySelectorAll("ul.validation-errors")) {
    elem.remove();
  }

  for (let key of Object.keys(errors)) {
    let input = document.querySelector(`input[name="${key}"]`);
    if (!input || errors[key].length === 0) continue;

    let parentElement = input.parentElement;
    let errorsElement = document.createElement("ul");
    errorsElement.className = "validation-errors";
    parentElement.appendChild(errorsElement);

    errors[key].forEach((error) => {
      let li = document.createElement("li");
      li.innerText = error;

      errorsElement.appendChild(li);
    });
  }
};

const validateEmail = (email) => {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return true;
  }

  return false;
};
