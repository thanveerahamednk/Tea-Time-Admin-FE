import type { CSSProperties, ReactNode } from 'react';
import { formThemeStyle } from '../forms/FormControls';
import './listing.css';

interface ListingPageProps { label: string; className?: string; style?: CSSProperties; children: ReactNode }

/** Unframed listing body; the app shell owns its viewport height and outer gutters. */
export const ListingPage = ({ label, className = '', style, children }: ListingPageProps) => (
  <section className={`erp-listing-page ${className}`} aria-label={label} style={{ ...formThemeStyle, ...style }}>{children}</section>
);
