import {
  AppDivider,
  AppButton,
  AppButtonGroup,
  AppSegment,
} from 'client/ui-building-blocks'

const ButtonPreview = () => {
  return (
    <>
      <AppSegment headerText="Variants" headerSize="S4">
        <AppButtonGroup>
          <AppButton text="Filled" variant="filled" />
          <AppButton text="Outlined" variant="outlined" />
          <AppButton text="Blank" variant="blank" />
          <AppButton text="Warning" variant="warning" />
          <AppButton text="Dark" variant="dark" />
        </AppButtonGroup>
      </AppSegment>
      <AppSegment headerText="Disabled" headerSize="S4">
        <AppButtonGroup>
          <AppButton text="Filled" variant="filled" disabled />
          <AppButton text="Outlined" variant="outlined" disabled />
          <AppButton text="Blank" variant="blank" disabled />
          <AppButton text="Warning" variant="warning" disabled />
          <AppButton text="Dark" variant="dark" disabled />
        </AppButtonGroup>
      </AppSegment>
      <AppSegment headerText="Loading" headerSize="S4">
        <AppButton text="Fetch" loading />
      </AppSegment>
      <AppSegment headerText="Sizes" headerSize="S4">
        <AppButtonGroup>
          <AppButton text="Size 1" size="S1" />
          <AppButton text="Size 2" size="S2" />
          <AppButton text="Size 3" size="S3" />
          <AppButton text="Size 4" size="S4" />
        </AppButtonGroup>
        <AppDivider />
        <AppButton text="Full width" fullWidth />
      </AppSegment>
      <AppSegment headerText="Alignment" headerSize="S4">
        <AppButton text="Left aligned" />
        <AppDivider />
        <AppButton text="Centered" centered />
        <AppDivider />
        <AppButton text="Text left aligned" fullWidth textLeftAligned />
      </AppSegment>
      <AppSegment headerText="Icon" headerSize="S4">
        <AppButtonGroup>
          <AppButton text="Approved" iconName="checked" />
          <AppButton text="Share" iconName="share" variant="outlined" />
          <AppButton iconName="forward" variant="blank" />
        </AppButtonGroup>
      </AppSegment>
      <AppSegment headerText="Link" headerSize="S4">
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
