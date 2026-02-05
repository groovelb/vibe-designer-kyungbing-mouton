import { Box, Typography } from '@mui/material';

/**
 * AboutImage 컴포넌트
 *
 * About 페이지 이미지 섹션.
 * 2장의 이미지를 가로로 나란히 배치하고, 하단에 캡션을 표시한다.
 * 이미지 사이 1px 간격으로 구분선이 보인다.
 *
 * 동작 방식:
 * 1. 2장의 이미지가 50:50 비율로 가로 배치 (1px gap)
 * 2. 모바일에서는 세로 스택으로 전환
 * 3. 이미지 하단에 캡션 텍스트 표시
 *
 * Props:
 * @param {Array} images - 이미지 배열 [{src, alt}] [Required]
 * @param {Array|string} caption - 캡션 텍스트 (문자열 또는 문자열 배열) [Optional]
 * @param {string} aspectRatio - 이미지 비율 [Optional, 기본값: '16/10']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <AboutImage
 *   images={[
 *     { src: '/img1.jpg', alt: '주방 디테일' },
 *     { src: '/img2.jpg', alt: '주방 전경' },
 *   ]}
 *   caption="형태보다 맥락을. 기능보다 감각을 설계 합니다."
 * />
 */
export function AboutImage({
  images = [],
  caption = [],
  aspectRatio = '16/10',
  sx,
}) {
  const captionLines = Array.isArray(caption) ? caption : [caption];

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: '#1a1a1a',
        ...sx,
      }}
    >
      {/* 이미지 영역 */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
        }}
      >
        {images.map((image, index) => (
          <Box
            key={index}
            sx={{
              flex: 1,
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={image.src}
              alt={image.alt || ''}
              sx={{
                width: '100%',
                aspectRatio,
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Box>
        ))}
      </Box>

      {/* 캡션 */}
      {captionLines.length > 0 && captionLines[0] && (
        <Box
          sx={{
            backgroundColor: '#1a1a1a',
            px: { xs: 3, md: 6, lg: 8 },
            py: { xs: 4, md: 5 },
          }}
        >
          {captionLines.map((line, index) => (
            <Typography
              key={index}
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                lineHeight: 1.8,
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default AboutImage;
