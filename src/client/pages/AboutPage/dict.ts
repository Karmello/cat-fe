import { Lang } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'IDEA',
        header: 'What is "Can Answer That ?" app ?',
        content: [
          "- it's a Quiz Web application consisting of tons of questions divided into different categories",
        ],
      },
      {
        icon: 'HAND_POINTER',
        header: 'How to use it ?',
        content: [
          '- you can use randomizer to quickly navigate through all questions in random order',
          '- question browser is for browsing through the whole database of questions using filters',
          '- use creator if you want to add your own question with answers',
        ],
      },
      {
        icon: 'WRITE',
        header: 'When creating new question ...',
        content: [
          '- use only English language',
          '- do not use offensive words',
          '- do not duplicate data, check for similar questions before creating new one',
        ],
      },
    ],
  },
}
