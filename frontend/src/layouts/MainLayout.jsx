import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BottomNavigation from '../components/BottomNavigation';
import RightPanel from '../components/RightPanel';

function MainLayout({ showRightPanel = true }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Mobile & Tablet Top Navbar */}
      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
        <Navbar />
      </Box>

      <Box sx={{ display: 'flex', flexGrow: 1, maxWidth: 1360, width: '100%', mx: 'auto' }}>
        {/* Desktop Left Sidebar */}
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Sidebar />
        </Box>

        {/* Central Content Area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minWidth: 0,
            pb: { xs: 10, sm: 4 },
            pt: { xs: 2, md: 3 },
          }}
        >
          <Container maxWidth="sm" sx={{ px: { xs: 1.5, sm: 2.5 } }}>
            <Outlet />
          </Container>
        </Box>

        {/* Desktop Right Info Panel */}
        {showRightPanel && (
          <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
            <RightPanel />
          </Box>
        )}
      </Box>

      {/* Mobile Bottom Navigation */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <BottomNavigation />
      </Box>
    </Box>
  );
}

export default MainLayout;
