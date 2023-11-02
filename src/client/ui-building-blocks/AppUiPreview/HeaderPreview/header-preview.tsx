import { AppHeader, AppSegment } from 'client/ui-building-blocks'
import { Theme } from 'client/utils'

type Props = {
  theme: Theme
}

const HeaderPreview = ({ theme }: Props) => {
  return (
    <>
      <AppSegment headerText="Size" headerMarginBottom="small">
        <AppHeader text="Small header" size="small" marginBottom="xsmall" centered />
        <AppHeader text="Medium header" size="medium" marginBottom="xsmall" centered />
        <AppHeader text="Large header" size="large" marginBottom="xsmall" centered />
        <AppHeader text="Extra large header" size="xlarge" centered />
      </AppSegment>
      <AppSegment headerText="With icon" headerMarginBottom="small">
        <AppHeader
          text="Small header with icon"
          size="small"
          iconName="checked"
          marginBottom="xsmall"
          centered
        />
        <AppHeader
          text="Medium header with icon"
          size="medium"
          iconName="checked"
          marginBottom="xsmall"
          centered
        />
        <AppHeader
          text="Large header with icon"
          size="large"
          iconName="checked"
          marginBottom="xsmall"
          centered
        />
        <AppHeader
          text="Extra large header with icon"
          size="xlarge"
          iconName="checked"
          centered
        />
      </AppSegment>
      <AppSegment headerText="Loading" headerMarginBottom="small">
        <AppHeader
          text="Header text"
          loading
          size="small"
          marginBottom="xsmall"
          theme={theme}
        />
        <AppHeader
          text="Header text"
          loading
          size="medium"
          marginBottom="xsmall"
          theme={theme}
        />
        <AppHeader
          text="Header text"
          loading
          size="large"
          marginBottom="xsmall"
          theme={theme}
        />
        <AppHeader text="Header text" loading size="xlarge" theme={theme} />
      </AppSegment>
    </>
  )
}

export default HeaderPreview
