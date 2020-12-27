import React from 'react'
import { shallow, mount } from 'enzyme'

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { ActionName } from 'utils/index'
import { dbUserMock } from 'mocks/index'

import CreateQuestionForm from './index'
import Views from './Views'

const dispatch = jest.fn()
const resetForm = jest.fn()

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/http', () => ({
  createQuestionRequest: () => Promise.resolve({ data: { _id: '1234' } }),
}))

describe('CreateQuestionForm', () => {
  //
  let basicWrapper

  const props = {
    userData: dbUserMock,
    minNumOfAnswers: MIN_NUM_OF_ANSWERS,
    maxNumOfAnswers: MAX_NUM_OF_ANSWERS,
  }

  beforeAll(() => {
    window.scrollTo = jest.fn()
    basicWrapper = shallow(<CreateQuestionForm {...props} />)
  })

  beforeEach(() => jest.clearAllMocks())

  it('should mount', () => {
    const wrapper = mount(<CreateQuestionForm {...props} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should mount View component', () => {
    const _props = basicWrapper.find(Views).props()
    mount(<Views {..._props} currentViewNum={2} />)
  })

  it('should match snapshot', () => {
    expect(basicWrapper).toMatchSnapshot()
  })

  it('should run onAddAnswer method', () => {
    const onAddAnswer = basicWrapper.find(Views).prop('onAddAnswer')
    onAddAnswer()
  })

  it('should run onAddAnswer method', () => {
    const wrapper = shallow(<CreateQuestionForm {...props} minNumOfAnswers={MAX_NUM_OF_ANSWERS} />)
    const onAddAnswer = wrapper.find(Views).prop('onAddAnswer')
    onAddAnswer()
  })

  it('should run onRemoveAnswer method', () => {
    const onRemoveAnswer = basicWrapper.find(Views).prop('onRemoveAnswer')
    onRemoveAnswer()
  })

  it('should run onRemoveAnswer method', () => {
    const wrapper = shallow(<CreateQuestionForm {...props} maxNumOfAnswers={MIN_NUM_OF_ANSWERS} />)
    const onRemoveAnswer = wrapper.find(Views).prop('onRemoveAnswer')
    onRemoveAnswer()
  })

  it('should run onPreview method', () => {
    const onPreview = basicWrapper.find(Views).prop('onPreview')
    onPreview()
  })

  it('should run onGoBack method', () => {
    const onGoBack = basicWrapper.find(Views).prop('onGoBack')
    onGoBack()
  })

  it('should run onSubmit method', () => {
    const wrapper = shallow(<CreateQuestionForm {...props} userData={null} />)
    const onSubmit = wrapper.find(Views).prop('onSubmit')
    onSubmit({}, {})
    expect(dispatch).toHaveBeenCalledTimes(1)
    expect(dispatch).toHaveBeenCalledWith({ payload: true, type: ActionName.ToggleNoAccessModal })
  })

  it('should run onSubmit method', done => {
    const onSubmit = basicWrapper.find(Views).prop('onSubmit')
    onSubmit({}, { resetForm }).then(() => {
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: '1234',
        type: ActionName.SetCurrentQuestionId,
      })
      expect(resetForm).toHaveBeenCalledTimes(1)
      done()
    })
  })
})
