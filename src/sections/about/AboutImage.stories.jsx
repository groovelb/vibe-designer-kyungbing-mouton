import { AboutImage } from './AboutImage';
import { aboutImages } from '../../data/about';

export default {
  title: 'Section/AboutImage',
  component: AboutImage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    images: {
      control: 'object',
      description: '이미지 배열 [{src, alt}]',
    },
    caption: {
      control: 'object',
      description: '캡션 텍스트 (문자열 배열)',
    },
    aspectRatio: {
      control: 'text',
      description: '이미지 비율',
    },
  },
};

/**
 * 기본 이미지 섹션
 */
export const Default = {
  args: {
    images: aboutImages.images,
    caption: aboutImages.caption,
    aspectRatio: '16/10',
  },
};
