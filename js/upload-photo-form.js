import { isHashtagsValid } from './check-hashtag-validity.js';
import { isEscapeKey } from './util.js';
import { error } from './check-hashtag-validity.js';
import { onEffectChange } from './effects-slider.js';

const SCALE_STEP = 0.25;

const imgUploadForm = document.querySelector('.img-upload__form');
const uploadOverlay = imgUploadForm.querySelector('.img-upload__overlay');
const uploadFile = imgUploadForm.querySelector('#upload-file');
const imgUploadCancel = imgUploadForm.querySelector('#upload-cancel');
const smaller = imgUploadForm.querySelector('.scale__control--smaller');
const bigger = imgUploadForm.querySelector('.scale__control--bigger');
const img = imgUploadForm.querySelector('.img-upload__preview img');
const scaleControl = imgUploadForm.querySelector('.scale__control--value');
const effectLevel = imgUploadForm.querySelector('.img-upload__effect-level');
const effectList = imgUploadForm.querySelector('.effects__list');
const inputHashtag = imgUploadForm.querySelector('.text__hashtags');
const commentInput = imgUploadForm.querySelector('.text__description');
const pageBody = document.querySelector('body');

let scale = 1;
// валидатор pristine
const pristine = new Pristine(imgUploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

// проверка на отсутствие цифры в хэштеге
pristine.addValidator(inputHashtag, (value) => {
  const hasNumber = /\d/.test(value);
  return !hasNumber;
}, 'Хэштеги не должны содержать цифры');

// проверка на максимальную длинну комментария
pristine.addValidator(commentInput, (value) => {
  const isValidLength = value.length <= 140;
  return isValidLength;
}, 'Длина комментария больше 140 символов.');

// Обработчик сброса редактора
const onPhotoEditorResetBtnClick = () => closePhotoEditor();

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    if (document.activeElement === inputHashtag || document.activeElement === commentInput) {
      evt.stopPropagation();
    } else {
      imgUploadForm.reset();
      closePhotoEditor();
    }
  }
};

function closePhotoEditor() {
  uploadOverlay.classList.add('hidden');
  pageBody.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  imgUploadCancel.removeEventListener('click', onPhotoEditorResetBtnClick);
  uploadFile.value = '';
  pristine.reset();
}

// Инициализация формы
export const initUploadModal = () => {
  uploadFile.addEventListener('change', () => {
    uploadOverlay.classList.remove('hidden');
    pageBody.classList.add('modal-open');
    imgUploadCancel.addEventListener('click', onPhotoEditorResetBtnClick);
    document.addEventListener('keydown', onDocumentKeydown);
  });
};


const onSmallerClick = () => {
  if (scale > SCALE_STEP) {
    scale -= SCALE_STEP;
    img.style.transform = `scale(${scale})`;
    scaleControl.value = `${Math.round(scale * 100)}%`;
  }
};

const onBiggerClick = () => {
  if (scale < 1) {
    scale += SCALE_STEP;
    img.style.transform = `scale(${scale})`;
    scaleControl.value = `${Math.round(scale * 100)}%`;
  }
};

const onHashtagInput = () => {
  isHashtagsValid(inputHashtag.value);
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    inputHashtag.value = inputHashtag.value.trim().replaceAll(/\s/g, ' ');
    imgUploadForm.submit();
  }
};

pristine.addValidator(inputHashtag, isHashtagsValid, error);

// uploadFile.addEventListener('change', onPhotoSelect);

smaller.addEventListener('click', onSmallerClick);

bigger.addEventListener('click', onBiggerClick);

effectList.addEventListener('change', onEffectChange);

inputHashtag.addEventListener('input', onHashtagInput);

imgUploadForm.addEventListener('submit', onFormSubmit);
