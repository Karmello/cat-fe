import React from 'react'
import { shallow, mount } from 'enzyme'

import { dbQuestionMock, dbQuestionMock2, dbQuestionMock3, dbUserMock } from 'mocks/index'
import { PageKey, ActionName, Direction } from 'utils/index'

import QuestionModal from './index'
import View from './View'

const dispatch = jest.fn()

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/http/index', () => ({
  answerQuestionRequest: () => Promise.resolve({ data: 'data' }),
  deleteQuestionRequest: () => Promise.resolve(),
}))

const remoteData = {
  questions: {
    count: 1,
    data: [dbQuestionMock],
  },
  newQuestion: dbQuestionMock,
  stats: {
    count: {
      users: 0,
      questions: 0,
      answers: 0,
      females: 0,
      males: 0,
    },
  },
}

describe('QuestionModal component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={null}
        remoteData={remoteData}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={remoteData}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={{
          ...remoteData,
          newQuestion: {
            ...remoteData.newQuestion,
            _id: '888888888888888888888888',
          },
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId="000000000000000000000000"
        remoteData={{
          ...remoteData,
          newQuestion: {
            ...remoteData.newQuestion,
            _id: '888888888888888888888888',
          },
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId="000000000000000000000000"
        remoteData={{
          ...remoteData,
          newQuestion: {
            ...remoteData.newQuestion,
            _id: '888888888888888888888888',
          },
          questions: {
            count: 0,
            data: [],
          },
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={remoteData}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={{
          ...remoteData,
          newQuestion: dbQuestionMock2,
          questions: {
            count: 2,
            data: [dbQuestionMock, dbQuestionMock],
          },
          user: dbUserMock,
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={{
          ...remoteData,
          newQuestion: { ...dbQuestionMock2, _id: '888888888888888888888888' },
          questions: {
            count: 2,
            data: [dbQuestionMock, dbQuestionMock],
          },
          user: dbUserMock,
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={{}}
        currentPageKey={PageKey.BrowseQuestionsPage}
        currentQuestionId={dbQuestionMock._id}
        remoteData={{
          ...remoteData,
          newQuestion: { ...dbQuestionMock2, _id: '888888888888888888888888' },
          questions: {
            count: 2,
            data: [dbQuestionMock3, dbQuestionMock3],
          },
          user: dbUserMock,
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})

describe('QuestionModal methods', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  describe('onSubmit', () => {
    //
    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onSubmit = wrapper.find(View).prop('onSubmit')
      onSubmit({
        answers: [{ selected: false }],
        answer: '1',
      })
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={{
            ...remoteData,
            user: dbUserMock,
          }}
        />
      )
      const onSubmit = wrapper.find(View).prop('onSubmit')
      onSubmit({
        answers: [{ selected: false }],
        answer: '',
      })
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', done => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={{
            ...remoteData,
            user: dbUserMock,
          }}
        />
      )
      const onSubmit = wrapper.find(View).prop('onSubmit')
      onSubmit({
        answers: [{ selected: true }],
        answer: '1',
      }).then(() => {
        expect(dispatch).toHaveBeenCalledTimes(1)
        expect(dispatch).toHaveBeenCalledWith({
          payload: 'data',
          type: ActionName.StoreUpdatedQuestion,
        })
        expect(wrapper).toMatchSnapshot()
        done()
      })
    })
  })

  describe('onClose', () => {
    //
    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onClose = wrapper.find(View).prop('closeAppModal')
      onClose()
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(dispatch).toHaveBeenCalledWith({
        payload: null,
        type: ActionName.SetCurrentQuestionId,
      })
      expect(wrapper).toMatchSnapshot()
    })
  })

  describe('onDelete', () => {
    //
    it('should run', done => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onDelete = wrapper.find(View).prop('onDelete')
      onDelete(dbQuestionMock._id).then(() => {
        expect(dispatch).toHaveBeenCalledTimes(1)
        expect(dispatch).toHaveBeenCalledWith({
          payload: null,
          type: ActionName.SetCurrentQuestionId,
        })
        expect(wrapper).toMatchSnapshot()
        done()
      })
    })

    it('should run', done => {
      const button = document.createElement('button')
      button.click = jest.fn()
      document.getElementById = () => button
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onDelete = wrapper.find(View).prop('onDelete')
      onDelete(dbQuestionMock._id).then(() => {
        expect(dispatch).toHaveBeenCalledTimes(1)
        expect(dispatch).toHaveBeenCalledWith({
          payload: null,
          type: ActionName.SetCurrentQuestionId,
        })
        expect(button.click).toHaveBeenCalled()
        expect(wrapper).toMatchSnapshot()
        done()
      })
    })
  })

  describe('onNavigate', () => {
    //
    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Prev)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: dbQuestionMock._id,
        type: ActionName.SetCurrentQuestionId,
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={{
            ...remoteData,
            questions: {
              count: 2,
              data: [{ ...dbQuestionMock, _id: '888888888888888888888888' }, dbQuestionMock],
            },
          }}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Prev)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: '888888888888888888888888',
        type: ActionName.SetCurrentQuestionId,
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={remoteData}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Next)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: dbQuestionMock._id,
        type: ActionName.SetCurrentQuestionId,
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={{}}
          currentPageKey={PageKey.BrowseQuestionsPage}
          currentQuestionId={dbQuestionMock._id}
          remoteData={{
            ...remoteData,
            questions: {
              count: 2,
              data: [dbQuestionMock, { ...dbQuestionMock, _id: '888888888888888888888888' }],
            },
          }}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Next)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: '888888888888888888888888',
        type: ActionName.SetCurrentQuestionId,
      })
      expect(wrapper).toMatchSnapshot()
    })
  })
})
