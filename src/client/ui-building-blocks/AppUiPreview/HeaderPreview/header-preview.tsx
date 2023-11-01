import { AppHeader, AppSegment } from 'client/ui-building-blocks'

const HeaderPreview = () => {
  return (
    <>
      <AppSegment headerText="Size" headerMarginBottom="small">
        <AppHeader text="Small header" size="small" marginBottom="small" centered />
        <AppHeader text="Medium header" size="medium" marginBottom="small" centered />
        <AppHeader text="Large header" size="large" marginBottom="small" centered />
        <AppHeader
          text="Extra large header"
          size="xlarge"
          marginBottom="small"
          centered
        />
      </AppSegment>
      <AppSegment headerText="With icon" headerMarginBottom="small">
        <AppHeader
          text="Small header with icon"
          size="small"
          iconName="checked"
          marginBottom="small"
          centered
        />
        <AppHeader
          text="Medium header with icon"
          size="medium"
          iconName="checked"
          marginBottom="small"
          centered
        />
        <AppHeader
          text="Large header with icon"
          size="large"
          iconName="checked"
          marginBottom="small"
          centered
        />
        <AppHeader
          text="Extra large header with icon"
          size="xlarge"
          iconName="checked"
          marginBottom="small"
          centered
        />
      </AppSegment>
    </>
  )
}

export default HeaderPreview
