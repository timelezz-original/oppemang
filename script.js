const card = document.getElementById('card');
const front = document.getElementById('front');
const back = document.getElementById('back');
const incorrectBtn = document.getElementById('incorrectBtn');
const correctBtn = document.getElementById('correctBtn');
const helpBtn = document.getElementById('helpBtn')
const helpPanel = document.getElementById('helpPanel');
const panelClose = document.getElementById('panelClose');

helpBtn.addEventListener('click', () => {
  helpPanel.classList.add('open');
});

panelClose.addEventListener('click', () => {
  helpPanel.classList.remove('open');
});

const flashcards = [
  { question: 'Mis on vee keemiline valem?', answer: 'Divesinikoksiid (H2O)' },
  { question: 'Mis on aatomi väikseim osake, millel on positiivne laeng?', answer: 'Prooton' },
  { question: 'Milline on perioodilisustabeli esimene element?', answer: 'Vesinik (H)' },
  { question: 'Mis on pH-skaala tähendus?', answer: 'pH-skaala näitab aine aluselisust või happelisust. 1-6 on aluselised ained, 7 on puhas destilleeritud vesi, 8-14 on happelised ained' },
  { question: 'Milline on NaCl keemiline nimetus?', answer: 'Naatriumkloriid (keedusool)' },
  { question: 'Mis on isotoop?', answer: 'Sama elemendi aatom, millel on sama arv prootoneid, aga erinev arv neutroneid' },
  { question: 'Millised keemilised sidemed esinevad vee molekulis?', answer: 'Kovalentsed sidemed' },
  { question: 'Kuidas erineb iooniline side kovalentsest sidemest', answer: 'Iooniline side tekib, kui üks aatom annab elektrone ära ja teine võtab vastu. Kovalentne side tekib, kui aatomid jagavad elektrone' },
  { question: 'Mis on segu?', answer: 'Segu on aine, mis koosneb kahest või enamast ainest, mis on füüsiliselt segunenud, kuid ei ole keemiliselt seotud' },
  { question: 'Mis on molekul?', answer: 'Molekul on väikseim osake ainest, mis koosneb kahest või enamast omavahel keemiliselt seotud aatomist' },
];

flashcards.sort(() => Math.random() - 0.5);
let reviewQueue = [...flashcards];
let currentCardIndex = 0;

function loadCard(index) {
  const cardData = reviewQueue[index];
  front.textContent = cardData.question;
  back.textContent = cardData.answer;
  front.style.visibility = 'visible';
  back.style.visibility = 'visible';
  card.classList.remove('flipped');
}

card.addEventListener('click', () => {
  card.classList.toggle('flipped');
});

correctBtn.addEventListener('click', () => {
  front.style.visibility = 'hidden';
  back.style.visibility = 'hidden';
  card.classList.remove('flipped');
  reviewQueue.splice(currentCardIndex, 1);
  setTimeout(() => {
    if (reviewQueue.length === 0) {
        front.textContent = 'Nii lihtne see oligi!';
        back.textContent = 'Homme, siis keemia kontrolltöö...';
        correctBtn.disabled = true;
        incorrectBtn.disabled = true;
    } else {
        currentCardIndex %= reviewQueue.length;
        const cardData = reviewQueue[currentCardIndex];
        front.textContent = cardData.question;
        back.textContent = cardData.answer;
    }
    front.style.visibility = 'visible';
    back.style.visibility = 'visible';
  }, 400);
});

incorrectBtn.addEventListener('click', () => {
  card.classList.add('shake');
  card.addEventListener('animationend', () => {
    card.classList.remove('shake');
  }, { once: true });
  // Move card to end of queue
  const icCard = reviewQueue[currentCardIndex];
  reviewQueue.push(icCard);
  reviewQueue.splice(currentCardIndex, 1);

  // Move to next
  currentCardIndex %= reviewQueue.length;
  front.style.visibility = 'hidden';
  back.style.visibility = 'hidden';
  setTimeout(() => {
    loadCard(currentCardIndex);
  }, 400);
});

// Initial load
loadCard(currentCardIndex);