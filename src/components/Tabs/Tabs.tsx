import { useId, useState, type ReactNode } from 'react'
import { TabsContext } from './TabsContext'

type RootProps = {
  defaultValue: string
  children: ReactNode
}

export function Root({ defaultValue, children }: RootProps) {
  const [activeValue, setActiveValue] = useState(defaultValue)
  const baseId = useId()

  return (
    <TabsContext value={{ activeValue, setActiveValue, baseId }}>
      <div className="tabs">{children}</div>
    </TabsContext>
  )
}
