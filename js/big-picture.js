// import { mockedPhotos } from './main.js';
// const bigPictureNode = document.querySelector('.big-picture');
// const bigPictureImgNode = bigPictureNode.querySelector('.big-picture__img').querySelector('img');
// const likesCountNode = bigPictureNode.querySelector('.likes-count');
// const socialCommentsNode = bigPictureNode.querySelector('.social__comments');
// const socialCaptionNode = bigPictureNode.querySelector('.social__caption');
// const bigPictureCancelNode = bigPictureNode.querySelector('.big-picture__cancel');
// big-picture.js

/* --------------------- */

/* const bigPicture = document.querySelector('.big-picture');
const body = document.body;
const bigPictureCancel = bigPicture.querySelector('#picture-cancel');

// функция для создания комментария
const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = `Аватар ${comment.name}`;
  avatar.width = 35;
  avatar.height = 35;


  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.appendChild(avatar);
  commentElement.appendChild(text);

  return commentElement;
};

// функция для отображения полноразмерного изображения
const showBigPicture = (photo) => {
  // заполняем данные изображения
  const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;

  // заполняем лайки
  const likesCount = bigPicture.querySelector('.likes-count');
  likesCount.textContent = photo.likes;

  // заполняем счетчики комментариев
  const commentShownCount = bigPicture.querySelector('.social__comment-shown-count');
  const commentTotalCount = bigPicture.querySelector('.social__comment-total-count');
  commentShownCount.textContent = photo.comments.length;
  commentTotalCount.textContent = photo.comments.length;

  // заполняем описание
  const caption = bigPicture.querySelector('.social__caption');
  caption.textContent = photo.description;

  // очищаем и заполняем список комментариев
  const commentsList = bigPicture.querySelector('.social__comments');
  commentsList.innerHTML = '';

  photo.comments.forEach((comment) => {
    const commentElement = createComment(comment);
    commentsList.appendChild(commentElement);
  });

  // прячем блоки счетчика комментариев и загрузки новых комментариев
  const commentCount = bigPicture.querySelector('.social__comment-count');
  const commentsLoader = bigPicture.querySelector('.comments-loader');
  commentCount.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  // показываем полноразмерное изображение
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
};

// функция для закрытия полноразмерного изображения
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
};

// обработчик на кнопку закрытие
bigPictureCancel.addEventListener('click', () => {
  closeBigPicture();
});

// обработчик на esc
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
});

bigPicture.addEventListener('click', (evt) => {
  if (evt.target === bigPicture) {
    closeBigPicture();
  }
});

export { showBigPicture };
 */

const bigPicture = document.querySelector('.big-picture');
const body = document.body;
const bigPictureCancel = bigPicture.querySelector('#picture-cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPicture.querySelector('.social__comment-total-count');

// Константы
const COMMENTS_PER_PORTION = 5;
let currentComments = [];
let commentsShown = 0;

// Функция для создания одного комментария
const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name; // Имя автора в alt
  avatar.width = 35;
  avatar.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.appendChild(avatar);
  commentElement.appendChild(text);

  return commentElement;
};

// Функция для отображения порции комментариев
const renderCommentsPortion = () => {
  const commentsToShow = currentComments.slice(commentsShown, commentsShown + COMMENTS_PER_PORTION);

  commentsToShow.forEach((comment) => {
    const commentElement = createComment(comment);
    commentsList.appendChild(commentElement);
  });

  commentsShown += commentsToShow.length;
  commentShownCount.textContent = commentsShown;

  // Скрываем кнопку, если все комментарии показаны
  if (commentsShown >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

// Функция для сброса состояния комментариев
const resetComments = () => {
  commentsList.innerHTML = '';
  commentsShown = 0;
  currentComments = [];
  commentsLoader.classList.remove('hidden');
};

// Функция для отображения полноразмерного изображения
const showBigPicture = (photo) => {
  // Сбрасываем состояние комментариев
  resetComments();

  // Заполняем данные изображения
  const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;

  // Заполняем лайки
  const likesCount = bigPicture.querySelector('.likes-count');
  likesCount.textContent = photo.likes;

  // Заполняем общее количество комментариев
  commentTotalCount.textContent = photo.comments.length;

  // Заполняем описание
  const caption = bigPicture.querySelector('.social__caption');
  caption.textContent = photo.description;

  // Сохраняем комментарии и отображаем первую порцию
  currentComments = photo.comments;
  renderCommentsPortion();

  // Показываем блок счетчика комментариев
  commentCount.classList.remove('hidden');

  // Показываем полноразмерное изображение
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
};

// Функция для закрытия полноразмерного изображения
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  resetComments();
};

// Обработчик клика по кнопке загрузки комментариев
commentsLoader.addEventListener('click', () => {
  renderCommentsPortion();
});

// Обработчик клика по кнопке закрытия
bigPictureCancel.addEventListener('click', () => {
  closeBigPicture();
});

// Обработчик нажатия клавиши Esc
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
});

// Обработчик клика по оверлею
bigPicture.addEventListener('click', (evt) => {
  if (evt.target === bigPicture) {
    closeBigPicture();
  }
});

export { showBigPicture };
