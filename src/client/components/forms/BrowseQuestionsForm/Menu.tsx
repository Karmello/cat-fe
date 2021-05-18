import React from 'react'
import { Button, Icon } from 'semantic-ui-react'

import { Filter } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

import { onFilterChangeHandler } from './handlers'
import styles from 'client/styles.module.css'

const BrowseQuestionsFormMenu = ({ values, isSubmitting, setFieldValue, setActivePage }) => {
  //
  const filterConfig = [
    {
      filter: Filter.All,
      label: dict.browseQuestionsPage.fields.filter.all,
      icon: APP_ICONS.all,
    },
    {
      filter: Filter.Created,
      label: dict.browseQuestionsPage.fields.filter.created,
      icon: APP_ICONS.created,
    },
    {
      filter: Filter.Answered,
      label: dict.browseQuestionsPage.fields.filter.answered,
      icon: APP_ICONS.answered,
    },
    {
      filter: Filter.NotAnswered,
      label: dict.browseQuestionsPage.fields.filter.notAnswered,
      icon: APP_ICONS.notAnswered,
    },
    {
      filter: Filter.Followed,
      label: dict.browseQuestionsPage.fields.filter.followed,
      icon: APP_ICONS.followed,
    },
  ]

  return (
    <div className={styles.fluidMenu}>
      {filterConfig.map(({ filter, label, icon }, i) => (
        <div key={i} className={styles.fluidMenuItem}>
          <Button
            key={i}
            basic
            fluid
            color={values.filter !== filter ? undefined : 'blue'}
            content={label}
            icon={<Icon {...icon} />}
            onClick={() => onFilterChangeHandler(setFieldValue, setActivePage, filter)}
            disabled={isSubmitting}
          />
        </div>
      ))}
    </div>
  )
}

export default BrowseQuestionsFormMenu
