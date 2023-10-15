import { Header } from 'client/semantic-imports'
import { APP_ICONS, AppIconName } from 'client/utils'
import { AppParagraph, AppIcon } from 'client/ui-building-blocks'

type AppHeaderProps = {
  text: string
  iconName?: AppIconName
  inverted?: boolean
}

const AppHeader = (props: AppHeaderProps) => {
  const { text, iconName, inverted = false } = props

  return (
    <Header
      icon={<AppIcon name={APP_ICONS[iconName]} />}
      content={<AppParagraph text={text} inverted={inverted} />}
    />
  )
}

export default AppHeader
