import { Box } from '@mui/material';

/**
 * LandingHero 컴포넌트
 *
 * 랜딩 페이지 히어로 섹션.
 * 배경 이미지가 컨테이너 전체를 채운다.
 * 헤더/네비게이션은 별도의 GNB 컴포넌트로 분리되어 있다.
 *
 * 동작 방식:
 * 1. img 요소가 absolute 배치로 컨테이너 전체를 채움 (object-fit: cover)
 * 2. height prop으로 컨테이너 높이 조정 가능
 * 3. 배경에 어두운 오버레이가 적용되어 텍스트 가독성 확보
 *
 * Props:
 * @param {string} backgroundImage - 배경 이미지 URL [Optional]
 * @param {string} height - 컨테이너 높이 [Optional, 기본값: '100svh']
 * @param {number} overlay - 오버레이 투명도 [Optional, 기본값: 0.3]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <LandingHero
 *   backgroundImage="/images/hero.jpg"
 *   height="80vh"
 * />
 */
export function LandingHero({
  backgroundImage,
  height = '100svh',
  overlay = 0.3,
  sx,
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height,
        m: 0,
        p: 0,
        overflow: 'hidden',
        ...sx,
      }}
    >
      {/* 배경 이미지 */}
      {backgroundImage && (
        <Box
          component="img"
          src={backgroundImage}
          alt=""
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
          }}
        />
      )}

      {/* 오버레이 */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: `rgba(0, 0, 0, ${overlay})`,
          pointerEvents: 'none',
        }}
      />

    </Box>
  );
}

export default LandingHero;
