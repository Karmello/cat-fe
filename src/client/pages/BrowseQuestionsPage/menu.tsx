import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { BrowseQuestionsFormValues } from 'client/utils'
import { resetQuestionsData } from 'client/store/actions'

import { onFilterChangeHandler } from './handlers'
import { useContext } from './context'
import { getFormConfig } from './helpers'
import styles from 'client/styles.module.css'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
}

const Menu = ({ formikProps }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { setActivePage, isLoading } = useContext()

  const { values, setFieldValue } = formikProps

  const formConfig = getFormConfig(t)

  return (
    <div className={styles.fluidMenu}>
      {formConfig
        .filter(({ label }) => label)
        .map(({ filter, label, icon, sortOptions }, i) => (
          <div key={i} className={styles.fluidMenuItem}>
            <Button
              key={i}
              basic
              fluid
              color={values.filter !== filter ? undefined : 'blue'}
              content={label}
              icon={<Icon {...icon} />}
              onClick={() => {
                if (!isLoading) {
                  dispatch(resetQuestionsData())
                  onFilterChangeHandler(
                    setFieldValue,
                    setActivePage,
                    filter,
                    sortOptions[0]
                  )
                }
              }}
              type="submit"
            />
          </div>
        ))}
    </div>
  )
}

export default Menu
