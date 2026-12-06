import { useRef } from 'react';
import { formThemeStyle } from '../forms/FormControls';
import './CommonTabs.css';

export interface CommonTab<T extends string> { id: T; label: string; disabled?: boolean }
interface CommonTabsProps<T extends string> { id: string; label: string; tabs: CommonTab<T>[]; value: T; onChange: (value: T) => void }

/** Content tabs only; this does not create a route-title or page tab bar. */
export const CommonTabs = <T extends string,>({ id, label, tabs, value, onChange }: CommonTabsProps<T>) => {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref} className="erp-common-tabs" style={formThemeStyle} role="tablist" aria-label={label}>
    {tabs.map(tab => <button key={tab.id} id={`${id}-${tab.id}-tab`} type="button" role="tab" disabled={tab.disabled}
      aria-selected={value === tab.id} aria-controls={`${id}-${tab.id}-panel`} tabIndex={value === tab.id ? 0 : -1}
      onClick={() => onChange(tab.id)} onKeyDown={event => {
        const enabled = tabs.filter(item => !item.disabled);
        const index = enabled.findIndex(item => item.id === tab.id);
        const next = event.key === 'ArrowRight' ? enabled[(index + 1) % enabled.length]
          : event.key === 'ArrowLeft' ? enabled[(index + enabled.length - 1) % enabled.length]
          : event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1) : undefined;
        if (!next) return;
        event.preventDefault(); onChange(next.id);
        ref.current?.querySelector<HTMLButtonElement>(`[id="${id}-${next.id}-tab"]`)?.focus();
      }}>{tab.label}</button>)}
  </div>;
};
