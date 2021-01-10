import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory, useLocation } from 'react-router-dom'
import qs from 'qs'

import { Filter, COUNTRIES, IUser } from 'shared/utils/index'
import { TStore, TBrowseQuestionsFormValues, PageKey, FormName } from 'utils/index'
import { readUser } from 'client/http/index'
import { storeFormState, storeProfileUser } from 'client/store/actions/index'
import { getPageByKey, getCountryFlagUrl } from 'client/helpers/index'

import View from './View'

type TProps = {
  authUser: IUser
  profileUser: IUser
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const ProfilePage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { push } = useHistory()
  const { pathname, search } = useLocation()

  const { authUser, profileUser, browseQuestionsForm } = props

  useEffect(() => {
    //
    const pagePath = getPageByKey(PageKey.ProfilePage).path

    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      readUser(_id as string)
    }

    return () => dispatch(storeProfileUser(null))
  }, [dispatch, pathname, search])

  const onUserQuestionsClick = () => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...browseQuestionsForm,
        userFilter: {
          _id: profileUser._id,
          username: profileUser.username,
        },
        filter: Filter.Created,
      })
    )
    push(getPageByKey(PageKey.BrowseQuestionsPage).path)
    setTimeout(() => document.getElementById('hiddenSearchQuestionsButton').click())
  }

  return (
    <View
      authUser={authUser}
      profileUser={profileUser}
      src={profileUser && getCountryFlagUrl(profileUser)}
      countryLabel={profileUser && COUNTRIES.find(item => item.value === profileUser.country).label}
      onUserQuestionsClick={onUserQuestionsClick}
    />
  )
}

export default connect((store: TStore) => ({
  authUser: store.remoteData.user,
  profileUser: store.remoteData.profileUser,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(ProfilePage)
