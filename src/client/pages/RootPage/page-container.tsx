import React, { ReactNode } from 'react'

const PageContainer = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      minHeight: '70em',
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '8em 1em 8em 1em',
    }}
  >
    {children}
  </div>
)

export default PageContainer
