import { Header } from 'client/semantic-imports'
import { APP_ICONS, AppIconName } from 'client/utils'
import { AppParagraph, AppIcon } from 'client/ui-building-blocks'

type AppHeaderProps = {
  text: string
  iconName?: AppIconName
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
}

const AppHeader = (props: AppHeaderProps) => {
  const { text, iconName, centered = false, underlined = false, inverted = false } = props

  return (
    <Header
      icon={iconName && <AppIcon name={APP_ICONS[iconName]} />}
      content={
        <AppParagraph
          text={text}
          centered={centered}
          underlined={underlined}
          inverted={inverted}
        />
      }
    />
  )
}

export default AppHeader
