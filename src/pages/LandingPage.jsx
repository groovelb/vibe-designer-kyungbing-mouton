import { Box } from '@mui/material';
import { PageContainer } from '../components/container/PageContainer';
import { SectionContainer } from '../components/container/SectionContainer';
import {
  LandingHero,
  ProjectShowSection,
} from '../sections/landing';
import {
  landingHero,
  landingProjects,
} from '../data/landing';

/**
 * LandingPage 컴포넌트
 *
 * MUTON 브랜드 웹사이트의 랜딩 페이지.
 * 히어로 섹션과 프로젝트 쇼케이스로 구성된다.
 * GNB와 푸터는 AppShell에서 관리한다.
 *
 * 동작 방식:
 * 1. 전체 화면 히어로 섹션으로 브랜드 첫인상 전달
 * 2. ProjectShowSection으로 프로젝트 쇼케이스 표시 (교차 레이아웃)
 * 3. 마지막 프로젝트는 전체 폭으로 표시
 *
 * Props:
 * @param {object} heroProps - 히어로 섹션 props [Optional]
 * @param {Array} projects - 프로젝트 데이터 배열 [Optional]
 *
 * Example usage:
 * <LandingPage />
 */
export function LandingPage({
  heroProps = {},
  projects = [],
}) {
  const projectsData = projects.length > 0 ? projects : landingProjects;

  return (
    <Box>
      {/* Hero Section (전체 폭) */}
      <LandingHero
        backgroundImage={landingHero.backgroundImage}
        {...heroProps}
      />

      {/* Project Showcase Section */}
      <SectionContainer sx={{ pt: '20vh' }}>
        <PageContainer disableGutters>
          <ProjectShowSection
            projects={projectsData}
            lastFullWidth
            ratio="50:50"
            gap={6}
            gapIncrement={6}
          />
        </PageContainer>
      </SectionContainer>
    </Box>
  );
}

export default LandingPage;
