import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Chip,
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import SaveIcon from '@mui/icons-material/Save';
import SecurityIcon from '@mui/icons-material/Security';

export const SettingsPage: React.FC = () => {
  const [savedNotification, setSavedNotification] = useState(false);

  const [companyName, setCompanyName] = useState('Tea Time Trading LLC');
  const [taxRate, setTaxRate] = useState('5.0');
  const [autoReorder, setAutoReorder] = useState(true);
  const [driveThruAlertMinutes, setDriveThruAlertMinutes] = useState('3.0');
  const [commissaryLeadDays, setCommissaryLeadDays] = useState('2');

  const handleSave = () => {
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  return (
    <Box sx={{ pb: 4, maxWidth: 900 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              ERP Enterprise Configuration
            </Typography>
            <Chip
              label="HQ Governance"
              size="small"
              sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            System-wide operational parameters governing all 42 outlets and central commissaries.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700, '&:hover': { bgcolor: '#B91C1C' } }}
        >
          Save Changes
        </Button>
      </Box>

      {savedNotification && (
        <Alert severity="success" sx={{ mb: 3 }}>
          ERP parameters updated successfully across 42 active branch terminals.
        </Alert>
      )}

      {/* Settings Sections */}
      <Card sx={{ bgcolor: '#FFFFFF', mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
            F&B Taxation & Legal Corporate Entity
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', mb: 2.5 }}>
            Federal Tax Authority (FTA) regulatory compliance settings.
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField
              label="Corporate Entity Registered Name"
              size="small"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <TextField
              label="Standard VAT Rate (%)"
              size="small"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              helperText="UAE FTA Standard 5.0% VAT applied on customer bills"
            />
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ bgcolor: '#FFFFFF', mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
            Supply Chain Automation & Thresholds
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', mb: 2.5 }}>
            Automated commissary transfers and emergency replenishment protocols.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={autoReorder}
                  onChange={(e) => setAutoReorder(e.target.checked)}
                  color="error"
                />
              }
              label={
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F172A' }}>
                    Auto-Generate Commissary Replenishment Transfers
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: '#64748B' }}>
                    Automatically create transfer manifest from Al Quoz commissary when outlet stocks drop below 2 days of consumption.
                  </Typography>
                </Box>
              }
            />

            <Divider />

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, pt: 1 }}>
              <TextField
                label="Drive-Thru Delay Escalation Alert (Minutes)"
                size="small"
                value={driveThruAlertMinutes}
                onChange={(e) => setDriveThruAlertMinutes(e.target.value)}
                helperText="Flags alert in ERP when vehicle ticket exceeds this threshold"
              />
              <TextField
                label="Commissary Dispatch Lead Time (Days)"
                size="small"
                value={commissaryLeadDays}
                onChange={(e) => setCommissaryLeadDays(e.target.value)}
                helperText="Standard buffer for refrigerated dairy and frozen parotta deliveries"
              />
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
