import { Box } from '@mui/material';
import { PageContainer } from '../components/container/PageContainer';
import LineGrid from '../components/layout/LineGrid';
import { AboutIntro, AboutImage, AboutTeam } from '../sections/about';
import {
  aboutIntro,
  aboutImages,
  aboutCeo,
  aboutMembers,
} from '../data/about';

/**
 * AboutPage 컴포넌트
 *
 * MUTON 브랜드 웹사이트의 About 페이지.
 * 브랜드 소개, 이미지, 팀 소개 섹션으로 구성된다.
 * 다크 배경, 섹션 간 1px 구분선.
 *
 * 동작 방식:
 * 1. AboutIntro: 브랜드 철학 텍스트
 * 2. AboutImage: 인테리어 이미지 2장 (50:50) + 캡션
 * 3. AboutTeam: CEO 소개 + 멤버 그리드
 * 4. 각 섹션은 LineGrid 스택 모드로 1px 구분선 자동 삽입
 *
 * Props:
 * @param {object} introProps - AboutIntro 섹션 props [Optional]
 * @param {object} imageProps - AboutImage 섹션 props [Optional]
 * @param {object} teamProps - AboutTeam 섹션 props [Optional]
 *
 * Example usage:
 * <AboutPage />
 */
export function AboutPage({
  introProps = {},
  imageProps = {},
  teamProps = {},
}) {
  return (
    <Box sx={{ backgroundColor: '#1a1a1a', minHeight: '100vh' }}>
      <PageContainer disableGutters>
        <LineGrid borderColor="rgba(255, 255, 255, 0.12)">
          <AboutIntro
            title={aboutIntro.title}
            subtitle={aboutIntro.subtitle}
            body={aboutIntro.body}
            {...introProps}
          />

          <AboutImage
            images={aboutImages.images}
            caption={aboutImages.caption}
            {...imageProps}
          />

          <AboutTeam
            ceo={aboutCeo}
            members={aboutMembers}
            {...teamProps}
          />
        </LineGrid>
      </PageContainer>
    </Box>
  );
}

export default AboutPage;
