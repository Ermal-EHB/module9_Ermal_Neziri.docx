const questions = [
  { q: 'Welke JavaScript-waarde geeft een ontbrekend objectveld aan?', options: ['undefined', 'false', '0'], answer: 0 },
  { q: 'Welke methode maakt een nieuwe array met alleen passende items?', options: ['map', 'filter', 'push'], answer: 1 },
  { q: 'Welke HTTP-status betekent dat een verzoek is gelukt?', options: ['200', '404', '500'], answer: 0 },
  { q: 'Welke operator geeft een fallback bij null of undefined?', options: ['??', '===', '=>'], answer: 0 },
  { q: 'Welke Node.js-module maakt een HTTP-server?', options: ['node:fs', 'node:http', 'node:path'], answer: 1 },
];

const form = document.querySelector('#quiz');
for (const [index, item] of questions.entries()) {
  const fieldset = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = `${index + 1}. ${item.q}`;
  fieldset.append(legend);
  item.options.forEach((option, optionIndex) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `vraag-${index}`;
    input.value = String(optionIndex);
    label.append(input, document.createTextNode(` ${option}`));
    fieldset.append(label);
  });
  form.append(fieldset);
}

document.querySelector('#controleer').addEventListener('click', () => {
  let score = 0;
  questions.forEach((question, index) => {
    const selected = form.querySelector(`input[name="vraag-${index}"]:checked`);
    if (selected && Number(selected.value) === question.answer) score += 1;
  });
  document.querySelector('#resultaat').textContent = `Je had ${score} van ${questions.length} vragen goed.`;
});

