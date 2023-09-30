import { IQuestion, QuestionType } from 'atw-shared/utils'

import { getCreateQuestionInitialValues, getSubmitQuestionInitialValues } from './appForm'

describe('services / appForm', () => {
  describe('getCreateQuestionInitialValues', () => {
    it('should return initial values', () => {
      expect(getCreateQuestionInitialValues(QuestionType.Ranking)).toStrictEqual({
        type: QuestionType.Ranking,
        categories: [],
        text: '',
        options: {
          1: '',
          2: '',
          3: '',
          4: '',
          5: '',
          6: '',
          7: '',
          8: '',
          9: '',
          10: '',
          11: '',
          12: '',
          13: '',
          14: '',
          15: '',
        },
        numOfOptions: 2,
        multiChoice: false,
        exactNumOfSelectableOptions: true,
        numOfSelectableOptions: 1,
        rangeOfSelectableOptions: [1, 2],
        canBeReanswered: true,
      })
    })
  })

  describe('getSubmitQuestionInitialValues', () => {
    it('should return proper initial values when question not provided', () => {
      expect(getSubmitQuestionInitialValues()).toStrictEqual({
        votes: {},
      })
    })

    it('should return proper initial values when question provided', () => {
      expect(
        getSubmitQuestionInitialValues({
          options: ['options 1', 'option 2', 'option 3'],
        } as IQuestion)
      ).toStrictEqual({
        votes: {
          0: false,
          1: false,
          2: false,
        },
      })
    })

    it('should return proper initial values when question and answered stats provided', () => {
      expect(
        getSubmitQuestionInitialValues({
          options: ['options 1', 'option 2', 'option 3'],
          answeredStats: {
            byRequestor: [1],
          },
        } as IQuestion)
      ).toStrictEqual({
        votes: {
          0: false,
          1: true,
          2: false,
        },
      })
    })
  })
})
