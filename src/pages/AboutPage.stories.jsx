import { AboutPage } from './AboutPage';

export default {
  title: 'Page/AboutPage',
  component: AboutPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    introProps: {
      control: 'object',
      description: 'AboutIntro 섹션 props',
    },
    imageProps: {
      control: 'object',
      description: 'AboutImage 섹션 props',
    },
    teamProps: {
      control: 'object',
      description: 'AboutTeam 섹션 props',
    },
  },
};

/**
 * 기본 About 페이지
 * - 브랜드 소개 + 이미지 + 팀 섹션 (다크 모드)
 */
export const Default = {
  args: {},
};
