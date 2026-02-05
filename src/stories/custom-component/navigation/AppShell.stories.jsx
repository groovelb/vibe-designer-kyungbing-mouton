import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { AppShell } from '../../../components/navigation/AppShell';
import { NavMenu } from '../../../components/navigation/NavMenu';
import { LandingFooter } from '../../../sections/landing';
import { landingFooterContact } from '../../../data/landing';
import { DocumentTitle, PageContainer } from '../../../components/storybookDocumentation';
import { SectionContainer } from '../../../components/container/SectionContainer';

// Navigation Items
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default {
  title: 'Custom Component/Navigation/AppShell',
  component: AppShell,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

/**
 * ## MUTON 기본 구성
 *
 * 현재 App.jsx에 적용된 MUTON 구성입니다.
 * 투명 헤더 (GNB) + 메인 콘텐츠 + 푸터 (LandingFooter).
 */
export const Default = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="AppShell"
        status="Ready"
        note="Responsive application shell with GNB and Footer"
        brandName="Navigation"
        systemName="AppShell"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <Box sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
          <AppShell
            isHeaderTransparent
            isHeaderSticky={false}
            hasHeaderBorder={false}
            footer={<LandingFooter contactInfo={landingFooterContact} />}
          >
            <Box
              sx={{
                height: 500,
                bgcolor: 'grey.800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h3" color="white" fontWeight={700}>
                Hero Section
              </Typography>
            </Box>
            <Box sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Content Section
              </Typography>
              <Typography color="text.secondary">
                GNB와 Footer는 AppShell에서 관리됩니다.
                화면 크기를 조절해보세요.
              </Typography>
            </Box>
          </AppShell>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## Sticky 헤더 + 푸터
 *
 * 고정 헤더 + 불투명 배경 + 푸터 구성입니다.
 * 일반 페이지 (About, Archive 등)에 적합합니다.
 */
export const StickyWithFooter = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="AppShell - Sticky with Footer"
        status="Ready"
        note="Sticky header with opaque background and footer"
        brandName="Navigation"
        systemName="AppShell"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <Box sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: 500 }}>
          <AppShell
            isHeaderSticky
            isHeaderTransparent={false}
            hasHeaderBorder
            footer={<LandingFooter contactInfo={landingFooterContact} />}
          >
            <Box sx={{ p: 4 }}>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Page Content
              </Typography>
              <Typography color="text.secondary">
                Sticky 헤더와 푸터가 포함된 일반 페이지 구성입니다.
              </Typography>
            </Box>
          </AppShell>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## 커스텀 헤더 + 푸터
 *
 * 로고, 네비게이션, persistent 요소를 커스텀하고
 * 푸터를 포함한 전체 구성 예시입니다.
 */
export const CustomHeaderWithFooter = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="AppShell - Custom Header with Footer"
        status="Ready"
        note="Custom header elements with footer"
        brandName="Navigation"
        systemName="AppShell"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <Box sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden', height: 500 }}>
          <AppShell
            logo={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    backgroundColor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  M
                </Box>
                <Typography variant="subtitle1" fontWeight={600}>
                  Custom
                </Typography>
              </Box>
            }
            headerPersistent={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton size="small">
                  <SearchIcon />
                </IconButton>
                <IconButton size="small">
                  <AccountCircleIcon />
                </IconButton>
              </Box>
            }
            headerCollapsible={
              <NavMenu
                items={navItems}
                activeId="home"
                variant="underline"
              />
            }
            footer={<LandingFooter contactInfo={landingFooterContact} />}
          >
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'grey.50',
              }}
            >
              <Typography variant="h3" fontWeight={700}>
                Main Content
              </Typography>
            </Box>
          </AppShell>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};
