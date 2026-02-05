import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { DocumentTitle, PageContainer, SectionTitle, TreeNode } from '../components/storybookDocumentation';
import {
  aboutIntro,
  aboutImages,
  aboutCeo,
  aboutMembers,
} from './about';

export default {
  title: 'Page/AboutPage Data',
  parameters: {
    layout: 'padded',
  },
};

export const Docs = {
  render: () => (
    <>
      <DocumentTitle
        title="About Page Data"
        status="Available"
        note="Content data for the About Page"
        brandName="MUTON"
        systemName="Content Data"
        version="1.0"
      />
      <PageContainer>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          About Page 콘텐츠 데이터
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          About 페이지에서 사용하는 브랜드 소개, 이미지, 팀 데이터 구조입니다.
        </Typography>

        {/* 데이터 구조 */}
        <SectionTitle title="데이터 구조" description="src/data/about.js 의 export 구조" />
        <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', mb: 4 }}>
          <TreeNode
            keyName="about.js"
            value={{
              aboutIntro,
              aboutImages,
              aboutCeo,
              aboutMembers,
            }}
            defaultOpen
          />
        </Box>

        {/* aboutIntro */}
        <SectionTitle title="aboutIntro" description="브랜드 소개 텍스트" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace' }}>title</TableCell>
                <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{aboutIntro.title}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace' }}>subtitle</TableCell>
                <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{aboutIntro.subtitle}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace' }}>body</TableCell>
                <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{aboutIntro.body.length}개 단락</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* aboutImages */}
        <SectionTitle title="aboutImages" description="인테리어 이미지 + 캡션" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>이미지</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>alt</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {aboutImages.images.map((img, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Box
                      component="img"
                      src={img.src}
                      alt={img.alt}
                      sx={{ width: 120, height: 72, objectFit: 'cover' }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{img.alt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* aboutCeo */}
        <SectionTitle title="aboutCeo" description="CEO 소개 정보" />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Key</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(aboutCeo).filter(([key]) => key !== 'portrait').map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell sx={{ fontFamily: 'monospace' }}>{key}</TableCell>
                  <TableCell sx={{ fontSize: 13, color: 'text.secondary' }}>{value}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell sx={{ fontFamily: 'monospace' }}>portrait</TableCell>
                <TableCell>
                  <Box
                    component="img"
                    src={aboutCeo.portrait}
                    alt={aboutCeo.name}
                    sx={{ width: 60, height: 80, objectFit: 'cover' }}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* aboutMembers */}
        <SectionTitle title="aboutMembers" description={`팀 멤버 ${aboutMembers.length}명`} />
        <TableContainer sx={{ mb: 4 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>이름</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>포트레이트</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {aboutMembers.map((member, i) => (
                <TableRow key={i}>
                  <TableCell sx={{ fontSize: 13 }}>{member.name}</TableCell>
                  <TableCell>
                    <Box
                      component="img"
                      src={member.portrait}
                      alt={member.name}
                      sx={{ width: 48, height: 64, objectFit: 'cover' }}
                    />
                  </TableCell>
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
  aboutIntro,
  aboutImages,
  aboutCeo,
  aboutMembers,
} from '../data/about';

// 브랜드 소개
<AboutIntro title={aboutIntro.title} subtitle={aboutIntro.subtitle} body={aboutIntro.body} />

// 이미지
<AboutImage images={aboutImages.images} caption={aboutImages.caption} />

// 팀
<AboutTeam ceo={aboutCeo} members={aboutMembers} />`}
        </Box>
      </PageContainer>
    </>
  ),
};
