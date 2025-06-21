import { useTranslation } from 'react-i18next'

import {
  Button,
  DataGrid,
  Section,
  Avatar,
  FlexContainer,
  Divider,
} from '@karmello/ui-bb'

import { useGetTopUsers } from 'client/api'
import { usePage, useEnvContext } from 'client/hooks'
import { getUserAvatarUrl } from 'client/services'
import { TGetTopUsersData } from 'client/api/useGetTopUsers/useGetTopUsers'

export const UsersList = () => {
  const { t } = useTranslation('cat')

  const { navigateTo } = usePage()
  const { awsBucketUrl } = useEnvContext()

  const { data, isLoading, isFetching } = useGetTopUsers('HOME')

  const onMoreUserStatsBtnClick = () => {
    navigateTo({ path: '/best' })
  }

  const gridData = data?.data
    .filter(item => item.answeredCorrectCount)
    .sort((a, b) => b.answeredCorrectCount - a.answeredCorrectCount)

  return (
    <Section
      title={t('homePage.topUsers.header')}
      iconName="rocket"
      style={{ width: '100%' }}
    >
      <DataGrid<TGetTopUsersData['data'][number]>
        type="grid"
        data={gridData || []}
        loading={isLoading || isFetching}
        loaderProps={{ size: 's' }}
        centerItems
        Item={({ _id, username, answeredCorrectCount }) => {
          return (
            <Avatar
              src={getUserAvatarUrl(awsBucketUrl, _id)}
              popupText={`${username} (${answeredCorrectCount})`}
              linkProps={{ href: `/profile?_id=${_id}`, pushToHistory: true }}
            />
          )
        }}
        flexContainerProps={{ vGapSize: 'xxl_micro', hGapSize: 'xxl_micro' }}
      />
      {data?.data.length ? (
        <>
          <Divider size="s" />
          <FlexContainer style={{ justifyContent: 'center' }}>
            <Button size="s" color="background" onClick={onMoreUserStatsBtnClick}>
              {t('homePage.topUsers.moreUserStats')}
            </Button>
          </FlexContainer>
        </>
      ) : null}
    </Section>
  )
}
