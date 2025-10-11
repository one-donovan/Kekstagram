import { getArrayMiniatures } from './create-array-miniatures';
import { createThumbnail } from './create-thumbnail';
import { initUploadModal } from './upload-photo-form.js';


const mockedPhotos = getArrayMiniatures();
const container = document.querySelector('.pictures');
const fragment = document.createDocumentFragment();

mockedPhotos.forEach((photo) => {
  const thumbnail = createThumbnail(photo);
  fragment.appendChild(thumbnail);
});

container.appendChild(fragment);

initUploadModal();
