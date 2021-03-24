import React from 'react'
import { connect } from 'react-redux'
import { Button, Icon } from 'semantic-ui-react'

import { Filter } from 'shared/utils/index'
import { FormName, TStore, APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'
import { onFilterChangeHandler } from './handlers'
import styles from 'client/styles.module.css'

const BrowseQuestionsFormMenu = ({
  user,
  browseQuestionsForm,
  values,
  isSubmitting,
  setFieldValue,
  setActivePage,
}) => {
  //
  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)

  const filterConfig = [
    {
      filter: Filter.All,
      label: dict.browseQuestionsPage.fields.filter.all,
      icon: APP_ICONS.all,
      disabled: filterByOtherUser,
    },
    {
      filter: Filter.Answered,
      label: dict.browseQuestionsPage.fields.filter.answered,
      icon: APP_ICONS.answered,
      disabled: !user || !user.active || filterByOtherUser,
    },
    {
      filter: Filter.NotAnswered,
      label: dict.browseQuestionsPage.fields.filter.notAnswered,
      icon: APP_ICONS.notAnswered,
      disabled: !user || !user.active || filterByOtherUser,
    },
    {
      filter: Filter.Created,
      label: dict.browseQuestionsPage.fields.filter.created,
      icon: APP_ICONS.created,
      disabled: !user || !user.active,
    },
    {
      filter: Filter.Watched,
      label: dict.browseQuestionsPage.fields.filter.watched,
      icon: APP_ICONS.watched,
      disabled: !user || !user.active || filterByOtherUser,
    },
  ]

  return (
    <div className={styles.fluidMenu}>
      {filterConfig.map(({ filter, label, icon, disabled }, i) => (
        <div key={i} className={styles.fluidMenuItem}>
          <Button
            key={i}
            basic
            fluid
            color={values.filter !== filter ? undefined : 'blue'}
            content={label}
            icon={<Icon {...icon} />}
            onClick={() => onFilterChangeHandler(setFieldValue, setActivePage, filter)}
            disabled={isSubmitting || disabled}
          />
        </div>
      ))}
    </div>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(BrowseQuestionsFormMenu)
