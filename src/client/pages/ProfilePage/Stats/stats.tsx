import { useTranslation } from 'react-i18next'

import { IUser } from 'cat-shared/utils'
import { formatNumber } from 'client/helpers'
import { AppHeader, AppParagraph, AppSectionLayout } from 'client/ui-building-blocks'

type Props = {
  data: {
    count: {
      questions: number
      answers: number
    }
    user: IUser
  }
}

const Stats = ({ data }: Props) => {
  const { t } = useTranslation()

  return (
    <AppSectionLayout autoWrap>
      <div>
        <AppHeader text={formatNumber(data?.count?.answers)} size="xxlarge" centered />
        <AppParagraph
          text={t('profilePage.stats.answer', { count: data?.count.answers })}
          centered
        />
      </div>
      <div>
        <AppHeader text={formatNumber(data?.count?.questions)} size="xxlarge" centered />
        <AppParagraph
          text={t('profilePage.stats.question', { count: data?.count.questions })}
          centered
        />
      </div>
    </AppSectionLayout>
  )
}

Stats.defaultProps = {
  data: {
    count: {
      questions: 0,
      answers: 0,
    },
  },
}

export default Stats
