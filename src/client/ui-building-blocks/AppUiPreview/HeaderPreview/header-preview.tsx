import { AppHeader } from 'client/ui-building-blocks'

const HeaderPreview = () => {
  return (
    <>
      <AppHeader text="Default" size="S4" dividing marginBottom />
      <AppHeader text="This is size 1 header" size="S1" marginBottom="S1" centered />
      <AppHeader text="This is size 2 header" size="S2" marginBottom="S1" centered />
      <AppHeader text="This is size 3 header" size="S3" marginBottom="S1" centered />
      <AppHeader text="This is size 4 header" size="S4" marginBottom="S1" centered />
      <AppHeader text="This is size 5 header" size="S5" marginBottom="S1" centered />
      <AppHeader text="This is size 6 header" size="S6" marginBottom="S1" centered />
      <AppHeader text="This is size 7 header" size="S7" marginBottom="S4" centered />

      <AppHeader text="With icon" size="S4" dividing marginBottom />
      <AppHeader
        text="This is size 1 header with icon"
        size="S1"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 2 header with icon"
        size="S2"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 3 header with icon"
        size="S3"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 4 header with icon"
        size="S4"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 5 header with icon"
        size="S5"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 6 header with icon"
        size="S6"
        iconName="checked"
        marginBottom="S1"
        centered
      />
      <AppHeader
        text="This is size 7 header with icon"
        size="S7"
        iconName="checked"
        marginBottom="S4"
        centered
      />
    </>
  )
}

export default HeaderPreview
