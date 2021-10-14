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
      error: 'Coś poszło nie tak. Spróbuj jeszcze raz.',
    },
  },
  payment: {
    freeAccountInfo: 'To konto jest bezpłatne.',
    buttons: {
      makePayment: 'Wykonaj płatność',
      seeTransactionDetails: 'Szczegóły płatności',
    },
  },
  deactivation: {
    info:
      'Ten formularz służy do całkowitej deaktywacji konta. Deaktywacja oznacza, że twój profil, ankiety i wszystkie oddane przez ciebie głosy zostaną usunięte. Zaraz po wysłaniu formularza otrzymasz email z linkiem deaktywacyjnym, który musisz otworzyć w celu ostatecznego potwierdzenia operacji. W przyszłości będziesz mógł zarejestrować się ponownie używając tego samego maila, ale twój obecny status konta, oraz utworzone dane nie zostaną już przywrócone.',
    label: 'Chcę usunąć moje konto.',
    confirmModal: {
      header: 'Deaktywacja',
      snackBarMsg: 'Link deaktywacyjny został wysłany na twojego maila.',
    },
  },
  buttons: {
    submit: 'Potwierdź',
    upload: 'Wyślij',
    open: 'Wybierz ...',
    clear: 'Usuń zdjęcie',
    reset: 'Resetuj',
    deactivate: 'Usuń',
    save: 'Zapisz',
  },
  loader: 'Trwa aktualizacja ...',
}
