import { createTheme } from '@mui/material/styles';

export const COLORS = {
  bgPrimary: '#0B1020',
  bgSecondary: '#111827',
  bgCard: '#172033',
  bgCardHover: '#1C273F',
  accentBlue: '#6366F1',
  accentPurple: '#8B5CF6',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  borderSubtle: 'rgba(148, 163, 184, 0.14)',
  borderGlow: 'rgba(99, 102, 241, 0.35)',
  gradientPrimary: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
};

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: COLORS.accentBlue,
      light: '#818CF8',
      dark: '#4F46E5',
    },
    secondary: {
      main: COLORS.accentPurple,
      light: '#A78BFA',
      dark: '#7C3AED',
    },
    success: {
      main: '#10B981',
    },
    error: {
      main: '#F43F5E',
    },
    warning: {
      main: '#F59E0B',
    },
    background: {
      default: COLORS.bgPrimary,
      paper: COLORS.bgCard,
    },
    text: {
      primary: COLORS.textPrimary,
      secondary: COLORS.textSecondary,
    },
    divider: COLORS.borderSubtle,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.03em',
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h6: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    subtitle1: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: COLORS.bgPrimary,
          color: COLORS.textPrimary,
          minHeight: '100vh',
          backgroundImage:
            'radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.08) 0%, transparent 40%), radial-gradient(circle at 85% 20%, rgba(139, 92, 246, 0.07) 0%, transparent 40%)',
          backgroundAttachment: 'fixed',
        },
        '::-webkit-scrollbar': {
          width: 8,
          height: 8,
        },
        '::-webkit-scrollbar-track': {
          background: COLORS.bgPrimary,
        },
        '::-webkit-scrollbar-thumb': {
          background: '#243047',
          borderRadius: 8,
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: '#334155',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: 'all 0.2s ease',
        },
        containedPrimary: {
          background: COLORS.gradientPrimary,
          boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5558E6 0%, #7C4FE8 100%)',
            boxShadow: '0 6px 22px rgba(99, 102, 241, 0.42)',
            transform: 'translateY(-1px)',
          },
          '&.Mui-disabled': {
            background: 'rgba(99, 102, 241, 0.28)',
            color: 'rgba(248, 250, 252, 0.5)',
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: COLORS.bgCard,
          border: `1px solid ${COLORS.borderSubtle}`,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: 'rgba(11, 16, 32, 0.65)',
            '& fieldset': {
              borderColor: COLORS.borderSubtle,
            },
            '&:hover fieldset': {
              borderColor: 'rgba(99, 102, 241, 0.45)',
            },
            '&.Mui-focused fieldset': {
              borderColor: COLORS.accentBlue,
            },
          },
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: 'transparent',
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(11, 16, 32, 0.85)',
          backdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${COLORS.borderSubtle}`,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: COLORS.bgSecondary,
          border: `1px solid ${COLORS.borderSubtle}`,
          borderRadius: 20,
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(148, 163, 184, 0.1)',
        },
      },
    },
  },
});

export default theme;
