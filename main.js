let c = 0;
// mostramos en la grilla el contenido de este array
let guesses = []; // aca van las palabras que tira el usuario
  
const words = [
  'arbol', 'burro', 'brisa', 'corto', 'joaco', 'dedos', 'zorro'
];
let grid = document.querySelector('.grid');
for (let i = 0; i < 6; i++) {
  let row = document.createElement('div');
  row.classList.add('row');
  row.dataset.i = i;
  for (let j = 0; j < 5; j++) {
    let square = document.createElement('div');
    square.classList.add('square');
    row.append(square);
  }
  grid.append(row);
}

let correctWord = words[Math.floor(Math.random() * words.length)]

function handleSubmit(e) {
  e.preventDefault();
  let guess = e.target.guess.value;
  if (guess.length < 5 || !words.includes(guess)) { 
    e.target.reset(); 
    return;
  }
  guesses.push(guess);
  updateGrid();
  c++;
  if (c == 6) gameOver();
  e.target.reset();
}

function updateGrid() {
  let row = document.querySelector(`.row[data-i="${c}"]`);
  console.log(row);
  let a = guesses[c].split('');
  for (let i = 0; i < 5; i++)
    row.children[i].textContent = a[i].toUpperCase();
}

