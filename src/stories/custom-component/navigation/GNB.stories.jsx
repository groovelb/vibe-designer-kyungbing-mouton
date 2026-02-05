import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import SettingsIcon from '@mui/icons-material/Settings';
import { GNB } from '../../../components/navigation/GNB';
import { NavMenu } from '../../../components/navigation/NavMenu';
import { DocumentTitle, PageContainer } from '../../../components/storybookDocumentation';
import { SectionContainer } from '../../../components/container/SectionContainer';

export default {
  title: 'Custom Component/Navigation/GNB',
  component: GNB,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

const customNavItems = [
  { id: 'archive', label: 'Archive', icon: <DashboardIcon /> },
  { id: 'moodboards', label: 'Moodboards', icon: <PhotoLibraryIcon /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

const Logo = () => (
  <Typography variant="h6" fontWeight={700} sx={{ letterSpacing: '-0.5px' }}>
    MUSE.
  </Typography>
);

/**
 * ## Default
 *
 * 기본 GNB. MUTON 로고와 네비게이션이 기본 포함됩니다.
 * 투명 배경 + absolute 위치가 기본값입니다.
 */
export const Default = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="GNB"
        status="Ready"
        note="Global Navigation Bar - 반응형 헤더 + 드로어"
        brandName="Navigation"
        systemName="GNB"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <Box sx={{ position: 'relative' }}>
          <GNB />
          <Box
            sx={{
              height: 400,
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
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## Sticky Header
 *
 * 고정 헤더 + 불투명 배경. 일반 페이지에서 사용합니다.
 */
export const Sticky = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="GNB - Sticky"
        status="Ready"
        note="고정 헤더 + 불투명 배경"
        brandName="Navigation"
        systemName="GNB"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <GNB
          logo={<Logo />}
          navContent={
            <NavMenu
              items={customNavItems}
              activeId="archive"
              variant="underline"
            />
          }
          isSticky
          isTransparent={false}
          hasBorder
          height={64}
        />
        <Box sx={{ p: 4, bgcolor: 'grey.50', minHeight: 300 }}>
          <Typography color="text.secondary">
            브라우저 너비를 줄여서 반응형 전환을 확인하세요.
          </Typography>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## With Persistent Elements
 *
 * 항상 표시되는 요소(검색바, 프로필 등)와 함께 사용합니다.
 */
export const WithPersistent = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="GNB - With Persistent"
        status="Ready"
        note="항상 표시되는 요소 포함"
        brandName="Navigation"
        systemName="GNB"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <GNB
          logo={<Logo />}
          navContent={
            <NavMenu
              items={customNavItems}
              activeId="archive"
              variant="underline"
            />
          }
          isSticky
          isTransparent={false}
          hasBorder
          height={64}
          persistent={
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              S
            </Box>
          }
        />
        <Box sx={{ p: 4, bgcolor: 'grey.50', minHeight: 300 }}>
          <Typography color="text.secondary">
            프로필 아바타는 모바일에서도 항상 표시됩니다.
          </Typography>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## Custom Breakpoint
 *
 * 브레이크포인트를 lg로 변경하여 더 넓은 화면에서 전환합니다.
 */
export const CustomBreakpoint = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="GNB - Custom Breakpoint"
        status="Ready"
        note="breakpoint='lg' 설정"
        brandName="Navigation"
        systemName="GNB"
        version="1.0"
      />
      <SectionContainer sx={{ py: 0 }}>
        <GNB
          logo={<Logo />}
          navContent={
            <NavMenu
              items={customNavItems}
              activeId="archive"
              variant="underline"
            />
          }
          isSticky
          isTransparent={false}
          hasBorder
          height={64}
          breakpoint="lg"
        />
        <Box sx={{ p: 4, bgcolor: 'grey.50', minHeight: 300 }}>
          <Typography color="text.secondary">
            lg(1200px) 미만에서 햄버거 메뉴로 전환됩니다.
          </Typography>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};

/**
 * ## Props
 */
export const Props = {
  render: () => (
    <PageContainer>
      <DocumentTitle
        title="GNB Props"
        status="Ready"
        note="GNB 컴포넌트 Props 문서"
        brandName="Navigation"
        systemName="GNB"
        version="1.0"
      />
      <SectionContainer>
        <Box sx={{ overflowX: 'auto' }}>
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': {
                p: 2,
                textAlign: 'left',
                borderBottom: '1px solid',
                borderColor: 'divider',
              },
              '& th': {
                bgcolor: 'grey.50',
                fontWeight: 600,
              },
            }}
          >
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>logoText</code></td>
                <td>string</td>
                <td>'MUTON'</td>
                <td>로고 텍스트</td>
              </tr>
              <tr>
                <td><code>navItems</code></td>
                <td>{'Array<{ label, href }>'}</td>
                <td>ABOUT, ARCHIVE, LAB, CONTACT</td>
                <td>네비게이션 아이템 배열</td>
              </tr>
              <tr>
                <td><code>logo</code></td>
                <td>node</td>
                <td>-</td>
                <td>로고 영역 커스텀 오버라이드</td>
              </tr>
              <tr>
                <td><code>navContent</code></td>
                <td>node</td>
                <td>-</td>
                <td>네비게이션 콘텐츠 커스텀 오버라이드</td>
              </tr>
              <tr>
                <td><code>persistent</code></td>
                <td>node</td>
                <td>-</td>
                <td>항상 표시될 요소 (검색, 프로필 등)</td>
              </tr>
              <tr>
                <td><code>drawerHeader</code></td>
                <td>node</td>
                <td>MUTON 로고</td>
                <td>드로어 상단 커스텀 요소</td>
              </tr>
              <tr>
                <td><code>drawerFooter</code></td>
                <td>node</td>
                <td>-</td>
                <td>드로어 하단 커스텀 요소</td>
              </tr>
              <tr>
                <td><code>breakpoint</code></td>
                <td>'sm' | 'md' | 'lg'</td>
                <td>'md'</td>
                <td>반응형 전환 브레이크포인트</td>
              </tr>
              <tr>
                <td><code>height</code></td>
                <td>number</td>
                <td>패딩 기반</td>
                <td>헤더 높이 (px), 미지정 시 패딩 기반</td>
              </tr>
              <tr>
                <td><code>drawerWidth</code></td>
                <td>number</td>
                <td>280</td>
                <td>드로어 너비 (px)</td>
              </tr>
              <tr>
                <td><code>hasBorder</code></td>
                <td>boolean</td>
                <td>false</td>
                <td>헤더 하단 보더</td>
              </tr>
              <tr>
                <td><code>isSticky</code></td>
                <td>boolean</td>
                <td>false</td>
                <td>헤더 고정 (false면 absolute)</td>
              </tr>
              <tr>
                <td><code>isTransparent</code></td>
                <td>boolean</td>
                <td>true</td>
                <td>투명 배경 (true면 흰색 텍스트)</td>
              </tr>
            </tbody>
          </Box>
        </Box>
      </SectionContainer>
    </PageContainer>
  ),
};
