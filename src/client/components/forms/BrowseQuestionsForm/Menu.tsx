import React from 'react'
import { useDispatch } from 'react-redux'
import { Button, Icon } from 'semantic-ui-react'

import { BROWSE_QUESTIONS_FORM_CONFIG, TBrowseQuestionsFormValues } from 'utils/index'
import { resetQuestionsData } from 'client/store/actions/index'

import { onFilterChangeHandler } from './handlers'
import styles from 'client/styles.module.css'

type TProps = {
  values: TBrowseQuestionsFormValues
  isSubmitting: boolean
  setFieldValue: (field: string, value: unknown, shouldValidate?: boolean) => void
  setActivePage: (pageNo: number) => void
}

const BrowseQuestionsFormMenu = ({ values, isSubmitting, setFieldValue, setActivePage }: TProps) => {
  //
  const dispatch = useDispatch()

  return (
    <div className={styles.fluidMenu}>
      {BROWSE_QUESTIONS_FORM_CONFIG.filter(({ label }) => label).map(({ filter, label, icon, sortOptions }, i) => (
        <div key={i} className={styles.fluidMenuItem}>
          <Button
            key={i}
            basic
            fluid
            color={values.filter !== filter ? undefined : 'blue'}
            content={label}
            icon={<Icon {...icon} />}
            onClick={() => {
              if (!isSubmitting) {
                dispatch(resetQuestionsData())
                onFilterChangeHandler(setFieldValue, setActivePage, filter, sortOptions[0])
              }
            }}
            type="submit"
          />
        </div>
      ))}
    </div>
  )
}

export default BrowseQuestionsFormMenu
