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
  deactivation: {
    info:
      'Ten formularz służy do całkowitej deaktywacji konta. Deaktywacja oznacza, że twój profil, wszystkie utworzone przez ciebie ankiety i wszystkie głosy, które do tej pory oddałeś zostaną usunięte. Zaraz po wysłaniu formularzu otrzymasz email z linkiem deaktywacyjnym, który musisz otworzyć w celu ostatecznego potwierdzenia. W przyszłości będziesz mógł zarejestrować się ponownie używając tego samego maila, ale twoje dotychczasowe dane nie zostaną już przywrócone.',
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
    reset: 'Resetuj ustawienia',
    deactivate: 'Usuń',
    save: 'Zapisz',
  },
  loader: 'Trwa aktualizacja ...',
}
