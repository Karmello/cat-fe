import React from 'react'
import { mount } from 'enzyme'

import { TRemoteData, PageKey } from 'utils/index'
import { dbUserMock, dbQuestionMock } from 'mocks/index'
import { UserAvatar } from 'client/components/index'
import pageConfig from 'client/components/pages/index'
import QuestionList from './index'

const dispatch = jest.fn()
const push = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: path => push(path),
  }),
}))

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        AWS_BUCKET_URL: 'http://localhost:8000',
      },
      app: {
        isMakingRequest: false,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('QuestionList component', () => {
  //
  let basicWrapper

  beforeAll(() => {
    basicWrapper = mount(
      <QuestionList
        dispatch={dispatch}
        remoteData={
          {
            user: dbUserMock,
            questions: {
              count: 2,
              data: [{ ...dbQuestionMock, visible: true }, dbQuestionMock],
            },
          } as TRemoteData
        }
        currentQuestionId={dbQuestionMock._id}
        paginationDisabled={false}
        onScrollUpBtnClick={() => null}
      />
    )
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(basicWrapper).toMatchSnapshot()
  })

  it('should run user avatar onClick method', () => {
    const onAvatarClick = basicWrapper.find(UserAvatar).at(0).prop('onClick')
    onAvatarClick()
    expect(push).toHaveBeenCalledWith(
      pageConfig[PageKey.ProfilePage].path + '?_id=' + dbUserMock._id
    )
  })

  it('should run item onClick method', () => {
    const onItemClick = basicWrapper.find('div#itemClickableContent').at(0).prop('onClick')
    onItemClick()
    expect(dispatch).toHaveBeenCalledTimes(1)
  })

  it('should match snapshot when no user remote data', () => {
    const wrapper = mount(
      <QuestionList
        dispatch={dispatch}
        remoteData={
          {
            user: dbUserMock,
            questions: {
              count: 1,
              data: [dbQuestionMock],
            },
          } as TRemoteData
        }
        currentQuestionId={dbQuestionMock._id}
        paginationDisabled={false}
        onScrollUpBtnClick={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
