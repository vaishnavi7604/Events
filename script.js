// ---------- Mouse Events ----------
const btn = document.getElementById('btn');
const para = document.getElementById('para');
const img = document.getElementById('img');
const heading = document.getElementById('heading');
const mousePos = document.getElementById('mousePos');

// click
btn.addEventListener('click', () => {
  document.body.style.backgroundColor = '#d4b3e8ff';
  btn.textContent = "Clicked!";
});

// dblclick
para.addEventListener('dblclick', () => {
  para.style.color = 'red';
  para.textContent = "You double-clicked the paragraph!";
});

// mouseover / mouseout
img.addEventListener('mouseover', () => {
  img.style.opacity = '0.6';
});
img.addEventListener('mouseout', () => {
  img.style.opacity = '1';
});

// mousemove
document.addEventListener('mousemove', (event) => {
  mousePos.textContent = `Mouse Position: (${event.clientX}, ${event.clientY})`;
});

// mousedown / mouseup
heading.addEventListener('mousedown', () => {
  heading.style.color = 'orange';
  heading.textContent = "Mouse Down on Heading!";
});
heading.addEventListener('mouseup', () => {
  heading.style.color = 'darkblue';
  heading.textContent = "Event Practice Page";
});

// ---------- Keyboard Events ----------
const inputField = document.getElementById('inputField');

inputField.addEventListener('keydown', (e) => {
  heading.textContent = `Key Down: ${e.key}`;
});

inputField.addEventListener('keypress', (e) => {
  if (e.key === 'a' || e.key === 'A') {
    para.textContent = "You pressed 'A'!";
  }
});

inputField.addEventListener('keyup', () => {
  document.body.style.backgroundColor = '#f7f7f7';
});

// ---------- Form Events ----------
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const form = document.getElementById('myForm');

// focus and blur
[nameInput, emailInput].forEach(input => {
  input.addEventListener('focus', () => {
    input.style.borderColor = 'blue';
  });
  input.addEventListener('blur', () => {
    input.style.borderColor = '#ccc';
  });
});

// change
nameInput.addEventListener('change', () => {
  alert(`Name changed to: ${nameInput.value}`);
});

// submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Form submitted successfully!");
});
