import { AppButton, AppDivider, AppGroup, AppSegment } from 'client/ui-building-blocks'

const GroupPreview = () => {
  return (
    <>
      <AppSegment headerText="Horizontal" headerMarginBottom="small">
        <AppGroup>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Vertical" headerMarginBottom="small">
        <AppGroup alignment="vertical">
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Horizontal and centered" headerMarginBottom="small">
        <AppGroup centered>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
        <AppDivider />
      </AppSegment>
      <AppSegment headerText="Vertical and centered" headerMarginBottom="small">
        <AppGroup alignment="vertical" centered>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
        <AppDivider />
      </AppSegment>
      <AppSegment headerText="Horizontal and full width" headerMarginBottom="small">
        <AppGroup fullWidth>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Vertical and full width" headerMarginBottom="small">
        <AppGroup alignment="vertical" fullWidth>
          <AppButton text="Button 1" />
          <AppButton text="Button 2" />
          <AppButton text="Button 3" />
        </AppGroup>
      </AppSegment>
    </>
  )
}

export default GroupPreview
