import { Button, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { BrowseQuestionsFormValues } from 'client/utils'
import { useBrowseQuestionsContext } from 'client/hooks'

import { scrollToQuestionListSection } from './helpers'
import { FORM_CONFIG } from './constants'
import styles from 'client/styles.module.css'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
  isLoading: boolean
}

const Menu = ({ formikProps, isLoading = false }: Props) => {
  const { setActivePage } = useBrowseQuestionsContext()

  const { values, setFieldValue } = formikProps

  return (
    <div className={styles.fluidMenu}>
      {FORM_CONFIG.filter(({ label }) => label).map(
        ({ filter, label, icon, sortOptions }, i) => {
          const onClick = () => {
            if (!isLoading) {
              setFieldValue('filter', filter)
              if (!values.sortBy) setFieldValue('sortBy', sortOptions[0])
              setActivePage(1)
              setTimeout(() => {
                scrollToQuestionListSection()
              })
            }
          }

          // console.log(values.filter, filter)

          return (
            <div key={i} className={styles.fluidMenuItem}>
              <Button
                key={i}
                basic
                fluid
                color={values.filter !== filter ? undefined : 'blue'}
                content={label}
                icon={<Icon {...icon} />}
                onClick={onClick}
                type="submit"
              />
            </div>
          )
        }
      )}
    </div>
  )
}

export default Menu
