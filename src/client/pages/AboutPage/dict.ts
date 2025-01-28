import { Lang } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    sections: [
      {
        icon: 'IDEA',
        header: 'What is "Can Answer That ?" app ?',
        content: [
          {
            text: "- it's a Quiz Web application consisting of tons of questions divided into different categories",
          },
        ],
      },
      {
        icon: 'HAND_POINTER',
        header: 'How to use it ?',
        content: [
          {
            text: '- you can use randomizer to quickly navigate through all questions in random order',
            button: {
              label: 'Randomizer',
              href: '/random',
            },
          },
          {
            text: '- question browser is for browsing through the whole database of questions using filters',
            button: {
              label: 'Browser',
              href: '/browse',
            },
          },
          {
            text: '- use creator if you want to add your own question with answers',
            button: {
              label: 'Creator',
              href: '/create',
            },
          },
        ],
      },
      {
        icon: 'WRITE',
        header: 'When creating new question ...',
        content: [
          {
            text: '- use only English language',
          },
          {
            text: '- do not use offensive words',
          },
          {
            text: '- do not duplicate data, check for similar questions before creating new one',
          },
        ],
      },
    ],
  },
}
