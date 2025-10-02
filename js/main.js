import { getArrayMiniatures } from './create-array-miniatures';
// import { renderThumbnails } from './thumbnails.js';


const mockedPhotos = getArrayMiniatures();

const template = document.querySelector('#picture').content.querySelector('.picture');
const container = document.querySelector('.pictures');

const createThumbnail = (photo) => {
  /** @type {HTMLAnchorElement} */
  const thumbnail = template.cloneNode(true);
  thumbnail.href = photo.url;
  thumbnail.dataset.id = photo.id;


  const image = thumbnail.querySelector('.picture__img');

  image.src = photo.url;
  image.alt = photo.description;

  thumbnail.querySelector('.picture__comments').textContent = photo.comments.length;
  thumbnail.querySelector('.picture__likes').textContent = photo.likes;

  return thumbnail;
};

const fragment = document.createDocumentFragment();

mockedPhotos.forEach((photo) => {
  const thumbnail = createThumbnail(photo);

  fragment.appendChild(thumbnail);
});

container.appendChild(fragment);


// функция для отрисовки миниатюр

// export const renderThumbnails = (photos) => container.append(
//   ...photos.map(createThumbnail)
// );

//****************************************** */
// mockedPhotos.forEach((photo) => {
//   const thumbnail = template.cloneNode(true);
//   const image = thumbnail.querySelector('.picture__img');

//   image.src = photo.url;
//   image.alt = photo.description;

//   thumbnail.querySelector('.picture__comments').textContent = photo.comments.length;
//   thumbnail.querySelector('.picture__likes').textContent = photo.likes;

//   container.appendChild(thumbnail);
// });

export { mockedPhotos };
