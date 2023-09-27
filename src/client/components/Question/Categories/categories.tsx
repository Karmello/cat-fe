import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { useGetQuestionCategories } from 'client/api'
import { Label } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './categories.module.scss'

type Props = {
  question: IQuestion
}

const Categories = ({ question }: Props) => {
  const { i18n } = useTranslation()

  const { data: questionCategories } = useGetQuestionCategories({})

  return (
    <div className={styles.categoriesContainer}>
      {questionCategories &&
        question?.categories?.map(categoryId => (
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
