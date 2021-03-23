import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { Filter, COUNTRIES, IUser } from 'shared/utils/index'
import { TStore, TProfileData, TBrowseQuestionsFormValues, PageKey, FormName } from 'utils/index'
import { readUser } from 'client/http/index'
import { storeFormState } from 'client/store/actions/index'
import { getPageByKey, getCountryFlagUrl, navigateTo } from 'client/helpers/index'

import ProfilePageView from './ProfilePageView'

type TProps = {
  authUser: IUser
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const ProfilePage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  const [profileData, setProfileData] = useState<TProfileData>(null)

  const { authUser, browseQuestionsForm } = props

  useEffect(() => {
    //
    const pagePath = getPageByKey(PageKey.ProfilePage).path

    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      readUser(_id as string).then(
        res => setProfileData(res.data),
        () => setProfileData(null)
      )
    }
  }, [dispatch, pathname, search])

  const onUserQuestionsClick = () => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...browseQuestionsForm,
        userFilter: {
          _id: profileData.user._id,
          username: profileData.user.username,
        },
        filter: Filter.Created,
      })
    )
    navigateTo(PageKey.BrowseQuestionsPage)
    setTimeout(() => document.getElementById('hiddenSearchQuestionsButton').click())
  }

  return (
    <ProfilePageView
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
  authUser: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(ProfilePage)
