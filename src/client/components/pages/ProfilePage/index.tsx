import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory, useLocation } from 'react-router-dom'
import { act } from 'react-dom/test-utils'
import qs from 'qs'

import { Filter, IUser, COUNTRIES } from 'shared/utils/index'
import { REQUEST_DELAY, COUNTRY_FLAG_SIZE, TStore, PageKey, PageError, FormName } from 'utils/index'
import { readUser } from 'client/http/index'
import { toggleLoading, storeFormState, setError } from 'client/store/actions/index'
import { getPageByKey } from 'client/helpers/index'

import View from './View'

const ProfilePage = ({ authUser, browseQuestionsForm }) => {
  //
  const dispatch = useDispatch()
  const history = useHistory()
  const { pathname, search } = useLocation()
  const [visibleUser, setVisibleUser] = useState<IUser>(null)

  const pagePath = getPageByKey(PageKey.ProfilePage).path
  let src
  let countryLabel

  useEffect(() => {
    if (pathname === pagePath) {
      //
      const displayNoUserScreen = () =>
        setTimeout(() => {
          dispatch(setError(PageError.NoSuchUserError))
          history.push(getPageByKey(PageKey.ErrorPage).path)
        }, REQUEST_DELAY)

      const { _id } = qs.parse(search.substring(1))

      if (!_id) {
        displayNoUserScreen()
        return
      }

      const checkQueryParam = () => {
        if (visibleUser && visibleUser._id === _id) return
        setVisibleUser(null)
        if (_id) {
          readUser(_id as string)
            .then(res => {
              dispatch(toggleLoading(false))
              act(() => setVisibleUser(res.data))
            })
            .catch(displayNoUserScreen)
        }
      }

      const unsubscribe = history.listen(location => checkQueryParam())
      if (!visibleUser) checkQueryParam()
      return () => unsubscribe()
    }
  }, [dispatch, history, visibleUser, search, pathname, pagePath])

  if (visibleUser) {
    src = `https://www.countryflags.io/${visibleUser.country.toLowerCase()}/shiny/${COUNTRY_FLAG_SIZE}.png`
    countryLabel = COUNTRIES.find(item => item.value === visibleUser.country).label
  }

  const onUserQuestionsClick = () => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...browseQuestionsForm,
        userFilter: {
          _id: visibleUser._id,
          username: visibleUser.username,
        },
        filter: Filter.Created,
      })
    )
    history.push(getPageByKey(PageKey.BrowseQuestionsPage).path)
    setTimeout(() => document.getElementById('hiddenSearchQuestionsButton').click())
  }

  return (
    <View
      visibleUser={visibleUser}
      authUser={authUser}
      src={src}
      countryLabel={countryLabel}
      onUserQuestionsClick={onUserQuestionsClick}
    />
  )
}

export default connect((store: TStore) => ({
  authUser: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(ProfilePage)
