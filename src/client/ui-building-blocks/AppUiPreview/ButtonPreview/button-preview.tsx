import { AppDivider, AppButton, AppGroup, AppSegment } from 'client/ui-building-blocks'

const ButtonPreview = () => {
  return (
    <>
      <AppSegment headerText="Variants">
        <AppGroup>
          <AppButton text="Filled" variant="filled" />
          <AppButton text="Outlined" variant="outlined" />
          <AppButton text="Blank" variant="blank" />
          <AppButton text="Warning" variant="warning" />
          <AppButton text="Dark" variant="dark" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Disabled">
        <AppGroup>
          <AppButton text="Filled" variant="filled" disabled />
          <AppButton text="Outlined" variant="outlined" disabled />
          <AppButton text="Blank" variant="blank" disabled />
          <AppButton text="Warning" variant="warning" disabled />
          <AppButton text="Dark" variant="dark" disabled />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Loading">
        <AppButton text="Fetch" loading />
      </AppSegment>
      <AppSegment headerText="Sizes">
        <AppGroup>
          <AppButton text="Small" size="small" />
          <AppButton text="Medium" size="medium" />
          <AppButton text="Large" size="large" />
        </AppGroup>
        <AppDivider />
        <AppButton text="Full width" fullWidth />
      </AppSegment>
      <AppSegment headerText="Alignment">
        <AppButton text="Left aligned" />
        <AppDivider />
        <AppButton text="Centered" centered />
        <AppDivider />
        <AppButton text="Text left aligned" fullWidth textLeftAligned />
      </AppSegment>
      <AppSegment headerText="Icon">
        <AppGroup>
          <AppButton text="Approved" iconName="checked" />
          <AppButton text="Share" iconName="share" variant="outlined" />
          <AppButton iconName="forward" variant="blank" />
        </AppGroup>
      </AppSegment>
      <AppSegment headerText="Link">
        <AppButton
          text="Google"
          variant="outlined"
          iconName="search"
          href="https://google.com"
        />
      </AppSegment>
    </>
  )
}

export default ButtonPreview
