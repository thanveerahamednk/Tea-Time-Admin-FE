import type { ReactNode } from 'react';

export const ListingCard = ({ title, icon, headerActions, children, footer }: {
  title: string; icon: ReactNode; headerActions?: ReactNode; children: ReactNode; footer?: ReactNode;
}) => <article className="erp-listing-card" aria-label={title}>
  <header className="erp-listing-card-header"><div className="erp-listing-card-heading"><span className="erp-listing-card-icon" aria-hidden="true">{icon}</span><h2>{title}</h2></div>{headerActions}</header>
  {children}{footer && <footer className="erp-listing-card-footer">{footer}</footer>}
</article>;
