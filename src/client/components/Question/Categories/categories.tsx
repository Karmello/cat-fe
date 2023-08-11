import { Label } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { useGetQuestionCategories } from 'client/api'
import { useQuestionContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './categories.module.scss'

const Categories = () => {
  const { i18n } = useTranslation()

  const { data: questionCategories } = useGetQuestionCategories({})

  const { currentQuestion } = useQuestionContext()

  return (
    <div className={styles.categoriesContainer}>
      {questionCategories &&
        currentQuestion.categories?.map(categoryId => (
          <Label
            key={categoryId}
            content={
              questionCategories[i18n.language.toLowerCase()].find(
                c => c.key === categoryId
              ).text
            }
            size="large"
            className={globalStyles.categoryChip}
          />
        ))}
    </div>
  )
}

export default Categories
