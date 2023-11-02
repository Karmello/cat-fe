import {
  AppSegment,
  AppMessageBox,
  AppHeader,
  AppImage,
  AppDivider,
} from 'client/ui-building-blocks'

import { getAssetUrl } from 'client/services'

const MessageBoxPreview = () => {
  return (
    <>
      <AppSegment headerText="Basic" headerMarginBottom="small">
        <AppMessageBox
          paragraphs={['This is a simple message box with a single paragraph.']}
        />
      </AppSegment>
      <AppSegment headerText="Complex" headerMarginBottom="small">
        <AppMessageBox
          headerNode={<AppHeader text="Message box header" />}
          paragraphs={['- paragraph 1', '- paragraph 2', '- paragraph 3']}
        />
      </AppSegment>
      <AppSegment headerText="With an image" headerMarginBottom="small">
        <AppMessageBox
          headerNode={<AppHeader text="Message box header" />}
          paragraphs={['- paragraph 1', '- paragraph 2', '- paragraph 3']}
          imgNode={
            <AppImage src={getAssetUrl('logo.png')} width="250px" height="260px" />
          }
        />
      </AppSegment>
      <AppSegment headerText="Size" headerMarginBottom="small">
        <AppMessageBox size="small" paragraphs={['This is a small message box.']} />
        <AppDivider size="small" />
        <AppMessageBox size="large" paragraphs={['This is a large message box.']} />
      </AppSegment>
    </>
  )
}

export default MessageBoxPreview
