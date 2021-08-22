import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { Filter, SortBy, COUNTRIES, IUser } from 'shared/utils/index'
import { readUser } from 'client/http/index'
import { storeFormState } from 'client/store/actions/index'

import {
  TStore,
  TProfileData,
  TBrowseQuestionsFormValues,
  PageKey,
  FormName,
  AccountStatus,
} from 'utils/index'

import {
  getPageByKey,
  getCountryFlagUrl,
  navigateTo,
  getUserAvatarUrl,
  Imgs,
} from 'client/helpers/index'

import ProfilePageView from './ProfilePageView'

type TProps = {
  currentAccountStatus: AccountStatus
  authUser: IUser
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const ProfilePage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  const [profileData, setProfileData] = useState<TProfileData>(null)

  const { currentAccountStatus, authUser, browseQuestionsForm } = props

  useEffect(() => {
    //
    const pagePath = getPageByKey(PageKey.ProfilePage).path

    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      Imgs.remove(getUserAvatarUrl(authUser._id))
      readUser(_id as string).then(
        res => setProfileData(res.data),
        () => setProfileData(null)
      )
    }
    return () => setProfileData(null)
  }, [dispatch, pathname, search])

  const onUserQuestionsClick = () => {
    const values = {
      ...browseQuestionsForm,
      filter: Filter.Created,
      userFilter: null,
    }
    if (profileData.user._id !== authUser._id) {
      values.userFilter = {
        _id: profileData.user._id,
        username: profileData.user.username,
      }
    }
    dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
    navigateTo(PageKey.BrowseQuestionsPage)
  }

  return (
    <ProfilePageView
      currentAccountStatus={currentAccountStatus}
      authUser={authUser}
      profileData={profileData}
      src={profileData && getCountryFlagUrl(profileData.user)}
      countryLabel={
        profileData && COUNTRIES.find(item => item.value === profileData.user.country).label
      }
      onUserQuestionsClick={onUserQuestionsClick}
    />
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  authUser: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(ProfilePage)
