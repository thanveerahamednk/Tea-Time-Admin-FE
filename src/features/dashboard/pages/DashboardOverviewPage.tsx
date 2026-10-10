import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  LinearProgress,
  Divider,
  FormControl,
  Select,
  MenuItem,
  Tooltip,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import SpeedIcon from '@mui/icons-material/Speed';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import { useNavigate } from 'react-router-dom';
import { useErpStore } from '../../../stores/useErpStore';

export const DashboardOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { outlets, orders, selectedOutletId, setSelectedOutletId, timeRange } = useErpStore();

  const isAll = selectedOutletId === 'ALL';
  const filteredOutlets = isAll
    ? outlets
    : outlets.filter((o) => o.id === selectedOutletId);

  const selectedOutlet = isAll ? null : outlets.find((o) => o.id === selectedOutletId);

  // Compute aggregated metrics based on scope
  const totalRevenue = filteredOutlets.reduce((acc, o) => acc + o.dailyRevenue, 0);
  const totalTarget = filteredOutlets.reduce((acc, o) => acc + o.dailyTarget, 0);
  const totalOrders = filteredOutlets.reduce((acc, o) => acc + o.ordersCountToday, 0);
  const targetAchieved = Math.round((totalRevenue / (totalTarget || 1)) * 100);
  const activeOutletsCount = filteredOutlets.filter((o) => o.status !== 'OFFLINE').length;
  const avgBrewTime = (
    filteredOutlets.reduce((acc, o) => acc + o.averageBrewTimeMinutes, 0) /
    (filteredOutlets.length || 1)
  ).toFixed(1);

  // Top performing branches
  const sortedOutlets = [...filteredOutlets].sort((a, b) => b.dailyRevenue - a.dailyRevenue);
  const topBranches = sortedOutlets.slice(0, 5);

  return (
    <Box sx={{ pb: 4 }}>
      {/* Sticky Top Section: Outlet Filter stays pinned during scrolling */}
      <Box
        sx={{
          position: 'sticky',
          top: 64, // Pinned directly below the 64px persistent AppBar
          zIndex: 20,
          bgcolor: '#F8FAFC',
          pt: 1,
          pb: 1.5,
          mb: 2.5,
          borderBottom: '1px solid rgba(226, 232, 240, 0.9)',
          boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        }}
      >
        {/* Outlet Filter Toolbar */}
        <Card
          sx={{
            bgcolor: '#FFFFFF',
            px: 2,
            py: 1.25,
            border: '1px solid #E2E8F0',
            borderRadius: 2,
            boxShadow: 'none',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              flexWrap: 'wrap',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#DC2626' }}>
              <StorefrontIcon fontSize="small" />
              <Typography sx={{ fontWeight: 700, fontSize: '0.8125rem', color: '#0F172A', whiteSpace: 'nowrap' }}>
                Outlet Filter:
              </Typography>
            </Box>

            <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 300, md: 360 } }}>
              <Select
                value={selectedOutletId}
                onChange={(e) => setSelectedOutletId(e.target.value)}
                displayEmpty
                sx={{
                  bgcolor: '#F8FAFC',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  borderRadius: 1.5,
                  height: 36,
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#CBD5E1',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#DC2626',
                  },
                }}
              >
                <MenuItem value="ALL" sx={{ fontWeight: 700, color: '#DC2626', fontSize: '0.8125rem' }}>
                  🌐 All Outlets (42 Branches · Consolidated GCC Network)
                </MenuItem>
                <Divider sx={{ my: 0.5 }} />
                {outlets.map((outlet) => (
                  <MenuItem key={outlet.id} value={outlet.id} sx={{ fontSize: '0.8125rem' }}>
                    {outlet.name} ({outlet.code}) — {outlet.city}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedOutletId !== 'ALL' && (
              <Button
                size="small"
                variant="outlined"
                onClick={() => setSelectedOutletId('ALL')}
                sx={{
                  borderColor: '#E2E8F0',
                  color: '#DC2626',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'none',
                  py: 0.4,
                  '&:hover': { bgcolor: '#FEF2F2', borderColor: '#DC2626' },
                }}
              >
                Reset to All 42 Outlets
              </Button>
            )}
          </Box>
        </Card>
      </Box>

      {/* Row 1: Top 4 Small Cards in One Row (Gross Revenue, Total Teas Orders, Network Status, Avg Ticket Speed) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Small Card 1: Gross Revenue */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.71875rem' }}>
                GROSS REVENUE ({timeRange})
              </Typography>
              <Box sx={{ p: 0.6, bgcolor: '#FEF2F2', borderRadius: 1.2, color: '#DC2626', display: 'flex' }}>
                <TrendingUpIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace', lineHeight: 1.2 }}>
              AED {totalRevenue.toLocaleString()}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
              <Typography sx={{ color: '#16A34A', fontSize: '0.71875rem', fontWeight: 700 }}>
                +{targetAchieved}% vs Target
              </Typography>
              <Typography sx={{ color: '#94A3B8', fontSize: '0.6875rem' }}>· Target: AED {totalTarget.toLocaleString()}</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={Math.min(targetAchieved, 100)}
              sx={{
                mt: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: '#F1F5F9',
                '& .MuiLinearProgress-bar': { bgcolor: '#DC2626' },
              }}
            />
          </CardContent>
        </Card>

        {/* Small Card 2: Total Teas & Orders */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.71875rem' }}>
                TOTAL TEAS & ORDERS
              </Typography>
              <Box sx={{ p: 0.6, bgcolor: '#FFF7ED', borderRadius: 1.2, color: '#EA580C', display: 'flex' }}>
                <LocalCafeIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace', lineHeight: 1.2 }}>
              {totalOrders.toLocaleString()} Cups
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
              <Typography sx={{ color: '#16A34A', fontSize: '0.71875rem', fontWeight: 700 }}>
                +14.2% Peak Velocity
              </Typography>
              <Typography sx={{ color: '#94A3B8', fontSize: '0.6875rem' }}>· Karak 68%</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={68}
              sx={{
                mt: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: '#F1F5F9',
                '& .MuiLinearProgress-bar': { bgcolor: '#EA580C' },
              }}
            />
          </CardContent>
        </Card>

        {/* Small Card 3: Network Status */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.71875rem' }}>
                NETWORK STATUS
              </Typography>
              <Box sx={{ p: 0.6, bgcolor: '#F0FDF4', borderRadius: 1.2, color: '#16A34A', display: 'flex' }}>
                <StorefrontIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace', lineHeight: 1.2 }}>
              {activeOutletsCount} / {filteredOutlets.length} Outlets
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
              <Typography sx={{ color: '#16A34A', fontSize: '0.71875rem', fontWeight: 700 }}>
                100% Operational
              </Typography>
              <Typography sx={{ color: '#94A3B8', fontSize: '0.6875rem' }}>· 8 at Peak Rush</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={100}
              sx={{
                mt: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: '#F1F5F9',
                '& .MuiLinearProgress-bar': { bgcolor: '#16A34A' },
              }}
            />
          </CardContent>
        </Card>

        {/* Small Card 4: Average Ticket Speed */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.71875rem' }}>
                AVRG TICKET SPEED
              </Typography>
              <Box sx={{ p: 0.6, bgcolor: '#F0F9FF', borderRadius: 1.2, color: '#0284C7', display: 'flex' }}>
                <SpeedIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
            <Typography sx={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', fontFamily: 'monospace', lineHeight: 1.2 }}>
              {avgBrewTime} Mins
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
              <Typography sx={{ color: '#16A34A', fontSize: '0.71875rem', fontWeight: 700 }}>
                -0.4m vs SLA (2.5m)
              </Typography>
              <Typography sx={{ color: '#94A3B8', fontSize: '0.6875rem' }}>· Drive-Thru: 1.8m</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={82}
              sx={{
                mt: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: '#F1F5F9',
                '& .MuiLinearProgress-bar': { bgcolor: '#0284C7' },
              }}
            />
          </CardContent>
        </Card>
      </Box>

      {/* Row 2: Branch Performance Leaderboard AND Menu Category Sales in Same Row */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
          gap: 2.5,
          mb: 3,
        }}
      >
        {/* Card A: Branch Performance Leaderboard */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2.5, display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', fontSize: '1.02rem' }}>
                  Branch Performance Leaderboard (Top 5)
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748B' }}>
                  Real-time gross revenue, fulfillment velocity, and daily target achievement
                </Typography>
              </Box>
              <Button
                size="small"
                onClick={() => navigate('/outlets')}
                sx={{ color: '#DC2626', fontWeight: 700, fontSize: '0.75rem', textTransform: 'none' }}
              >
                All 42 Outlets →
              </Button>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, flexGrow: 1 }}>
              {topBranches.map((branch, idx) => {
                const percent = Math.round((branch.dailyRevenue / branch.dailyTarget) * 100);
                return (
                  <Box
                    key={branch.id}
                    sx={{
                      p: 1.5,
                      borderRadius: 1.75,
                      bgcolor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      justifyContent: 'space-between',
                      gap: 1.25,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          bgcolor: idx === 0 ? '#DC2626' : idx === 1 ? '#EA580C' : '#0F172A',
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.78125rem',
                          flexShrink: 0,
                        }}
                      >
                        #{idx + 1}
                      </Box>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                          <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.875rem' }}>
                            {branch.name}
                          </Typography>
                          <Chip
                            label={branch.format}
                            size="small"
                            sx={{ height: 18, fontSize: '0.625rem', bgcolor: '#E2E8F0', color: '#334155' }}
                          />
                        </Box>
                        <Typography sx={{ color: '#64748B', fontSize: '0.75rem' }}>
                          {branch.city} · {branch.ordersCountToday} cups today
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ textAlign: { xs: 'left', sm: 'right' }, minWidth: 125 }}>
                      <Typography sx={{ fontWeight: 800, color: '#0F172A', fontSize: '0.96875rem', fontFamily: 'monospace' }}>
                        AED {branch.dailyRevenue.toLocaleString()}
                      </Typography>
                      <Typography sx={{ color: percent >= 100 ? '#16A34A' : '#EA580C', fontSize: '0.71875rem', fontWeight: 700 }}>
                        {percent}% of daily target
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>

        {/* Card B: Menu Category Sales in Same Row */}
        <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2.5, display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', fontSize: '1.02rem' }}>
                Menu Category Sales Mix
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748B' }}>
                Product category revenue contribution across all 40+ Tea Time outlets
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75, flexGrow: 1 }}>
              {[
                { name: 'Signature Karak & Teas', share: 58, revenue: 'AED 327,200', color: '#DC2626' },
                { name: 'Fresh Parottas & Rolls', share: 22, revenue: 'AED 124,100', color: '#EA580C' },
                { name: 'Club Sandwiches & Burgers', share: 11, revenue: 'AED 62,000', color: '#F59E0B' },
                { name: 'Iced Brews & Boba', share: 6, revenue: 'AED 33,800', color: '#0284C7' },
                { name: 'Pastries & Samosas', share: 3, revenue: 'AED 16,900', color: '#64748B' },
              ].map((item) => (
                <Box key={item.name}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.4 }}>
                    <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A' }}>
                      {item.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ color: '#64748B', fontSize: '0.71875rem' }}>
                        {item.revenue}
                      </Typography>
                      <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, fontFamily: 'monospace' }}>
                        {item.share}%
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.share}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: '#F1F5F9',
                      '& .MuiLinearProgress-bar': { bgcolor: item.color },
                    }}
                  />
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 1.75 }} />

            <Box sx={{ p: 1.25, bgcolor: '#FFFBEB', borderRadius: 1.75, border: '1px solid #FDE68A' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.25 }}>
                <WarningAmberIcon sx={{ color: '#D97706', fontSize: 16 }} />
                <Typography sx={{ color: '#92400E', fontWeight: 700, fontSize: '0.78125rem' }}>
                  Central Commissary Insight
                </Typography>
              </Box>
              <Typography sx={{ color: '#B45309', fontSize: '0.71875rem', lineHeight: 1.4 }}>
                Cardamom consumption increased +18% due to high evening demand across Dubai and Northern Emirates stores.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Row 3 (Last Row): Network Hourly Order Velocity Graph */}
      <Card sx={{ bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 2.5 }}>
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 1.5,
              mb: 2.5,
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <QueryStatsIcon sx={{ color: '#DC2626' }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>
                  Network Hourly Order Velocity (24h Real-Time Pattern)
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#64748B', mt: 0.25 }}>
                Consolidated tea dispensing volume across all active POS terminals and drive-thru lanes
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                label="Morning Rush: 07:30 - 09:30"
                size="small"
                sx={{ bgcolor: '#FFF7ED', color: '#EA580C', fontWeight: 700, fontSize: '0.71875rem' }}
              />
              <Chip
                label="Evening Peak: 18:30 - 23:00"
                size="small"
                sx={{ bgcolor: '#FEF2F2', color: '#DC2626', fontWeight: 700, fontSize: '0.71875rem' }}
              />
            </Box>
          </Box>

          {/* Styled Bar Graph Representation with Hour Slots */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: { xs: 1, sm: 2 },
              alignItems: 'end',
              height: 180,
              pt: 3,
              pb: 1,
              borderBottom: '1px solid #E2E8F0',
            }}
          >
            {[
              { hour: '06:00', orders: 1200, height: 28, tag: 'Breakfast' },
              { hour: '08:00', orders: 4100, height: 78, highlight: true, tag: 'Office Rush' },
              { hour: '10:00', orders: 2500, height: 48, tag: 'Midday' },
              { hour: '12:00', orders: 2200, height: 42, tag: 'Lunch' },
              { hour: '14:00', orders: 1900, height: 38, tag: 'Afternoon' },
              { hour: '16:00', orders: 2800, height: 54, tag: 'Teatime' },
              { hour: '18:00', orders: 4500, height: 86, highlight: true, tag: 'Evening Surge' },
              { hour: '20:00', orders: 5350, height: 100, highlight: true, tag: 'Global Peak' },
              { hour: '22:00', orders: 4800, height: 92, highlight: true, tag: 'Night Social' },
              { hour: '00:00', orders: 3100, height: 62, tag: 'Late Night' },
              { hour: '02:00', orders: 1600, height: 35, tag: 'Drive-Thru' },
              { hour: '04:00', orders: 850, height: 20, tag: 'Prep Phase' },
            ].map((slot) => (
              <Tooltip
                key={slot.hour}
                title={`${slot.hour} — ${slot.orders.toLocaleString()} cups brewed (${slot.tag})`}
                arrow
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                    cursor: 'pointer',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      color: slot.highlight ? '#DC2626' : '#64748B',
                      mb: 0.5,
                      fontFamily: 'monospace',
                    }}
                  >
                    {(slot.orders / 1000).toFixed(1)}k
                  </Typography>
                  <Box
                    sx={{
                      width: '100%',
                      height: `${slot.height}%`,
                      bgcolor: slot.highlight ? '#DC2626' : '#CBD5E1',
                      borderRadius: '5px 5px 0 0',
                      transition: 'all 0.25s ease-in-out',
                      '&:hover': {
                        bgcolor: '#EA580C',
                        transform: 'scaleY(1.04)',
                        transformOrigin: 'bottom',
                      },
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: '0.6875rem',
                      fontWeight: slot.highlight ? 700 : 500,
                      color: slot.highlight ? '#0F172A' : '#64748B',
                      mt: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {slot.hour}
                  </Typography>
                </Box>
              </Tooltip>
            ))}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 12, height: 12, bgcolor: '#DC2626', borderRadius: 0.5 }} />
                <Typography sx={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>
                  Peak Rush Velocity (&gt; 4k cups/h)
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box sx={{ width: 12, height: 12, bgcolor: '#CBD5E1', borderRadius: 0.5 }} />
                <Typography sx={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600 }}>
                  Standard Dispensing Flow
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ fontSize: '0.75rem', color: '#64748B', fontFamily: 'monospace' }}>
              Highest Velocity: <strong>20:00</strong> with 5,350 Karak & Special Teas
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
