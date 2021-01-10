import React from 'react'
import { shallow, mount } from 'enzyme'

import { Filter, SortBy } from 'shared/utils/index'
import { PageKey, ActionName, Direction, ModalName } from 'utils/index'
import { dbQuestionMock, dbQuestionMock2, dbQuestionMock3, dbUserMock } from 'mocks/index'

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

const browseQuestionsForm = {
  userFilter: null,
  filter: Filter.All,
  sortBy: SortBy.DateCreated,
  keywords: '',
  keywordsMode: Filter.All,
}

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

const modal = {
  [ModalName.QuestionModal]: {
    open: true,
    questionId: dbQuestionMock._id,
  },
  [ModalName.DeleteQuestionModal]: {
    open: false,
  },
  [ModalName.ReportQuestionModal]: {
    open: false,
  },
  [ModalName.NoAccessModal]: {
    open: false,
  },
}

describe('QuestionModal component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={remoteData}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={remoteData}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={{
          ...remoteData,
          newQuestion: {
            ...remoteData.newQuestion,
            _id: '888888888888888888888888',
          },
        }}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={{
          ...remoteData,
          newQuestion: {
            ...remoteData.newQuestion,
            _id: '888888888888888888888888',
          },
        }}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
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
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={remoteData}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={{
          ...remoteData,
          newQuestion: dbQuestionMock2,
          questions: {
            count: 2,
            data: [dbQuestionMock, dbQuestionMock],
          },
          user: dbUserMock,
        }}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={{
          ...remoteData,
          newQuestion: { ...dbQuestionMock2, _id: '888888888888888888888888' },
          questions: {
            count: 2,
            data: [dbQuestionMock, dbQuestionMock],
          },
          user: dbUserMock,
        }}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should render', () => {
    const wrapper = mount(
      <QuestionModal
        browseQuestionsForm={browseQuestionsForm}
        currentPageKey={PageKey.BrowseQuestionsPage}
        remoteData={{
          ...remoteData,
          newQuestion: { ...dbQuestionMock2, _id: '888888888888888888888888' },
          questions: {
            count: 2,
            data: [dbQuestionMock3, dbQuestionMock3],
          },
          user: dbUserMock,
        }}
        modal={modal}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})

describe('QuestionModal methods', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  describe('onClose', () => {
    //
    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={browseQuestionsForm}
          currentPageKey={PageKey.BrowseQuestionsPage}
          remoteData={remoteData}
          modal={modal}
        />
      )
      const onClose = wrapper.find(View).prop('closeAppModal')
      onClose()
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(wrapper).toMatchSnapshot()
    })
  })

  describe('onNavigate', () => {
    //
    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={browseQuestionsForm}
          currentPageKey={PageKey.BrowseQuestionsPage}
          remoteData={remoteData}
          modal={modal}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Prev)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionName.ToggleModal,
        payload: {
          name: ModalName.QuestionModal,
          open: true,
          questionId: dbQuestionMock._id,
        },
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={browseQuestionsForm}
          currentPageKey={PageKey.BrowseQuestionsPage}
          remoteData={{
            ...remoteData,
            questions: {
              count: 2,
              data: [{ ...dbQuestionMock, _id: '888888888888888888888888' }, dbQuestionMock],
            },
          }}
          modal={modal}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Prev)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        payload: {
          name: ModalName.QuestionModal,
          open: true,
          questionId: '888888888888888888888888',
        },
        type: ActionName.ToggleModal,
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={browseQuestionsForm}
          currentPageKey={PageKey.BrowseQuestionsPage}
          remoteData={remoteData}
          modal={modal}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Next)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionName.ToggleModal,
        payload: {
          name: ModalName.QuestionModal,
          open: true,
          questionId: dbQuestionMock._id,
        },
      })
      expect(wrapper).toMatchSnapshot()
    })

    it('should run', () => {
      const wrapper = mount(
        <QuestionModal
          browseQuestionsForm={browseQuestionsForm}
          currentPageKey={PageKey.BrowseQuestionsPage}
          remoteData={{
            ...remoteData,
            questions: {
              count: 2,
              data: [dbQuestionMock, { ...dbQuestionMock, _id: '888888888888888888888888' }],
            },
          }}
          modal={modal}
        />
      )
      const onNavigate = wrapper.find(View).prop('onNavigate')
      onNavigate(Direction.Next)
      expect(dispatch).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionName.ToggleModal,
        payload: {
          name: ModalName.QuestionModal,
          open: true,
          questionId: '888888888888888888888888',
        },
      })
      expect(wrapper).toMatchSnapshot()
    })
  })
})
