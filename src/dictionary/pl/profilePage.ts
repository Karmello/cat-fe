import { passedSince } from 'client/helpers'

export default {
  header: 'Profil',
  badge: {
    userSinceInfo: (registeredAt: number) => `Dołączył(a) ${passedSince(registeredAt)}`,
    emailStatus: {
      confirmed: 'Potwierdzony',
      notConfirmed: 'Nie potwierdzony',
    },
    fullAccount: 'Pełne konto',
  },
  buttons: {
    goToQuestions: 'Przejdź do ankiet',
  },
}
