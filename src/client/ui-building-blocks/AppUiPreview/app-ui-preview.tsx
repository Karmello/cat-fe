import { useState } from 'react'

import {
  AppDivider,
  AppHeader,
  AppParagraph,
  AppSegment,
  AppFluidMenu,
} from 'client/ui-building-blocks'

import ButtonPreview from './ButtonPreview/button-preview'
import ChipPreview from './ChipPreview/chip-preview'
import IconsPreview from './IconsPreview/icons-preview'
import HeaderPreview from './HeaderPreview/header-preview'
import ParagraphPreview from './ParagraphPreview/paragraph-preview'
import GroupPreview from './GroupPreview/group-preview'
import FormPreview from './FormPreview/form-preview'

import styles from './app-ui-preview.module.scss'

const AppUiPreview = () => {
  const [fluidMenuTabIndex, setFluidMenuTabIndex] = useState<number>(0)

  const onFluidMenuTabClick = (i: number): boolean => {
    setFluidMenuTabIndex(i)
    return true
  }

  return (
    <div className={styles.appUiPreview}>
      <AppDivider size="large" />
      <AppSegment width="large" centered>
        <>
          <AppHeader
            text="UI Building Blocks"
            size="large"
            dividing
            marginBottom
            iconName="settings"
          />
          <AppParagraph
            text="UI wrapper components around Semantic UI React to create a bridge between application components and external UI framework and thus keep all UI logic in a separated place."
            marginBottom="large"
          />
          <AppFluidMenu
            menuItems={[
              { label: 'Button', onClick: onFluidMenuTabClick },
              { label: 'Chip', onClick: onFluidMenuTabClick },
              { label: 'Icons', onClick: onFluidMenuTabClick },
              { label: 'Header', onClick: onFluidMenuTabClick },
              { label: 'Paragraph', onClick: onFluidMenuTabClick },
              { label: 'Group', onClick: onFluidMenuTabClick },
              { label: 'Form', onClick: onFluidMenuTabClick },
            ]}
            defaultItemIndex={fluidMenuTabIndex}
          >
            <div>
              <ButtonPreview />
            </div>
            <div>
              <ChipPreview />
            </div>
            <div>
              <IconsPreview />
            </div>
            <div>
              <HeaderPreview />
            </div>
            <div>
              <ParagraphPreview />
            </div>
            <div>
              <GroupPreview />
            </div>
            <div>
              <FormPreview />
            </div>
          </AppFluidMenu>
        </>
      </AppSegment>
    </div>
  )
}

export default AppUiPreview
