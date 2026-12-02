import { useState, type ReactNode } from 'react'

type TabItem = {
  id: string
  label: string
  content: ReactNode
}

type ConfigTabsProps = {
  items: TabItem[]
  defaultId?: string
}

export function ConfigTabs({ items, defaultId }: ConfigTabsProps) {
  const [activeId, setActiveId] = useState(defaultId ?? items[0]?.id)
  const activeItem = items.find((item) => item.id === activeId)

  return (
    <div className="tabs">
      <div className="tab-list">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="tab"
            aria-pressed={item.id === activeId}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="tab-panel">{activeItem?.content}</div>
    </div>
  )
}
