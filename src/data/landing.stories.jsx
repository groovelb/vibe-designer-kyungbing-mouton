import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { DocumentTitle, PageContainer, SectionTitle, TreeNode } from '../components/storybookDocumentation';
import {
  landingHero,
  landingProjects,
  landingFooterContact,
} from './landing';

export default {
  title: 'Page/LandingPage Data',
  parameters: {
    layout: 'padded',
  },
};

export const Docs = {
  render: () => (
    <>
      <DocumentTitle
        title="Landing Page Data"
        status="Available"
        note="Content data for the Landing Page"
        brandName="MUTON"
        systemName="Content Data"
        version="1.0"
      />
      <PageContainer>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Landing Page 콘텐츠 데이터
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          랜딩 페이지에서 사용하는 히어로, 프로젝트, 푸터 데이터 구조입니다.
        </Typography>

        {/* 데이터 구조 */}
        <SectionTitle title="데이터 구조" description="src/data/landing.js 의 export 구조" />
        <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', mb: 4 }}>
          <TreeNode
            keyName="landing.js"
            value={{
              landingHero,
              landingProjects,
              landingFooterContact,
            }}
            defaultOpen
          />
        </Box>

        {/* 히어로 섹션 */}
        <SectionTitle title="landingHero" description="히어로 섹션 배경 이미지" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace' }}>backgroundImage</TableCell>
                <TableCell>string (import)</TableCell>
                <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>Backgraund.png</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* 프로젝트 목록 */}
        <SectionTitle title="landingProjects" description={`프로젝트 ${landingProjects.length}건의 쇼케이스 데이터`} />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>id</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>title</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>year</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>image</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {landingProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell sx={{ fontFamily: 'monospace' }}>{project.id}</TableCell>
                  <TableCell>{project.title}</TableCell>
                  <TableCell>{project.year}</TableCell>
                  <TableCell>
                    <Box
                      component="img"
                      src={project.image}
                      alt={project.title}
                      sx={{ width: 80, height: 48, objectFit: 'cover' }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* 프로젝트 공통 정보 */}
        <SectionTitle title="projectInfo (공통)" description="각 프로젝트에 공유되는 메타 정보" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(landingProjects[0].projectInfo).map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell sx={{ fontFamily: 'monospace' }}>{key}</TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* 프로젝트 공통 설명 */}
        <SectionTitle title="description (공통)" description="각 프로젝트에 공유되는 설명 텍스트" />
        <Box
          component="pre"
          sx={{
            backgroundColor: 'grey.100',
            p: 2,
            fontSize: 12,
            fontFamily: 'monospace',
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
            mb: 4,
          }}
        >
          {landingProjects[0].description}
        </Box>

        {/* 푸터 연락처 */}
        <SectionTitle title="landingFooterContact" description="푸터 섹션 연락처 정보" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(landingFooterContact).map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell sx={{ fontFamily: 'monospace' }}>{key}</TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* 사용 예시 */}
        <SectionTitle title="사용 예시" description="컴포넌트에서의 데이터 import 방법" />
        <Box
          component="pre"
          sx={{
            backgroundColor: 'grey.100',
            p: 2,
            fontSize: 12,
            fontFamily: 'monospace',
            overflow: 'auto',
          }}
        >
{`import {
  landingHero,
  landingProjects,
  landingFooterContact,
} from '../data/landing';

// 히어로
<LandingHero backgroundImage={landingHero.backgroundImage} />

// 프로젝트 쇼케이스
<ProjectShowSection projects={landingProjects} />

// 푸터
<LandingFooter contactInfo={landingFooterContact} />`}
        </Box>
      </PageContainer>
    </>
  ),
};
