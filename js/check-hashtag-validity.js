import { numDecline } from './util.js';

const MAX_HASHTAG = 5;
const MAX_SYMBOLS = 20;

let errorMessage = '';

const error = () => errorMessage;

//функция валидирующая хештеги в строке
const isHashtagsValid = (value) => {
  errorMessage = '';

  const inputText = value.toLowerCase().trim();

  if (inputText.length === 0) {
    return true;
  }

  const inputArray = inputText.split(/\s+/);

  const rules = [
    // проверяем базовые требования к формату
    {
      check: inputArray.some((item) => item[0] !== '#'),
      error: 'Хештег должен начинаться с символа \'#\'',
    },
    {
      check: inputArray.some((item) => item.length === 1),
      error: 'Хештег не может состоять только из одной решетки',
    },
    {
      check: inputArray.some((item) => item.slice(1).includes('#')),
      error: 'Хештеги разделяются пробелами',
    },
    // проверяем содержание
    {
      check: inputArray.some((item) => item.length > MAX_SYMBOLS),
      error: `Максимальная длина одного хэштега ${MAX_SYMBOLS} символов, включая решётку`,
    },
    {
      check: inputArray.some((item) => !/^#[a-zа-яё0-9]{1,19}$/i.test(item)),
      error: 'Хэштег содержит недопустимые символы',
    },
    // проверяем количество и дубликаты
    {
      check: inputArray.length > MAX_HASHTAG,
      error: `Нельзя указать больше ${MAX_HASHTAG} ${numDecline(
        MAX_HASHTAG, 'хештега', 'хэштегов', 'хэштегов'
      )}`,
    },
    {
      check: inputArray.some((item, num, array) => array.indexOf(item) !== num),
      error: 'Хештеги не должны повторяться',
    }
  ];

  return rules.every((rule) => {
    const isInvalid = rule.check;
    if (isInvalid) {
      errorMessage = rule.error;
    }
    return !isInvalid;
  });
};

export { error, isHashtagsValid };
