import { AppButton, AppGroup, AppSegment } from 'client/ui-building-blocks'

const GroupPreview = () => {
  return (
    <>
      <AppSegment headerText="Horizontal">
        <AppGroup>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Centered">
        <AppGroup centered>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Vertical">
        <AppGroup verticalOnMobile>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
    </>
  )
}

export default GroupPreview
