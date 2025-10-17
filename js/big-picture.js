const bigPicture = document.querySelector('.big-picture');
const body = document.body;
const bigPictureCancel = bigPicture.querySelector('#picture-cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPicture.querySelector('.social__comment-total-count');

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
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.appendChild(avatar);
  commentElement.appendChild(text);

  return commentElement;
};

// функция для отображения порции комментариев
const renderCommentsPortion = () => {
  const commentsToShow = currentComments.slice(commentsShown, commentsShown + COMMENTS_PER_PORTION);

  commentsToShow.forEach((comment) => {
    const commentElement = createComment(comment);
    commentsList.appendChild(commentElement);
  });

  commentsShown += commentsToShow.length;
  commentShownCount.textContent = commentsShown;

  // скрываем кнопку, если все комментарии показаны
  if (commentsShown >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

// функция для сброса состояния комментариев
const resetComments = () => {
  commentsList.innerHTML = '';
  commentsShown = 0;
  currentComments = [];
  commentsLoader.classList.remove('hidden');
};

// функция для отображения полноразмерного изображения
const showBigPicture = (photo) => {
  // сбрасываем состояние комментариев
  resetComments();

  // заполняем данные изображения
  const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;

  // заполняем лайки
  const likesCount = bigPicture.querySelector('.likes-count');
  likesCount.textContent = photo.likes;

  // заполняем общее количество комментариев
  commentTotalCount.textContent = photo.comments.length;

  // заполняем описание
  const caption = bigPicture.querySelector('.social__caption');
  caption.textContent = photo.description;

  // сохраняем комментарии и отображаем первую порцию
  currentComments = photo.comments;
  renderCommentsPortion();

  // показываем блок счетчика комментариев
  commentCount.classList.remove('hidden');

  // показываем полноразмерное изображение
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
};

// функция для закрытия полноразмерного изображения
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  resetComments();
};

// обработчик клика по кнопке загрузки комментариев
commentsLoader.addEventListener('click', () => {
  renderCommentsPortion();
});

// обработчик клика по кнопке закрытия
bigPictureCancel.addEventListener('click', () => {
  closeBigPicture();
});

// обработчик нажатия клавиши Esc
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
});

// обработчик клика по оверлею
bigPicture.addEventListener('click', (evt) => {
  if (evt.target === bigPicture) {
    closeBigPicture();
  }
});

export { showBigPicture };
