"use client";

import { useId, useState } from "react";

export type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: TabItem[];
  label: string;
  defaultValue?: string;
};

export function Tabs({ tabs, label, defaultValue }: TabsProps) {
  const id = useId();
  const [selected, setSelected] = useState(defaultValue ?? tabs[0]?.id ?? "");

  function selectByOffset(currentIndex: number, offset: number) {
    if (tabs.length === 0) return;
    const nextIndex = (currentIndex + offset + tabs.length) % tabs.length;
    const next = tabs[nextIndex];
    if (next) setSelected(next.id);
  }

  const activeTab = tabs.find((tab) => tab.id === selected) ?? tabs[0];

  return (
    <div>
      <div aria-label={label} className="flex gap-1 overflow-x-auto border-b border-border" role="tablist">
        {tabs.map((tab, index) => (
          <button
            aria-controls={`${id}-panel-${tab.id}`}
            aria-selected={tab.id === activeTab?.id}
            className={`min-h-11 shrink-0 border-b-2 px-3 text-sm font-semibold transition-colors ${tab.id === activeTab?.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
            id={`${id}-tab-${tab.id}`}
            key={tab.id}
            onClick={() => setSelected(tab.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                selectByOffset(index, 1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                selectByOffset(index, -1);
              }
            }}
            role="tab"
            tabIndex={tab.id === activeTab?.id ? 0 : -1}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab ? (
        <div
          aria-labelledby={`${id}-tab-${activeTab.id}`}
          className="py-4"
          id={`${id}-panel-${activeTab.id}`}
          role="tabpanel"
          tabIndex={0}
        >
          {activeTab.content}
        </div>
      ) : null}
    </div>
  );
}
