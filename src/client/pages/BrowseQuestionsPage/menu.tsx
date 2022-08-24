import { useDispatch } from 'react-redux'
import { Button, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { BrowseQuestionsFormValues } from 'client/utils'
import { resetQuestionsData } from 'client/store/actions'

import { useContext } from './context'
import { FORM_CONFIG } from './constants'
import styles from 'client/styles.module.css'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
}

const Menu = ({ formikProps }: Props) => {
  const dispatch = useDispatch()
  const { setActivePage, isLoading } = useContext()

  const { values, setFieldValue } = formikProps

  return (
    <div className={styles.fluidMenu}>
      {FORM_CONFIG.filter(({ label }) => label).map(
        ({ filter, label, icon, sortOptions }, i) => (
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
                  setFieldValue('filter', filter)
                  setFieldValue('sortBy', sortOptions[0])
                  setActivePage(1)
                }
              }}
              type="submit"
            />
          </div>
        )
      )}
    </div>
  )
}

export default Menu
