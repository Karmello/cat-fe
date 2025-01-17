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

const Stat = ({ count, dictPath }: { count: number; dictPath: string }) => {
  const { t } = useTranslation()

  return (
    <div>
      <AppHeader text={formatNumber(count)} size="xxlarge" centered />
      <AppParagraph text={t(dictPath, { count })} centered />
    </div>
  )
}

const Stats = ({ data }: Props) => {
  const items = [
    {
      count: data?.count.answers,
      dictPath: 'profilePage.stats.answer',
    },
    {
      count: data?.count.questions,
      dictPath: 'profilePage.stats.question',
    },
  ]

  return (
    <AppSectionLayout autoWrap>
      {items
        .sort((a, b) => b.count - a.count)
        .map(({ count, dictPath }, i) => (
          <Stat key={i} count={count} dictPath={dictPath} />
        ))}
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
