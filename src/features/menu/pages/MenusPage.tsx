import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Divider,
} from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useErpStore } from '../../../stores/useErpStore';

export const MenusPage: React.FC = () => {
  const navigate = useNavigate();
  const { menuItems } = useErpStore();

  const categories = [
    {
      name: 'Signature Karak & Teas',
      arName: 'شاي كرك مميز وشاي دم',
      desc: 'Authentic slow-simmered Karak, Royal Saffron Zafrani, and Cardamom Dum Chai.',
      itemCount: menuItems.filter((m) => m.category === 'Signature Karak & Teas').length,
      marginAvg: '75.2%',
      dailyVolume: '36,450 cups',
      icon: <LocalCafeIcon sx={{ color: '#DC2626', fontSize: 28 }} />,
      color: '#DC2626',
    },
    {
      name: 'Specialty Hot Teas',
      arName: 'شاي سليماني وشاي أعشاب',
      desc: 'Sulaimani Mint Tea, Adani Spiced Chai, and Fresh Ginger Lemon Infusions.',
      itemCount: menuItems.filter((m) => m.category === 'Specialty Hot Teas').length,
      marginAvg: '82.3%',
      dailyVolume: '9,500 cups',
      icon: <LocalCafeIcon sx={{ color: '#EA580C', fontSize: 28 }} />,
      color: '#EA580C',
    },
    {
      name: 'Iced Brews & Boba',
      arName: 'كرك مثلج وبوبا شاي',
      desc: 'Signature Chilled Karak Frappé with brown sugar tapioca pearls & milk tea.',
      itemCount: menuItems.filter((m) => m.category === 'Iced Brews & Refreshers').length,
      marginAvg: '77.1%',
      dailyVolume: '4,200 cups',
      icon: <RestaurantMenuIcon sx={{ color: '#0284C7', fontSize: 28 }} />,
      color: '#0284C7',
    },
    {
      name: 'Fresh Parottas & Rolls',
      arName: 'لفائف بروتا طازجة',
      desc: 'Egg & Cheese Malabar Parotta, Chicken Oman Chips crispy rolls.',
      itemCount: menuItems.filter((m) => m.category === 'Fresh Parottas & Rolls').length,
      marginAvg: '70.7%',
      dailyVolume: '15,500 rolls',
      icon: <FastfoodIcon sx={{ color: '#16A34A', fontSize: 28 }} />,
      color: '#16A34A',
    },
    {
      name: 'Club Sandwiches',
      arName: 'كلوب ساندويتش تي تايم',
      desc: 'Triple-decker Tea Time Special Club with fries & signature dipping sauce.',
      itemCount: menuItems.filter((m) => m.category === 'Club Sandwiches').length,
      marginAvg: '70.0%',
      dailyVolume: '5,400 orders',
      icon: <FastfoodIcon sx={{ color: '#D97706', fontSize: 28 }} />,
      color: '#D97706',
    },
    {
      name: 'Pastries & Samosas',
      arName: 'سمبوسة ومخبوزات بن مسكا',
      desc: 'Crispy Punjabi Potato Samosas and warm Bun Maska with butter & fruit jam.',
      itemCount: menuItems.filter((m) => m.category === 'Pastries & Samosas').length,
      marginAvg: '76.5%',
      dailyVolume: '11,800 pieces',
      icon: <BakeryDiningIcon sx={{ color: '#7C3AED', fontSize: 28 }} />,
      color: '#7C3AED',
    },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Menus & Category Engineering
            </Typography>
            <Chip
              label={`${categories.length} Core Menu Lines`}
              size="small"
              sx={{ bgcolor: '#DC2626', color: '#FFFFFF', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Standardized F&B recipe menus served consistently across all 42 Tea Time locations.
          </Typography>
        </Box>

        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate('/products')}
          sx={{ bgcolor: '#0F172A', color: '#FFFFFF', fontWeight: 700 }}
        >
          View All Products Catalog
        </Button>
      </Box>

      {/* Menu Categories Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 2.5,
        }}
      >
        {categories.map((cat) => (
          <Card
            key={cat.name}
            sx={{
              bgcolor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.15s, border-color 0.15s',
              '&:hover': { borderColor: cat.color, transform: 'translateY(-2px)' },
            }}
          >
            <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: '#F8FAFC', borderRadius: 2, border: '1px solid #E2E8F0' }}>
                  {cat.icon}
                </Box>
                <Chip
                  label={cat.marginAvg}
                  size="small"
                  sx={{
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    bgcolor: '#F0FDF4',
                    color: '#16A34A',
                  }}
                />
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 800, color: '#0F172A', mb: 0.5 }}>
                {cat.name}
              </Typography>
              <Typography sx={{ color: '#64748B', fontSize: '0.8125rem', fontFamily: 'serif', mb: 1 }}>
                {cat.arName}
              </Typography>
              <Typography sx={{ color: '#475569', fontSize: '0.84375rem', lineHeight: 1.5, flexGrow: 1, mb: 2.5 }}>
                {cat.desc}
              </Typography>

              <Divider sx={{ my: 1.5 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#64748B', display: 'block' }}>Daily Network Sales</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#0F172A', fontSize: '0.875rem', fontFamily: 'monospace' }}>
                    {cat.dailyVolume}
                  </Typography>
                </Box>
                <Button
                  size="small"
                  onClick={() => navigate('/products')}
                  sx={{ color: cat.color, fontWeight: 700, fontSize: '0.78125rem' }}
                >
                  Configure Items →
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};
