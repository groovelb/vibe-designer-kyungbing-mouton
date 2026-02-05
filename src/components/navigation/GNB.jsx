import { useState, forwardRef, createContext, useContext } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

/**
 * GNB Context
 */
const GNBContext = createContext({
  isDrawerOpen: false,
  toggleDrawer: () => {},
  closeDrawer: () => {},
  isMobile: false,
});

export const useGNB = () => useContext(GNBContext);

/**
 * 기본 네비게이션 아이템
 */
const defaultNavItems = [
  { label: 'ABOUT', href: '/about' },
  { label: 'ARCHIVE', href: '/archive' },
  { label: 'LAB', href: '/lab' },
  { label: 'CONTACT', href: '/contact' },
];

/**
 * GNB 컴포넌트
 *
 * MUTON 브랜드 웹사이트의 반응형 GNB (Global Navigation Bar).
 * 데스크탑에서는 헤더에 네비게이션을 표시하고,
 * 모바일에서는 햄버거 메뉴 + 드로어로 전환된다.
 *
 * 동작 방식:
 * 1. 배경 위에 오버레이됨 (기본: absolute, 투명)
 * 2. 로고(좌)와 네비게이션(우)이 표시됨
 * 3. 모바일에서 햄버거 메뉴 클릭 시 드로어가 열림
 * 4. 드로어에는 네비게이션 메뉴가 세로로 표시됨
 *
 * Props:
 * @param {string} logoText - 로고 텍스트 [Optional, 기본값: 'MUTON']
 * @param {Array} navItems - 네비게이션 아이템 배열 ({ label, href }) [Optional]
 * @param {node} logo - 로고 영역 커스텀 오버라이드 [Optional]
 * @param {node} navContent - 네비게이션 콘텐츠 커스텀 오버라이드 [Optional]
 * @param {node} persistent - 헤더에 항상 표시될 요소 [Optional]
 * @param {node} drawerHeader - 드로어 상단 커스텀 요소 [Optional]
 * @param {node} drawerFooter - 드로어 하단 커스텀 요소 [Optional]
 * @param {string} breakpoint - 반응형 전환 브레이크포인트 ('sm' | 'md' | 'lg') [Optional, 기본값: 'md']
 * @param {number} height - 헤더 높이 (px), 미지정 시 패딩 기반 [Optional]
 * @param {number} drawerWidth - 드로어 너비 (px) [Optional, 기본값: 280]
 * @param {boolean} hasBorder - 헤더 하단 보더 [Optional, 기본값: false]
 * @param {boolean} isSticky - 헤더 고정 (false면 absolute) [Optional, 기본값: false]
 * @param {boolean} isTransparent - 헤더 투명 배경 [Optional, 기본값: true]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <GNB />
 */
const GNB = forwardRef(function GNB({
  logoText = 'MUTON',
  navItems = defaultNavItems,
  logo,
  navContent,
  persistent,
  drawerHeader,
  drawerFooter,
  breakpoint = 'md',
  height,
  drawerWidth = 280,
  hasBorder = false,
  isSticky = false,
  isTransparent = true,
  sx,
  ...props
}, ref) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(breakpoint));

  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);
  const closeDrawer = () => setIsDrawerOpen(false);

  /**
   * 로고 요소
   */
  const logoElement = logo || (
    <Link
      href="/"
      underline="none"
      sx={{
        color: 'inherit',
        display: 'inline-flex',
      }}
    >
      <Typography
        variant="h5"
        component="span"
        sx={{
          fontWeight: 500,
          letterSpacing: '0.2em',
          fontFamily: '"Outfit", sans-serif',
        }}
      >
        {logoText}
      </Typography>
    </Link>
  );

  /**
   * 데스크탑 네비게이션 요소
   */
  const navElement = navContent || (
    <Box component="nav" sx={{ display: 'flex', gap: 4 }}>
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          underline="none"
          sx={{
            color: 'inherit',
            fontSize: '0.875rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            transition: 'opacity 0.2s ease',
            '&:hover': {
              opacity: 0.7,
            },
          }}
        >
          {item.label}
        </Link>
      ))}
    </Box>
  );

  /**
   * 네비게이션 존재 여부
   */
  const hasNav = navContent || navItems.length > 0;

  /**
   * 헤더 스타일
   */
  const headerStyles = {
    position: isSticky ? 'sticky' : 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...(height ? { height } : { py: { xs: 2, md: 3 } }),
    px: { xs: 3, md: 5 },
    backgroundColor: isTransparent ? 'transparent' : 'background.paper',
    borderBottom: hasBorder ? '1px solid' : 'none',
    borderColor: 'divider',
    ...(isTransparent && { color: 'common.white' }),
    ...sx,
  };

  /**
   * 드로어 콘텐츠
   */
  const renderDrawerContent = () => (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: drawerWidth,
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          ...(height ? { height } : { py: 2 }),
          px: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          flexShrink: 0,
        }}
      >
        {drawerHeader || (
          <Typography
            variant="h5"
            component="div"
            sx={{
              fontWeight: 500,
              letterSpacing: '0.2em',
              fontFamily: '"Outfit", sans-serif',
            }}
          >
            {logoText}
          </Typography>
        )}
        <IconButton
          onClick={closeDrawer}
          size="small"
          aria-label="Close menu"
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Drawer Content */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          py: 2,
          px: 2,
        }}
      >
        {navContent || (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                underline="none"
                sx={{
                  color: 'text.primary',
                  fontSize: '0.875rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  py: 1,
                  transition: 'opacity 0.2s ease',
                  '&:hover': {
                    opacity: 0.7,
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        )}
      </Box>

      {/* Drawer Footer */}
      {drawerFooter && (
        <Box
          sx={{
            p: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          {drawerFooter}
        </Box>
      )}
    </Box>
  );

  return (
    <GNBContext.Provider value={{ isDrawerOpen, toggleDrawer, closeDrawer, isMobile }}>
      {/* Header */}
      <Box ref={ref} component="header" sx={headerStyles} {...props}>
        {/* Left: Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {logoElement}
        </Box>

        {/* Right: Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Persistent (always visible) */}
          {persistent}

          {/* Desktop: Show nav */}
          {!isMobile && navElement}

          {/* Mobile: Hamburger menu */}
          {isMobile && hasNav && (
            <IconButton
              onClick={toggleDrawer}
              size="medium"
              aria-label="Open menu"
              aria-expanded={isDrawerOpen}
              sx={{ color: 'inherit' }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={closeDrawer}
        sx={{
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {renderDrawerContent()}
      </Drawer>
    </GNBContext.Provider>
  );
});

export { GNB };
