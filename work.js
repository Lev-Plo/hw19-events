// Завдання 1
const radios = document.querySelectorAll('input[name="color"]');

radios.forEach(radio => {
  radio.addEventListener('change', () => {
    document.body.style.backgroundColor = radio.value;
  });
});

// Завдання 2
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', () => {
  const value = nameInput.value.trim();
  nameOutput.textContent = value === '' ? 'незнайомець' : value;
});

const validationInput = document.querySelector('#validation-input');
const requiredLength = Number(validationInput.dataset.length);

validationInput.addEventListener('blur', () => {
  const valueLength = validationInput.value.length;

  validationInput.classList.remove('valid', 'invalid');

  if (valueLength === requiredLength) {
    validationInput.classList.add('valid');
  } else {
    validationInput.classList.add('invalid');
  }
});

// Завдання 3
const fontSizeControl = document.querySelector('#font-size-control');
const text = document.querySelector('#text');

text.style.fontSize = `${fontSizeControl.value}px`;

fontSizeControl.addEventListener('input', () => {
  text.style.fontSize = `${fontSizeControl.value}px`;
});
