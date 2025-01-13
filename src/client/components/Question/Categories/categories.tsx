import { useTranslation } from 'react-i18next'

import { IQuestion } from 'cat-shared/utils'
import { useGetQuestionCategories } from 'client/api'
import { AppChip } from 'client/ui-building-blocks'

import styles from './categories.module.scss'

type Props = {
  question: IQuestion
}

const Categories = ({ question }: Props) => {
  const { i18n } = useTranslation()

  const { data: questionCategories } = useGetQuestionCategories({})

  return (
    <div className={styles.categoriesContainer}>
      {questionCategories && (
        <AppChip
          key={question.category}
          text={
            questionCategories[i18n.language.toLowerCase()].find(
              c => c.key === question.category
            ).text
          }
          size="small"
        />
      )}
    </div>
  )
}

export default Categories
