import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { TabsContext, getPanelId, getTabId, useTabsContext } from './TabsContext'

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

type ListProps = {
  label: string
  children: ReactNode
}

export function List({ label, children }: ListProps) {
  useTabsContext('Tabs.List')
  const listRef = useRef<HTMLDivElement>(null)

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [],
    )
    const currentIndex = tabs.findIndex((tab) => tab === document.activeElement)
    if (currentIndex === -1) return

    let nextIndex: number
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    tabs[nextIndex].focus()
    tabs[nextIndex].click()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className="tab-list"
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  )
}

type TabProps = {
  value: string
  disabled?: boolean
  children: ReactNode
}

export function Tab({ value, disabled = false, children }: TabProps) {
  const { activeValue, setActiveValue, baseId } = useTabsContext('Tabs.Tab')
  const isSelected = value === activeValue

  return (
    <button
      type="button"
      role="tab"
      id={getTabId(baseId, value)}
      aria-selected={isSelected}
      aria-controls={getPanelId(baseId, value)}
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled}
      className="tab"
      onClick={() => setActiveValue(value)}
    >
      {children}
    </button>
  )
}

type PanelProps = {
  value: string
  children: ReactNode
}

export function Panel({ value, children }: PanelProps) {
  const { activeValue, baseId } = useTabsContext('Tabs.Panel')

  return (
    <div
      role="tabpanel"
      id={getPanelId(baseId, value)}
      aria-labelledby={getTabId(baseId, value)}
      hidden={value !== activeValue}
      tabIndex={0}
      className="tab-panel"
    >
      {children}
    </div>
  )
}
