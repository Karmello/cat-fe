export default {
  header: 'Ustawienia',
  tabs: {
    personalDetails: 'Dane personalne',
    password: 'Zmiana hasła',
    profilePicture: 'Zdjęcie profilowe',
    payment: 'Płatność',
    deactivation: 'Usunięcie konta',
  },
  userDetails: {
    messages: {
      saved: 'Zaktualizowano dane !',
    },
  },
  password: {
    fields: {
      currentPassword: 'Aktualne hasło',
      newPassword: 'Nowe hasło',
    },
    messages: {
      saved: 'Hasło zmienione !',
    },
  },
  avatar: {
    sliders: {
      zoom: 'Zoom',
      rotation: 'Rotacja',
    },
    messages: {
      success: 'Zaktualizowano zdjęcie profilowe !',
      warning: 'Dozwolony format: png, jpg, jpeg.',
      error: 'Coś poszło nie tak :(',
    },
  },
  deactivation: {
    info:
      "You can use this form to completely deactivate your account. Deactivation means your profile, all questions you ever created and all your answers to questions created by others will be removed. After submitting this form, you'll receive an email with deactivation link which you have to click to confirm your decision and finalize deactivation. You'll be able to use the same email to register with us again, but your content will never be restored.",
    label: 'I would like to deactivate my account.',
    confirmModal: {
      header: 'Deactivation',
      snackBarMsg: 'Please check your mailbox for deactivation link.',
    },
  },
  buttons: {
    submit: 'Potwierdź',
    upload: 'Wyślij',
    open: 'Wybierz ...',
    clear: 'Usuń zdjęcie',
    reset: 'Resetuj ustawienia',
    deactivate: 'Usuń',
    save: 'Zapisz',
  },
  loader: 'Trwa aktualizacja ...',
}
