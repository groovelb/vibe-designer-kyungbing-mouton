import { AboutIntro } from './AboutIntro';
import { aboutIntro } from '../../data/about';

export default {
  title: 'Section/AboutIntro',
  component: AboutIntro,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: {
      control: 'text',
      description: '섹션 타이틀',
    },
    subtitle: {
      control: 'text',
      description: '1줄 서브카피',
    },
    body: {
      control: 'object',
      description: '본문 텍스트 (문자열 배열)',
    },
  },
};

/**
 * 기본 브랜드 소개
 */
export const Default = {
  args: {
    title: aboutIntro.title,
    subtitle: aboutIntro.subtitle,
    body: aboutIntro.body,
  },
};
