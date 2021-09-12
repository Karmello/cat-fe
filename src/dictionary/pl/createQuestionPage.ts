export default {
  header: 'Nowa ankieta',
  fields: {
    yourQuestion: 'Treść pytania',
    maxSelectableAnswers: 'Ilość wybieralnych odpowiedzi:',
    numOfAnswers: 'Ilość odpowiedzi:',
    multipleChoiceMode: 'Tryb wielokrotnego wyboru',
    answerNumber: (no: number): string => `Odpowiedź ${no}`,
  },
  buttons: {
    preview: 'Podgląd',
    create: 'Gotowe',
    back: 'Wstecz',
    clear: 'Wyczyść',
  },
  loader: 'Trwa dodawanie ...',
  error: 'Nie udało się utworzyć ankiety. Spróbuj jeszcze raz.',
}
