import React from 'react';
import { Box, Typography } from '@mui/material';

interface LogoProps {
  variant?: 'full' | 'compact' | 'horizontal' | 'restaurant';
  size?: 'small' | 'medium' | 'large';
  lightMode?: boolean;
}

export const TeaTimeLogo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'medium',
  lightMode = false,
}) => {
  const getScale = () => {
    switch (size) {
      case 'small':
        return 0.65;
      case 'large':
        return 1.3;
      case 'medium':
      default:
        return 1;
    }
  };

  const scale = getScale();
  const textColor = lightMode ? '#0F172A' : '#FFFFFF';
  const circleStroke = lightMode ? '#0F172A' : '#FFFFFF';

  if (variant === 'restaurant') {
    return (
      <Box className="login-restaurant-logo" sx={{ display: 'inline-flex', alignItems: 'center', gap: '18px' }}>
        <Box className="login-restaurant-emblem" aria-hidden="true" sx={{
          display: 'flex',
          '& svg': { width: 106, height: 120 },
          '& [stroke]': { stroke: '#e51c28' },
          '& [fill]:not([fill="none"])': { fill: '#e51c28' },
        }}>
          <TeaTimeLogo variant="compact" lightMode />
        </Box>
        <Box>
          <Typography className="login-restaurant-wordmark" component="span" sx={{
            display: 'block', color: '#09090b', fontSize: 'clamp(38px, 3.4vw, 57px)',
            fontWeight: 800, letterSpacing: '-2px', lineHeight: 1.15,
          }}>TeaTime</Typography>
          <Typography component="span" sx={{
            display: 'block', mt: '6px', pl: '3px', color: '#25232c',
            fontSize: 'clamp(11px, 1.15vw, 19px)', letterSpacing: '0.28em', lineHeight: 1.5,
          }}>RESTAURANT</Typography>
        </Box>
      </Box>
    );
  }

  if (variant === 'compact') {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg
          width={40 * scale}
          height={40 * scale}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer circle */}
          <circle cx="50" cy="50" r="46" stroke={circleStroke} strokeWidth="5" />
          {/* Stylized Dallah Teapot and Calligraphy */}
          <path
            d="M50 14 L53 22 L47 22 Z"
            fill={circleStroke}
          />
          <circle cx="50" cy="12" r="2.5" fill={circleStroke} />
          {/* Teapot finial dome */}
          <path
            d="M44 26 C44 23 56 23 56 26 C56 29 44 29 44 26 Z"
            fill={circleStroke}
          />
          {/* Spout curve */}
          <path
            d="M38 38 C30 36 24 45 28 54 C31 60 38 61 40 57 C36 55 33 51 35 46 C37 42 41 40 43 40"
            stroke={circleStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Pot body & handle flourish */}
          <path
            d="M45 32 C52 32 58 35 63 42 C70 51 68 64 61 70 C53 77 42 77 36 71 C32 67 31 60 35 55 C39 50 45 48 50 51 C54 54 54 60 50 63 C46 66 42 64 42 60"
            stroke={circleStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Calligraphic inner curves */}
          <path
            d="M48 40 C52 46 56 54 53 62 C51 67 46 69 43 66"
            stroke={circleStroke}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Diacritics / Calligraphy dots */}
          <circle cx="47" cy="74" r="2" fill={circleStroke} />
          <circle cx="53" cy="74" r="2" fill={circleStroke} />
        </svg>
      </Box>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5 }}>
        <svg
          width={36 * scale}
          height={36 * scale}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="46" stroke={circleStroke} strokeWidth="5" />
          <path d="M50 14 L53 22 L47 22 Z" fill={circleStroke} />
          <circle cx="50" cy="12" r="2.5" fill={circleStroke} />
          <path d="M44 26 C44 23 56 23 56 26 C56 29 44 29 44 26 Z" fill={circleStroke} />
          <path
            d="M38 38 C30 36 24 45 28 54 C31 60 38 61 40 57 C36 55 33 51 35 46 C37 42 41 40 43 40"
            stroke={circleStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M45 32 C52 32 58 35 63 42 C70 51 68 64 61 70 C53 77 42 77 36 71 C32 67 31 60 35 55 C39 50 45 48 50 51 C54 54 54 60 50 63"
            stroke={circleStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="47" cy="74" r="2" fill={circleStroke} />
          <circle cx="53" cy="74" r="2" fill={circleStroke} />
        </svg>

        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", serif',
              fontWeight: 800,
              fontSize: `${18 * scale}px`,
              letterSpacing: '-0.02em',
              color: textColor,
              lineHeight: 1.1,
            }}
          >
            Tea Time
          </Typography>
          <Typography
            sx={{
              fontSize: `${9 * scale}px`,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: lightMode ? '#64748B' : '#94A3B8',
              textTransform: 'uppercase',
            }}
          >
            Enterprise ERP · 40+ Outlets
          </Typography>
        </Box>
      </Box>
    );
  }

  // Full variant matching the uploaded image with the emblem, serif Tea Time, and fiery pixel chevron banner
  return (
    <Box
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        width: `${260 * scale}px`,
        py: 2,
      }}
    >
      {/* Circle Emblem with Arabic Dallah & Calligraphy */}
      <Box sx={{ mb: 1.5, position: 'relative' }}>
        <svg
          width={130 * scale}
          height={130 * scale}
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Double ring border */}
          <circle cx="80" cy="80" r="74" stroke={circleStroke} strokeWidth="6" />
          
          {/* Top finial / steam diamond */}
          <path d="M80 20 L84 32 L76 32 Z" fill={circleStroke} />
          <circle cx="80" cy="16" r="3" fill={circleStroke} />
          
          {/* Dallah Lid */}
          <path
            d="M70 38 C70 34 90 34 90 38 C90 42 70 42 70 38 Z"
            fill={circleStroke}
          />

          {/* Dallah Neck and curved spout */}
          <path
            d="M62 54 C50 50 40 64 46 78 C51 86 62 88 65 82 C59 79 54 73 57 66 C60 60 66 57 69 57"
            stroke={circleStroke}
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Dallah Body and Arabic Chai (شاي) Calligraphic swooshes */}
          <path
            d="M72 46 C83 46 93 51 100 62 C111 75 108 96 97 105 C84 116 67 116 57 107 C51 101 50 90 56 83 C62 76 72 73 80 77 C86 82 86 91 80 96 C74 100 68 97 68 91"
            stroke={circleStroke}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Calligraphic accents */}
          <path
            d="M77 58 C83 67 89 79 85 91 C82 98 74 101 70 97"
            stroke={circleStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M93 72 C98 80 102 91 97 99"
            stroke={circleStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Calligraphic dots below 'شاي' */}
          <circle cx="75" cy="118" r="3" fill={circleStroke} />
          <circle cx="85" cy="118" r="3" fill={circleStroke} />
        </svg>
      </Box>

      {/* Brand Wordmark: Tea Time */}
      <Typography
        sx={{
          fontFamily: '"Plus Jakarta Sans", "Georgia", serif',
          fontWeight: 800,
          fontSize: `${38 * scale}px`,
          letterSpacing: '-0.03em',
          color: textColor,
          textAlign: 'center',
          mb: 2,
        }}
      >
        Tea<span style={{ fontWeight: 400, fontStyle: 'italic', margin: '0 2px' }}>T</span>ime
      </Typography>

      {/* Signature Fiery Red / Orange / Amber Pixel Mosaic Chevron Banner */}
      <Box
        sx={{
          width: '100%',
          height: `${44 * scale}px`,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 320 54"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
        >
          {/* Mosaic pattern pixels matching user uploaded image */}
          {/* Primary fiery mountain chevron 1 (left) */}
          <rect x="10" y="36" width="6" height="6" fill="#EA580C" />
          <rect x="16" y="30" width="6" height="6" fill="#DC2626" />
          <rect x="22" y="24" width="6" height="6" fill="#F97316" />
          <rect x="28" y="18" width="6" height="6" fill="#DC2626" />
          <rect x="34" y="24" width="6" height="6" fill="#EA580C" />
          <rect x="40" y="30" width="6" height="6" fill="#B91C1C" />
          <rect x="46" y="36" width="6" height="6" fill="#DC2626" />

          {/* Peak 2 (center-left) */}
          <polygon points="54,48 90,8 126,48" fill="#DC2626" />
          <polygon points="58,50 90,14 122,50" fill="#EA580C" />
          <polygon points="66,50 90,20 114,50" fill="#B91C1C" />
          <rect x="87" y="5" width="6" height="6" fill="#F59E0B" />
          <rect x="81" y="11" width="6" height="6" fill="#F97316" />
          <rect x="93" y="11" width="6" height="6" fill="#F97316" />
          <rect x="75" y="17" width="6" height="6" fill="#DC2626" />
          <rect x="99" y="17" width="6" height="6" fill="#DC2626" />
          <rect x="69" y="23" width="6" height="6" fill="#B91C1C" />
          <rect x="105" y="23" width="6" height="6" fill="#EA580C" />

          {/* Center Valley & Mountain 3 */}
          <polygon points="120,48 160,4 200,48" fill="#B91C1C" />
          <polygon points="124,50 160,10 196,50" fill="#DC2626" />
          <polygon points="130,50 160,16 190,50" fill="#EA580C" />
          <rect x="157" y="1" width="6" height="6" fill="#FEF08A" />
          <rect x="151" y="7" width="6" height="6" fill="#F59E0B" />
          <rect x="163" y="7" width="6" height="6" fill="#F59E0B" />
          <rect x="145" y="13" width="6" height="6" fill="#F97316" />
          <rect x="169" y="13" width="6" height="6" fill="#F97316" />
          <rect x="139" y="19" width="6" height="6" fill="#DC2626" />
          <rect x="175" y="19" width="6" height="6" fill="#DC2626" />

          {/* Peak 4 (center-right) */}
          <polygon points="194,48 230,8 266,48" fill="#DC2626" />
          <polygon points="198,50 230,14 262,50" fill="#EA580C" />
          <polygon points="206,50 230,20 254,50" fill="#B91C1C" />
          <rect x="227" y="5" width="6" height="6" fill="#F59E0B" />
          <rect x="221" y="11" width="6" height="6" fill="#F97316" />
          <rect x="233" y="11" width="6" height="6" fill="#F97316" />
          <rect x="215" y="17" width="6" height="6" fill="#DC2626" />
          <rect x="239" y="17" width="6" height="6" fill="#DC2626" />

          {/* Trailing pixels right */}
          <rect x="274" y="18" width="6" height="6" fill="#DC2626" />
          <rect x="280" y="24" width="6" height="6" fill="#F97316" />
          <rect x="286" y="30" width="6" height="6" fill="#EA580C" />
          <rect x="292" y="36" width="6" height="6" fill="#B91C1C" />
          <rect x="298" y="42" width="6" height="6" fill="#DC2626" />
        </svg>
      </Box>
    </Box>
  );
};
