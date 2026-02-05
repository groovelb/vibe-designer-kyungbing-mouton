import { Box, Typography, Divider } from '@mui/material';
import { SplitScreen } from '../../components/layout/SplitScreen';

/**
 * AboutTeam 컴포넌트
 *
 * About 페이지 팀 소개 섹션.
 * CEO 소개 (SplitScreen) + 팀 멤버 포트레이트 그리드로 구성.
 *
 * 동작 방식:
 * 1. 상단에 "TEAM" 타이틀 표시
 * 2. CEO 영역: 좌측 포트레이트 + 우측 이름/인용문/소개 (50:50)
 * 3. 1px 구분선
 * 4. 멤버 그리드: 4열 (데스크탑) / 2열 (모바일), 1px gap
 * 5. 각 멤버 카드에 포트레이트 + 이름 오버레이
 *
 * Props:
 * @param {string} title - 섹션 타이틀 [Optional, 기본값: 'TEAM']
 * @param {object} ceo - CEO 정보 {name, role, portrait, quote, bio, bioSource} [Required]
 * @param {Array} members - 팀 멤버 배열 [{name, portrait}] [Required]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <AboutTeam
 *   ceo={{ name: 'Eun-sang, Lee', role: 'CEO', portrait: '/ceo.jpg', quote: '...' }}
 *   members={[{ name: 'Da-el, Min', portrait: '/member1.jpg' }]}
 * />
 */
export function AboutTeam({
  title = 'TEAM',
  ceo = {},
  members = [],
  sx,
}) {
  /** CEO 포트레이트 영역 */
  const ceoPortrait = (
    <Box
      sx={{
        height: { xs: '60vh', md: '100%' },
        minHeight: { md: 500 },
        overflow: 'hidden',
      }}
    >
      <Box
        component="img"
        src={ceo.portrait}
        alt={ceo.name || ''}
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </Box>
  );

  /** CEO 텍스트 영역 */
  const ceoText = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        px: { xs: 3, md: 6 },
        py: { xs: 4, md: 6 },
        height: '100%',
      }}
    >
      {/* 인용문 */}
      {ceo.quote && (
        <Box sx={{ mb: 4 }}>
          {ceo.quote.split('\n').map((line, i) => (
            <Typography
              key={i}
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: 1.8,
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      )}

      {/* 소개글 */}
      {ceo.bio && (
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.5)',
              lineHeight: 1.8,
              maxWidth: 400,
            }}
          >
            {ceo.bio}
          </Typography>
          {ceo.bioSource && (
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255, 255, 255, 0.35)',
                mt: 1,
                display: 'block',
              }}
            >
              {ceo.bioSource}
            </Typography>
          )}
        </Box>
      )}

      {/* 직함 + 이름 */}
      <Box>
        {ceo.role && (
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.1em',
              display: 'block',
              mb: 0.5,
            }}
          >
            {ceo.role}
          </Typography>
        )}
        <Typography
          variant="h5"
          sx={{
            color: 'common.white',
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 400,
            letterSpacing: '0.05em',
          }}
        >
          {ceo.name}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: '#1a1a1a',
        ...sx,
      }}
    >
      {/* 타이틀 */}
      <Box sx={{ px: { xs: 3, md: 6, lg: 8 }, pt: { xs: 6, md: 8 }, pb: { xs: 4, md: 6 } }}>
        <Typography
          variant="h4"
          sx={{
            color: 'common.white',
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 400,
            letterSpacing: '0.2em',
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* CEO 소개 */}
      <SplitScreen
        left={ceoPortrait}
        right={ceoText}
        ratio="50:50"
        stackAt="md"
        gap={0}
        sx={{ backgroundColor: '#1a1a1a' }}
      />

      {/* 구분선 */}
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)' }} />

      {/* 멤버 그리드 */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: { xs: 2, md: 3 },
          px: { xs: 3, md: 6, lg: 8 },
          py: { xs: 4, md: 6 },
        }}
      >
        {members.map((member, index) => (
          <Box
            key={index}
            sx={{
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* 포트레이트 */}
            <Box
              component="img"
              src={member.portrait}
              alt={member.name || ''}
              sx={{
                width: '100%',
                aspectRatio: '3/4',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.3s ease-out',
                '&:hover': {
                  transform: 'scale(1.03)',
                },
              }}
            />

            {/* 이름 오버레이 (우측 하단) */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                p: { xs: 1.5, md: 2 },
                background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.6))',
                textAlign: 'right',
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'common.white',
                  fontFamily: '"Outfit", sans-serif',
                  letterSpacing: '0.05em',
                }}
              >
                {member.name}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default AboutTeam;
