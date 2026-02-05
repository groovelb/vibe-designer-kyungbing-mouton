import { Box, Typography } from '@mui/material';

/**
 * AboutIntro 컴포넌트
 *
 * About 페이지 브랜드 소개 섹션.
 * 다크 배경 위에 타이틀, 서브카피, 본문 텍스트를 표시한다.
 *
 * 동작 방식:
 * 1. 상단에 섹션 타이틀 ("ABOUT") 표시
 * 2. 타이틀 아래 1줄 서브카피 표시
 * 3. 본문은 배열로 전달받아 단락별로 렌더링
 *
 * Props:
 * @param {string} title - 섹션 타이틀 [Optional, 기본값: 'ABOUT']
 * @param {string} subtitle - 1줄 서브카피 [Optional]
 * @param {Array|string} body - 본문 텍스트 (문자열 또는 문자열 배열) [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <AboutIntro
 *   title="ABOUT"
 *   subtitle="우리는 목재의 공간과 함께 존재 합니다."
 *   body={['첫 번째 단락', '두 번째 단락']}
 * />
 */
export function AboutIntro({
  title = 'ABOUT',
  subtitle = '',
  body = [],
  sx,
}) {
  const paragraphs = Array.isArray(body) ? body : [body];

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: '#1a1a1a',
        px: { xs: 3, md: 6, lg: 8 },
        py: { xs: 6, md: 10 },
        ...sx,
      }}
    >
      {/* 타이틀 */}
      <Typography
        variant="h4"
        sx={{
          color: 'common.white',
          fontFamily: '"Outfit", sans-serif',
          fontWeight: 400,
          letterSpacing: '0.2em',
          mb: 3,
        }}
      >
        {title}
      </Typography>

      {/* 서브카피 */}
      {subtitle && (
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255, 255, 255, 0.6)',
            mb: 4,
          }}
        >
          {subtitle}
        </Typography>
      )}

      {/* 본문 단락 */}
      <Box sx={{ maxWidth: 800 }}>
        {paragraphs.map((paragraph, index) => (
          <Typography
            key={index}
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: 1.8,
              mb: index < paragraphs.length - 1 ? 2 : 0,
            }}
          >
            {paragraph}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

export default AboutIntro;
