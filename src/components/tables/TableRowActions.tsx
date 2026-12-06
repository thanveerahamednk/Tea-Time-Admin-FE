import { useId, useState } from 'react';
import { IconButton, Menu, MenuItem } from '@mui/material';
import { MoreVertical } from 'lucide-react';

export interface TableAction { label: string; onClick: () => void; disabled?: boolean }
export const TableRowActions = ({ label, actions }: { label: string; actions: TableAction[] }) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const id = useId();
  return <>
    <IconButton size="small" aria-label={`Actions for ${label}`} aria-haspopup="menu" aria-expanded={Boolean(anchor)} aria-controls={anchor ? id : undefined} onClick={event => setAnchor(event.currentTarget)}><MoreVertical size={16} /></IconButton>
    <Menu id={id} anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
      {actions.map(action => <MenuItem key={action.label} disabled={action.disabled} sx={{ fontSize: 12 }} onClick={() => { setAnchor(null); action.onClick(); }}>{action.label}</MenuItem>)}
    </Menu>
  </>;
};
