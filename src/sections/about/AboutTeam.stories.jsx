import { AboutTeam } from './AboutTeam';
import { aboutCeo, aboutMembers } from '../../data/about';

export default {
  title: 'Section/AboutTeam',
  component: AboutTeam,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: {
      control: 'text',
      description: '섹션 타이틀',
    },
    ceo: {
      control: 'object',
      description: 'CEO 정보 {name, role, portrait, quote, bio, bioSource}',
    },
    members: {
      control: 'object',
      description: '팀 멤버 배열 [{name, portrait}]',
    },
  },
};

/**
 * 기본 팀 섹션
 */
export const Default = {
  args: {
    title: 'TEAM',
    ceo: aboutCeo,
    members: aboutMembers,
  },
};
