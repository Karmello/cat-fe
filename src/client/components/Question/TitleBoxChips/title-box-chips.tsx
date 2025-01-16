import { useTranslation } from 'react-i18next'

import { IQuestion } from 'cat-shared/utils'
import { AppChip, AppGroup } from 'client/ui-building-blocks'
import { useGetQuestionCategories } from 'client/api'

import styles from './title-box-chips.module.scss'

type Props = {
  question: IQuestion
}

const TitleBoxChips = ({ question }: Props) => {
  const { i18n, t } = useTranslation()

  const { data: questionCategories } = useGetQuestionCategories({})

  return (
    <div className={styles.titleBoxChipsContainer}>
      <AppGroup gapSize="xxsmall">
        <AppChip
          key={question.type}
          variant="info"
          text={t('question.type', { returnObjects: true })[question.type]}
        />
        {questionCategories && (
          <AppChip
            key={question.category}
            variant="success"
            text={
              questionCategories[i18n.language.toLowerCase()].find(
                c => c.key === question.category
              ).text
            }
          />
        )}
      </AppGroup>
    </div>
  )
}

export default TitleBoxChips
