import { createContext, use } from 'react'

type TabsContextValue = {
  activeValue: string
  setActiveValue: (value: string) => void
  baseId: string
}

export const TabsContext = createContext<TabsContextValue | null>(null)

export function useTabsContext(componentName: string) {
  const context = use(TabsContext)
  if (!context) {
    throw new Error(`<${componentName}> must be used inside <Tabs.Root>`)
  }
  return context
}

export const getTabId = (baseId: string, value: string) => `${baseId}-tab-${value}`
export const getPanelId = (baseId: string, value: string) => `${baseId}-panel-${value}`
