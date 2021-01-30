import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { Filter, COUNTRIES, IUser } from 'shared/utils/index'
import { TStore, TBrowseQuestionsFormValues, PageKey, FormName } from 'utils/index'
import { readUser } from 'client/http/index'
import { storeFormState } from 'client/store/actions/index'
import { getPageByKey, getCountryFlagUrl, navigateTo } from 'client/helpers/index'

import View from './View'

type TProps = {
  authUser: IUser
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const ProfilePage = (props: TProps) => {
  //
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  const [data, setData] = useState<IUser>(null)

  const { authUser, browseQuestionsForm } = props

  useEffect(() => {
    //
    const pagePath = getPageByKey(PageKey.ProfilePage).path

    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      readUser(_id as string).then(
        res => setData(res.data),
        () => setData(null)
      )
    }
  }, [dispatch, pathname, search])

  const onUserQuestionsClick = () => {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...browseQuestionsForm,
        userFilter: {
          _id: data.user._id,
          username: data.user.username,
        },
        filter: Filter.Created,
      })
    )
    navigateTo(PageKey.BrowseQuestionsPage)
    setTimeout(() => document.getElementById('hiddenSearchQuestionsButton').click())
  }

  return (
    <View
      authUser={authUser}
      profileUser={data && data.user}
      src={data && getCountryFlagUrl(data.user)}
      countryLabel={data && COUNTRIES.find(item => item.value === data.user.country).label}
      onUserQuestionsClick={onUserQuestionsClick}
    />
  )
}

export default connect((store: TStore) => ({
  authUser: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(ProfilePage)
