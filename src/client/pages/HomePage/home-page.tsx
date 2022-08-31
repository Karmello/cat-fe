import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Divider } from 'semantic-ui-react'

import { Filter, ApiUrlPath } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { QuestionsList } from 'client/components'
import { useStoreData } from 'client/hooks'
import { useGetStats, useGetTopQuestions } from 'client/api'
import { getQueryClient } from 'client/setup/render'

import Steps from './steps'
import Stats from './stats'

const HomePage = () => {
  const { environment, modal } = useStoreData()
  const { t } = useTranslation()
  const stats = useGetStats()
  const topQuestions = useGetTopQuestions()
  const queryClient = getQueryClient()

  useEffect(() => {
    if (modal[ModalName.QuestionModal].open) {
      queryClient.cancelQueries([environment.API_PATH + ApiUrlPath.Questions, Filter.Top])
    }
  }, [modal[ModalName.QuestionModal].open])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats isLoading={stats.isFetching} stats={stats.data} />
        <Divider hidden section />
        <Divider hidden section />
        <QuestionsList
          isLoading={topQuestions.isFetching}
          data={topQuestions.data?.data}
          title={t('homePage.topQuestions.header')}
        />
        <Divider hidden section />
      </>
    )
  }, [stats.data, stats.isFetching, topQuestions.data, topQuestions.isFetching])
}

export default HomePage
