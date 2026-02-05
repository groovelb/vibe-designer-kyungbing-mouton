/**
 * Landing Page 콘텐츠 데이터
 *
 * LandingPage에서 사용하는 이미지, 프로젝트 정보, 푸터 정보를 정의.
 * 컴포넌트와 데이터를 분리하여 콘텐츠 관리 용이성을 높인다.
 */

// 이미지 import
import projectImage1 from '../assets/content-img/Rectangle 5.png';
import projectImage2 from '../assets/content-img/Rectangle 6.png';
import projectImage3 from '../assets/content-img/Rectangle 14.png';
import projectImage4 from '../assets/content-img/Backgraund-8.png';
import heroImage from '../assets/content-img/Backgraund.png';

/** 히어로 섹션 데이터 */
export const landingHero = {
  backgroundImage: heroImage,
};

/** 프로젝트 공통 정보 */
const projectInfo = {
  works: 'NAVER 1784 3bf',
  location: 'Bundang-gu, Gyeonggi-do, Korea',
  area: '770sf',
  completionDate: 'Agust 2022',
  photographer: 'Mingu Kang',
  subtitle: 'From Embracing Green to Simplifying Green (HYPER GREEN)',
};

/** 프로젝트 공통 설명 */
const projectDescription = `The original Naver headquarters, Green Factory, was a groundbreaking space that integrated green elements into the office, embodying Naver's values and vision. As time has passed, the question arose: what should the green concept look like in Naver's new headquarters? This project began with that question, and we defined the green of Naver's new headquarters as HYPER GREEN, symbolizing a shift from 'Embracing Green' to 'Simplifying Green'. This new approach reflects a refined and evolved vision of integrating green elements into the workspace.`;

/** 프로젝트 목록 데이터 */
export const landingProjects = [
  {
    id: 'archive',
    image: projectImage1,
    title: 'ARCHIVE',
    year: '2025',
    projectInfo,
    description: projectDescription,
  },
  {
    id: 'deepbule-co-1',
    image: projectImage2,
    title: 'DEEPBULE_CO.',
    year: '2025',
    projectInfo,
    description: projectDescription,
  },
  {
    id: 'lab',
    image: projectImage3,
    title: 'LAB',
    year: '2025',
    projectInfo,
    description: projectDescription,
  },
  {
    id: 'deepbule-co-2',
    image: projectImage4,
    title: 'DEEPBULE_CO.',
    year: '2025',
    projectInfo,
    description: projectDescription,
  },
];

/** 푸터 연락처 데이터 */
export const landingFooterContact = {
  ceo: 'EH SANG LEE',
  phone: '02 000 0000',
  fax: '02 111 1111',
  website: 'www.muton.co.kr',
  email: 'muton@naver.com',
  address: '044 906-001-000-0000 123-2 1F',
};
