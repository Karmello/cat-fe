import { ArrayElement } from 'mongodb'
import { Avatar, FlexContainer, FlexItem, Heading, Paragraph } from '@karmello/ui-bb'

import { TGetTopUsersData } from 'client/api/useGetTopUsers/useGetTopUsers'
import { useEnvContext } from 'client/hooks'
import { getUserAvatarUrl } from 'client/services'

export type UserStat = ArrayElement<TGetTopUsersData['data']>

type RowProps = {
  _id: string
  username: string
  secondaryText: string
}

export const BestRow = ({ _id, username, secondaryText }: RowProps) => {
  const { awsBucketUrl } = useEnvContext()

  return (
    <FlexContainer style={{ alignItems: 'center' }} hGapSize="xs">
      <FlexItem>
        <Avatar size="m" src={getUserAvatarUrl(awsBucketUrl, _id)} />
      </FlexItem>
      <FlexItem>
        <Heading>{username}</Heading>
        <Paragraph size="s">{secondaryText}</Paragraph>
      </FlexItem>
    </FlexContainer>
  )
}
