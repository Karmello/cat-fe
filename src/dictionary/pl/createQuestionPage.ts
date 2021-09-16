export default {
  header: 'Nowa ankieta',
  fields: {
    yourQuestion: 'Pytanie',
    maxSelectableAnswers: 'Ilość wybieralnych odpowiedzi:',
    numOfAnswers: 'Ilość odpowiedzi:',
    multipleChoiceMode: 'Tryb wielokrotnego wyboru',
    answerNumber: (no: number): string => `Odpowiedź ${no}`,
  },
  buttons: {
    preview: 'Podgląd',
    create: 'Utwórz',
    back: 'Wstecz',
    clear: 'Wyczyść',
  },
  loader: 'Trwa dodawanie ...',
  error: 'Nie udało się utworzyć ankiety. Spróbuj jeszcze raz.',
}
