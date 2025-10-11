//функция для получения рандомного числа из диапазона чисел
const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

//функция которая возвращает рандомный элемент массива
const getRandomArrayElement = (elements) =>
  elements[getRandomInteger(0, elements.length - 1)];

// функция которая подбирает правильную форму слову в зависимости от числительного с которым это слово связано
const numDecline = (num, nominative, genitiveSingular, genitivePlural) => {
  if (num % 10 === 0 || num % 100 > 4 && num % 100 < 21) {
    return genitivePlural;
  }
  return num % 10 === 1 ? nominative : genitiveSingular;
};

const isEscapeKey = (evt) => evt.key === 'Escape';

export { getRandomInteger, getRandomArrayElement, isEscapeKey, numDecline };


// функция которая принимает объект события и возвращает либо тру либо фолс в зависимости что это за key
// функция которая принимает объект события и возвращает либо тру либо фолс в зависимости что это за key
// const isEscapeKey = (evt) => evt.key === 'Escape';

//и пример
// document.addEventListener('keydown', (evt) => {
//   if (isEscapeKey(evt)) {
//     evt.preventDefault();
//     объектПрименения.classList.add('hidden');
//   }
// });
