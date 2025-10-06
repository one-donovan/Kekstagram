import { showBigPicture } from './big-picture.js';

const template = document.querySelector('#picture').content.querySelector('.picture');

const createThumbnail = (photo) => {

  const thumbnail = template.cloneNode(true);

  if (!photo) {
    return null;
  }

  thumbnail.href = photo.url;
  thumbnail.dataset.id = photo.id;

  const image = thumbnail.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;

  thumbnail.querySelector('.picture__comments').textContent = photo.comments.length;
  thumbnail.querySelector('.picture__likes').textContent = photo.likes;

  thumbnail.addEventListener('click', (evt) => {
    evt.preventDefault();
    showBigPicture(photo);
  });

  return thumbnail;
};


export { createThumbnail };
