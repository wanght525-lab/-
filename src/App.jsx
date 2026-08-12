import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import Aurora from './Aurora.jsx';
import EnergyProjectModal from './EnergyProjectModal.jsx';
import OptionWheel from './OptionWheel.jsx';
import StarBorder from './StarBorder.jsx';
import TextType from './TextType.jsx';
import TiltedCard from './TiltedCard.jsx';
import CareerModal from './CareerModal.jsx';
import companyProfileFloorCutoutSrc from './assets/company-profile/floor-cutout.png';
import companyDevelopmentCurveSrc from './assets/company-development/curve.svg';
import companyDevelopmentImageSrc from './assets/company-development/image-layer.png';
import companyDevelopmentMarker1Src from './assets/company-development/marker-1.svg';
import companyDevelopmentMarker2Src from './assets/company-development/marker-2.svg';
import companyDevelopmentMarker3Src from './assets/company-development/marker-3.svg';
import companyDevelopmentMarker4Src from './assets/company-development/marker-4.svg';
import companyDevelopmentMarker5Src from './assets/company-development/marker-5.svg';
import companyDevelopmentTimelineSrc from './assets/company-development/timeline.svg';
import careerCardBlueSrc from './assets/careers/card-blue.png';
import careerCardGreenSrc from './assets/careers/card-green.png';
import careerCardOrangeSrc from './assets/careers/card-orange.png';
import careerCardPinkSrc from './assets/careers/card-pink.png';
import careerCardPurpleSrc from './assets/careers/card-purple.png';
import projectArrowSrc from './assets/projects/project-arrow.svg';
import projectAutoServiceSrc from './assets/projects/project-auto-service.png';
import projectDriverHomeSrc from './assets/projects/project-driver-home.png';
import projectEllipseBlueSrc from './assets/projects/project-ellipse-blue.svg';
import projectEllipsePinkSrc from './assets/projects/project-ellipse-pink.svg';
import projectEllipsePurpleSrc from './assets/projects/project-ellipse-purple.svg';
import projectIndustrialSecuritySrc from './assets/projects/project-industrial-security.png';
import projectMallSrc from './assets/projects/project-mall.png';
import projectNewEnergySrc from './assets/projects/project-new-energy.png';
import projectOilSrc from './assets/projects/project-oil.png';
import projectStarSrc from './assets/projects/project-star.svg';
import service01Src from './assets/services/service-01.svg';
import service01ActiveSrc from './assets/services/service-01-active.svg';
import service02Src from './assets/services/service-02.svg';
import service02ActiveSrc from './assets/services/service-02-active.svg';
import service03Src from './assets/services/service-03.svg';
import service03ActiveSrc from './assets/services/service-03-active.svg';
import service04Src from './assets/services/service-04.svg';
import service04ActiveSrc from './assets/services/service-04-active.svg';
import service05Src from './assets/services/service-05.svg';
import service05ActiveSrc from './assets/services/service-05-active.svg';
gsap.registerPlugin(ScrollTrigger, CustomEase);

const companyProfileInOutEase = CustomEase.create('company-profile-in-out', '0.5,0,0.5,1');

const navItems = [
  { label: '首页', id: 'home' },
  { label: '公司简介', id: 'company-profile' },
  { label: '业务介绍', id: 'services' },
  { label: '项目介绍', id: 'projects' },
  { label: '公司发展节点', id: 'development' },
  { label: '工作环境', id: 'working-environment' },
  { label: '加入我们', id: 'careers' },
];

const services = [
  {
    id: 'consulting',
    number: '01',
    title: '咨询',
    icon: service01Src,
    activeIcon: service01ActiveSrc,
    column: 'left',
    description: '为中石化销售板块和系统外有关单位提供信息和数字化转型发展战略规划和架构设计。',
  },
  {
    id: 'design',
    number: '02',
    title: '设计',
    icon: service02Src,
    activeIcon: service02ActiveSrc,
    column: 'left',
    description: '提供公司产品及服务方案售前技术支持，拥有从设计、生产到运营的全过程产业链。',
  },
  {
    id: 'research',
    number: '03',
    title: '研发',
    icon: service03Src,
    activeIcon: service03ActiveSrc,
    column: 'center',
    description: '提供数智创新研究，包括传统业务与数字化技术的创新研究和研发、大数据应用实践研究和应用、智能化设备与设施研发、行业数智化解决方案的研究和应用。',
  },
  {
    id: 'delivery',
    number: '04',
    title: '交付',
    icon: service04Src,
    activeIcon: service04ActiveSrc,
    column: 'right',
    description: '提供应用开发和软件产品开发、测试、中心部署和企业属地运维技术指导和支持。',
  },
  {
    id: 'operations',
    number: '05',
    title: '运营',
    icon: service05Src,
    activeIcon: service05ActiveSrc,
    column: 'right',
    description: '提供应用运营支持，包括应用推广实施、培训、运维、需求及问题反馈等。',
  },
];

const serviceMotionTransition = {
  duration: 0.5,
  ease: [0, 0, 0.58, 1],
};

const projects = [
  {
    title: '易捷汽服项目',
    image: projectAutoServiceSrc,
    blurImage: projectEllipsePinkSrc,
    blurClassName: 'project-gaussian-blur-auto-service',
    imageClassName: 'project-card-image-auto-service',
    gradient: 'linear-gradient(180deg, rgba(255, 85, 221, 0.38), rgba(170, 3, 126, 0.38))',
    borderColor: '#fd51f4',
    borderGradient:
      'linear-gradient(180deg, #fd51f4 0%, rgba(169, 19, 162, 0.5) 26.88%, rgba(212, 43, 204, 0.6927) 55.07%, rgba(107, 19, 112, 0.22) 100%)',
    buttonGlow: '0 0 20px rgba(205, 1, 153, 0.5)',
    description:
      '中石化易捷旗下汽车服务品牌，提供洗车、保养、维修、美容等全链条汽服。依托加油站网点优势，标准化服务流程，让车主在加油同时享受便捷专业的汽车养护服务。',
  },
  {
    title: '新能源项目',
    image: projectNewEnergySrc,
    blurImage: projectStarSrc,
    blurClassName: 'project-gaussian-blur-new-energy',
    imageClassName: 'project-card-image-new-energy',
    gradient: 'linear-gradient(180deg, rgba(38, 216, 14, 0.3), rgba(16, 137, 0, 0.3))',
    borderColor: 'rgba(113, 254, 150, 0.63)',
    borderGradient:
      'linear-gradient(180deg, rgba(113, 254, 150, 0.63) 0%, rgba(17, 114, 43, 0.6169) 31.25%, rgba(37, 203, 81, 0.64) 65.87%, rgba(81, 153, 100, 0.18) 100%)',
    buttonGlow: '0 0 20px rgba(1, 205, 59, 0.5)',
    description:
      '聚焦光伏、储能、充换电等清洁能源领域，打造“源网荷储”一体化解决方案。通过智能能源管理平台，实现多能互补与高效调度，助力企业降碳减排，构建绿色低碳的新型能源体系。',
  },
  {
    title: '中石化油品项目',
    image: projectOilSrc,
    imageClassName: 'project-card-image-oil',
    blurClassName: 'project-gaussian-blur-oil',
    gradient: 'linear-gradient(180deg, rgba(255, 105, 120, 0.38), rgba(146, 4, 18, 0.38))',
    borderColor: 'rgba(251, 143, 143, 0.73)',
    borderGradient:
      'linear-gradient(180deg, rgba(251, 143, 143, 0.73) 0%, rgba(170, 25, 25, 0.3) 26.42%, rgba(225, 40, 40, 0.63) 61.66%, #570c0c 100%)',
    buttonGlow: '0 0 20px rgba(205, 15, 1, 0.5)',
    description:
      '依托中石化完善的油品供应链体系，提供高品质燃油产品与加注服务。严格品控保障油品质量，智慧加油站提升消费体验，为车主出行提供可靠能源保障。',
  },
  {
    title: '工控安全安防项目',
    image: projectIndustrialSecuritySrc,
    blurImage: projectEllipsePurpleSrc,
    blurClassName: 'project-gaussian-blur-industrial-security',
    imageClassName: 'project-card-image-industrial-security',
    gradient: 'linear-gradient(180deg, rgba(190, 105, 255, 0.38), rgba(77, 4, 146, 0.38))',
    borderColor: 'rgba(210, 126, 255, 0.84)',
    borderGradient:
      'linear-gradient(180deg, rgba(210, 126, 255, 0.84) 0%, rgba(96, 28, 132, 0.59) 26.84%, rgba(148, 38, 207, 0.67) 54.42%, rgba(63, 13, 123, 0.59) 100%)',
    buttonGlow: '0 0 20px rgba(137, 1, 205, 0.5)',
    description:
      '针对工业控制系统网络安全需求，提供边界防护、入侵检测、安全审计等一体化解决方案。构建纵深防御体系，保障生产设施稳定运行，筑牢工业信息安全防线。',
  },
  {
    title: '易捷线上商城项目',
    image: projectMallSrc,
    blurImage: projectEllipseBlueSrc,
    blurClassName: 'project-gaussian-blur-mall',
    imageClassName: 'project-card-image-mall',
    gradient: 'linear-gradient(180deg, rgba(85, 193, 255, 0.38), rgba(3, 61, 170, 0.38))',
    borderColor: '#85beff',
    borderGradient:
      'linear-gradient(180deg, #85beff 0%, rgba(17, 92, 177, 0.65) 28.11%, rgba(36, 116, 208, 0.7657) 51.87%, rgba(51, 15, 119, 0.5) 100%)',
    buttonGlow: '0 0 20px rgba(1, 76, 205, 0.5)',
    description:
      '中石化易捷旗下电商平台，精选万余种商品涵盖日用、食品、车品等品类。线上下单配送到家或到店自提，融合会员权益体系，打造“人车生活”一站式消费场景。',
  },
  {
    title: '中石化司机之家',
    image: projectDriverHomeSrc,
    imageClassName: 'project-card-image-driver-home',
    blurClassName: 'project-gaussian-blur-driver-home',
    gradient: 'linear-gradient(180deg, rgba(85, 255, 232, 0.38), rgba(3, 162, 170, 0.38))',
    borderColor: 'rgba(59, 230, 210, 0.76)',
    borderGradient:
      'linear-gradient(180deg, rgba(59, 230, 210, 0.76) 0%, rgba(6, 162, 144, 0.38) 28.74%, rgba(35, 210, 189, 0.8) 54.42%, rgba(6, 105, 94, 0.76) 100%)',
    buttonGlow: '0 0 20px rgba(1, 171, 205, 0.5)',
    description:
      '面向货运司机群体，打造集休息、餐饮、加油、维修于一体的综合服务驿站。提供暖心便民服务与数字化会员权益，改善司机从业环境，传递行业人文关怀。',
  },
];

const scrollingProjects = [...projects, ...projects];

const companyDevelopmentMilestones = [
  {
    date: '2022.3',
    title: '公司成立',
    description: '中国互联网起始阶段的概况20世纪90年代',
    marker: companyDevelopmentMarker1Src,
    className: 'development-milestone-1',
  },
  {
    date: '2022.6',
    title: '互联网监管',
    description: '政府在互联网发展中的监管角色随着互联网的不断发展',
    marker: companyDevelopmentMarker2Src,
    className: 'development-milestone-2',
  },
  {
    date: '2023.4',
    title: '摸索成长期',
    description: '中国互联网行业处于探索成长期',
    marker: companyDevelopmentMarker3Src,
    className: 'development-milestone-3',
  },
  {
    date: '2024.6',
    title: '快速发展期',
    description: '这一时期，移动互联网的兴起带来了巨大的变革',
    marker: companyDevelopmentMarker4Src,
    className: 'development-milestone-4',
  },
  {
    date: '2025.9',
    title: '成熟繁荣期',
    description: '互联网经济的规模迅速扩大，“互联网＋”成为国家战略',
    marker: companyDevelopmentMarker5Src,
    className: 'development-milestone-5',
  },
];

const workingEnvironments = [
  {
    id: 'exterior',
    label: '公司外景',
    description: '建筑外景作为空间第一视觉印象，展现整体形象与气质。外立面结合现代设计语言，线条简洁大气，景观绿植有序排布，步行通道宽敞通透，预留充足停车与访客等候区域。合理规划人车动线，实现人流车流分流，保障通行安全。夜间配套景观照明，提升氛围感与辨识度。外景兼顾展示性与实用性，承接访客第一观感，打造整洁大气、兼具美学与功能性的外部界面，传递专业稳健的品牌形象。',
  },
  {
    id: 'stage',
    label: '公司前台',
    description: '前台是空间接待核心，承担访客引导、形象展示功能。整体布局开阔通透，接待台面尺度适宜，背景墙融合品牌标识，塑造直观视觉焦点。配套访客等候座椅、自助饮水、信息展示设施，动线简洁，访客抵达后可快速完成登记接待。区域降噪处理，营造安静有序氛围。兼顾礼仪接待与门禁管理需求，实现访客分流、信息登记、咨询引导一体化，以精致规整的环境，建立访客对场所的初次良好认知。',
  },
  {
    id: 'working-area',
    label: '公司工作区',
    description: '开放式工作区为员工主要办公场景，侧重高效协作与舒适体验。模块化工位规整排布，预留充足通行间距，保障采光通风。配备办公插座、收纳柜体、文件置物空间，满足日常办公所需。区域划分协作交流点位与安静办公地带，平衡沟通需求与专注办公。灯光采用柔和护眼照明，降噪设计降低相互干扰。灵活适配团队日常办公、短时讨论，打造开放包容、秩序井然，兼顾专注工作与轻量交流的办公场景。',
  },
  {
    id: 'conference-room',
    label: '公司会议室',
    description: '会议室满足研讨、方案评审、商务洽谈、线上会议多元需求。设置多种规格，适配小型研讨至多人会议场景。室内配备高清显示屏、视频会议设备、音响与书写白板，布线隐蔽整洁。桌椅布局灵活可调，隔音墙体保障空间私密性，避免声音相互干扰。采光与温控系统完善，营造舒适洽谈环境。规范的会议空间支撑内部工作沟通与外部商务会晤，保障交流高效开展，助力观点研讨、方案落地与商务对接。',
  },
  {
    id: 'atrium',
    label: '公司中庭',
    description: '中庭作为建筑内部核心共享空间，起到空间枢纽、缓冲过渡作用。通高设计引入自然采光，搭配景观造景，打破封闭办公环境的压抑感。连通各个功能区域，承担人流集散、短时休憩功能。可作为临时小型分享、社群活动场地。开阔的尺度舒缓办公疲劳，形成视觉景观核心。衔接前台、工作区与公共区域，优化空间动线，打造松弛通透的室内绿洲，提升整体空间层次感与体验质感。',
  },
  {
    id: 'gym',
    label: '公司健身房',
    description: '健身房为员工配套休闲运动空间，倡导健康工作生活方式。场地划分有氧、力量训练区域，合理摆放跑步机、力量器械等设备，器械间距充足，保障运动安全。配备更衣、储物配套设施，通风与新风系统持续运作，维持空气清新。地面采用专业防滑减震材质，降低运动损伤风险。合理规划开放时段，方便员工工作间隙锻炼。丰富员工休闲选择，舒缓工作压力，增强场所归属感，构建健康多元的配套生态。',
  },
];

const workingEnvironmentLabels = workingEnvironments.map(({ label }) => label);
const workingEnvironmentTransitions = [
  {
    id: 'stage',
    forwardSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%E5%A4%96%E6%99%AF-%E5%89%8D%E5%8F%B0.mp4',
    reverseSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%EF%BC%88%E5%80%92%E6%94%BE%EF%BC%89%E5%A4%96%E6%99%AF-%E5%89%8D%E5%8F%B0.mp4',
  },
  {
    id: 'working-area',
    forwardSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%E5%89%8D%E5%8F%B0-%E5%B7%A5%E4%BD%9C%E5%8C%BA.mp4',
    reverseSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%EF%BC%88%E5%80%92%E6%94%BE%EF%BC%89%E5%89%8D%E5%8F%B0-%E5%B7%A5%E4%BD%9C%E5%8C%BA1.mp4',
  },
  {
    id: 'conference-room',
    forwardSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%E5%B7%A5%E4%BD%9C%E5%8C%BA-%E4%BC%9A%E8%AE%AE%E5%AE%A4.mp4',
    reverseSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%EF%BC%88%E5%80%92%E6%94%BE%EF%BC%89%E5%B7%A5%E4%BD%9C%E5%8C%BA-%E4%BC%9A%E8%AE%AE%E5%AE%A4.mp4',
  },
  {
    id: 'atrium',
    forwardSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%E4%BC%9A%E8%AE%AE%E5%AE%A4-%E4%B8%AD%E5%BA%AD.mp4',
    reverseSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%EF%BC%88%E5%80%92%E6%94%BE%EF%BC%89%E4%BC%9A%E8%AE%AE%E5%AE%A4-%E4%B8%AD%E5%BA%AD.mp4',
  },
  {
    id: 'gym',
    forwardSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%E4%B8%AD%E5%BA%AD-%E5%81%A5%E8%BA%AB%E6%88%BF.mp4',
    reverseSrc: 'https://company-sn-video.oss-cn-guangzhou.aliyuncs.com/%EF%BC%88%E5%80%92%E6%94%BE%EF%BC%89%E4%B8%AD%E5%BA%AD-%E5%81%A5%E8%BA%AB%E6%88%BF.mp4',
  },
];
const initialEnvironmentVideoKey = `${workingEnvironmentTransitions[0].id}-forward`;
const workingEnvironmentDescriptionEnter = {
  opacity: [0, 1, 1],
  y: [200, 0, 0],
};
const workingEnvironmentDescriptionTransition = {
  opacity: {
    duration: 3,
    times: [0, 0.5154, 1],
    ease: ['easeOut', 'linear'],
  },
  y: {
    duration: 3,
    times: [0, 0.5154, 1],
    ease: ['easeOut', 'linear'],
  },
};

const careerTags = ['杭州', '全日制本科', '5 年以上'];
const careerCardEntryOffsets = {
  product: { x: '-4.25%', y: '372.45%' },
  project: { x: '103.75%', y: '315%' },
  ui: { x: '-112.25%', y: '332.55%' },
  operations: { x: '132.5%', y: '198%' },
  testing: { x: '-132.25%', y: '215.5%' },
  structure: { x: '94.25%', y: '81%' },
  research: { x: '-104.25%', y: '98.5%' },
};
const careerCardEntryTransition = {
  duration: 0.8,
  ease: 'easeIn',
};
const careerCharacterAngleKeys = [
  { angle: -180, sourceFrame: 377, spriteFrame: 0, direction: 'left' },
  { angle: -157.5, sourceFrame: 397, spriteFrame: 1, direction: 'left-up-1' },
  { angle: -135, sourceFrame: 407, spriteFrame: 2, direction: 'left-up' },
  { angle: -112.5, sourceFrame: 418, spriteFrame: 3, direction: 'up-left-1' },
  { angle: -90, sourceFrame: 428, spriteFrame: 4, direction: 'up' },
  { angle: -67.5, sourceFrame: 51, spriteFrame: 5, direction: 'up-right-1' },
  { angle: -45, sourceFrame: 81, spriteFrame: 6, direction: 'right-up' },
  { angle: -22.5, sourceFrame: 122, spriteFrame: 7, direction: 'right-up-1' },
  { angle: 0, sourceFrame: 153, spriteFrame: 8, direction: 'right' },
  { angle: 22.5, sourceFrame: 183, spriteFrame: 9, direction: 'right-down-1' },
  { angle: 45, sourceFrame: 214, spriteFrame: 10, direction: 'right-down' },
  { angle: 67.5, sourceFrame: 244, spriteFrame: 11, direction: 'down-right-1' },
  { angle: 90, sourceFrame: 275, spriteFrame: 12, direction: 'down' },
  { angle: 112.5, sourceFrame: 305, spriteFrame: 13, direction: 'down-left-1' },
  { angle: 135, sourceFrame: 326, spriteFrame: 14, direction: 'left-down' },
  { angle: 157.5, sourceFrame: 346, spriteFrame: 15, direction: 'left-down-1' },
];
const careerCharacterSourceFrames = [
  377, 384, 390, 397, 400, 404, 407, 411, 414, 418, 421, 425,
  428, 463, 16, 51, 61, 71, 81, 95, 108, 122, 132, 143,
  153, 163, 173, 183, 193, 204, 214, 224, 234, 244, 254, 265,
  275, 285, 295, 305, 312, 319, 326, 333, 339, 346, 356, 367,
];
const careerCharacterFrames = careerCharacterSourceFrames.map((sourceFrame, spriteFrame) => ({
  angle: -180 + spriteFrame * 7.5,
  sourceFrame,
  spriteFrame,
}));
const nearestAngle = (items, angle) => {
  let nearest = items[0];
  let nearestDistance = Infinity;
  for (const item of items) {
    const distance = Math.abs(((angle - item.angle + 540) % 360) - 180);
    if (distance < nearestDistance) {
      nearest = item;
      nearestDistance = distance;
    }
  }
  return nearest;
};
const productSkills = '1、熟练使用Axure、XMind、Visio等产品设计工具，可独立输出原型图、流程图、需求文档；2、掌握用户调研、需求挖掘、竞品分析方法，具备完整的产品迭代思维；3、熟悉互联网B端/C端产品逻辑，了解产品数据埋点、数据分析基础方法；4、具备基础的项目协调能力，熟悉产品研发全流程。';
const productRequirements = '1、本科及以上学历，3年以上互联网产品经理工作经验，有SAAS、数字化系统产品经验者优先；2、具备独立负责产品从需求调研、方案设计、落地迭代到数据复盘的全流程能力；3、逻辑思维清晰，善于拆解复杂业务问题，具备良好的文字功底和沟通协调能力；4、抗压能力强，能适配项目迭代节奏，有良好的团队协作意识；5、无不良从业记录，学习能力强，可快速适配新业务场景。';

const careerOpenings = [
  {
    title: '产品经理',
    description: '共 5 个项目 12 个产品岗位待入职',
    image: careerCardPurpleSrc,
    position: 'product',
    tags: careerTags,
    skills: productSkills,
    requirements: productRequirements,
  },
  {
    title: '项目经理',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardPinkSrc,
    position: 'project',
    tags: careerTags,
    skills: '1、精通敏捷、瀑布式项目管理模式，熟练掌握项目立项、排期、推进、验收、复盘全流程；2、熟练使用Jira、Teambition、飞书项目等项目管理工具；3、具备需求拆解、进度管控、风险管控、资源协调能力；4、熟悉互联网软件研发流程，懂基础技术逻辑，可高效对接研发、产品、客户团队；5、具备项目成本、进度、质量全方位管控能力。',
    requirements: '1、本科及以上学历，4年以上互联网项目管理经验，有ToB项目、政企项目管理经验优先；2、具备独立统筹中小型项目落地的能力，可有效把控项目进度、质量、风险；3、沟通协调能力优秀，可高效对接内外部资源，解决项目推进卡点；4、具备较强的数据分析、复盘总结能力，持续优化项目管理流程；5、责任心强，抗压能力突出，具备优秀的团队管理和统筹能力。',
  },
  {
    title: 'UI 设计师',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardGreenSrc,
    position: 'ui',
    tags: careerTags,
    skills: productSkills,
    requirements: productRequirements,
  },
  {
    title: '运维专家',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardOrangeSrc,
    position: 'operations',
    tags: careerTags,
    skills: '1、精通Linux、Windows服务器搭建、配置、维护和故障排查；2、熟练掌握阿里云/腾讯云主流云服务器、容器、负载均衡等云产品运维；3、精通Docker、K8s容器化部署与运维，熟悉微服务集群运维方案；4、掌握日志收集、监控告警体系搭建，熟练使用Prometheus、Grafana等工具；5、具备网络架构维护、服务器安全加固、数据备份与恢复能力，熟悉自动化运维脚本编写。',
    requirements: '1、本科及以上学历，5年以上互联网运维工作经验，有中大型项目运维经验者优先；2、精通服务器、网络、容器运维核心技术，可独立处理各类线上运维故障；3、具备运维体系搭建、自动化运维优化、故障复盘优化能力；4、熟悉网络安全规范，具备服务器安全防护、风险排查能力；5、工作严谨负责，具备7*24小时应急响应意识，抗压能力强。',
  },
  {
    title: '软件测试工程师',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardPinkSrc,
    position: 'testing',
    tags: careerTags,
    skills: '1、精通功能测试、接口测试、兼容性测试、回归测试流程，熟练编写测试用例、测试报告；2、掌握HTTP/HTTPS协议，熟练使用Postman、JMeter等接口测试工具；3、具备基础Linux命令操作能力，可进行简单日志排查；4、熟悉MySQL数据库，掌握基础增删改查语句，可完成数据校验测试；5、有自动化测试、性能测试基础经验者优先。',
    requirements: '1、本科及以上学历，2年以上互联网软件测试工作经验，有后端系统、小程序测试经验优先；2、熟悉完整的软件测试流程，可独立完成项目测试全流程工作；3、具备较强的问题排查能力、风险预判能力，能精准定位、反馈问题；4、工作严谨细致，责任心强，具备良好的文档撰写能力；5、善于沟通复盘，持续优化测试流程，具备团队协作精神。',
  },
  {
    title: '结构工程师',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardGreenSrc,
    position: 'structure',
    tags: careerTags,
    skills: '1、熟练使用SolidWorks、CAD、UG等结构设计软件，可独立完成产品结构建模、图纸绘制；2、熟悉塑胶、五金、钣金等常用材料特性及加工工艺；3、掌握产品结构设计、模具开发、样品打样、试产跟进全流程；4、熟悉产品安规标准、结构可靠性测试标准，可规避结构设计风险；5、具备结构优化、成本优化、工艺优化能力。',
    requirements: '1、本科及以上学历，机械结构相关专业，3年以上消费类电子产品、智能设备结构设计经验优先；2、精通各类结构加工工艺，能独立完成产品结构方案设计、图纸输出、模具对接；3、具备较强的结构问题分析、整改优化能力，可解决生产、测试中的结构故障；4、熟悉产品量产流程，可高效对接工厂、供应链完成落地量产；5、工作认真细致，具备良好的创新能力、沟通能力和团队协作能力。',
  },
  {
    title: '研发工程师',
    description: '共 5 个项目 12 个相关岗位待入职',
    image: careerCardBlueSrc,
    position: 'research',
    tags: careerTags,
    skills: '1、熟练掌握Java/Python/Go任意一种主流开发语言，具备扎实的编程基础；2、熟悉SpringBoot、MyBatis等主流开发框架，熟练掌握微服务架构基础；3、精通MySQL、Redis数据库，掌握缓存、事务、索引优化等技术；4、熟悉Linux开发环境，掌握Git版本控制工具；5、具备接口开发、数据对接、功能迭代开发能力，了解高并发、高可用技术方案。',
    requirements: '1、本科及以上学历，3年以上后端研发经验，有企业数字化、平台系统开发经验者优先；2、扎实的数据结构、算法、计算机网络基础知识，代码规范、整洁；3、可独立完成模块需求开发、bug修复、性能优化工作；4、具备良好的问题解决能力，能快速排查线上技术问题；5、热爱技术，主动学习新技术，具备良好的团队协作和抗压能力。',
  },
];

const heroAuroraColorStops = ['#7cff67', '#b497cf', '#5227ff'];
const companyProfileVideoSrc = 'https://company-build-video.oss-cn-guangzhou.aliyuncs.com/%E5%85%AC%E5%8F%B8%E5%A4%A7%E6%A5%BC%E8%A7%86%E9%A2%91%202.mp4';
const companyProfileDescription = '冠德数智科技（广州）有限公司是中国石化销售股份有限公司（以下简称“销售公司”）贯彻国家关于推动数字经济与实体经济深度融合的战略规划，落实中国石化集团公司党组大力推进数字化转型的部署要求，于2022年5月组建的全资子公司，是聚焦于数字化转型、专注于数智化技术研发和服务的数智化赋能科技、数智化专业运营公司。';

const resetVideoElement = (video) => {
  if (!video) return;

  video.pause();
  if (video.readyState > 0) {
    video.currentTime = 0;
  }
};

function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [isEnergyModalOpen, setIsEnergyModalOpen] = useState(false);
  const [energyModalScale, setEnergyModalScale] = useState(1);
  const [activeCareer, setActiveCareer] = useState(null);
  const [exitingCareerPosition, setExitingCareerPosition] = useState(null);
  const [careerModalScale, setCareerModalScale] = useState(1);
  const [activeEnvironmentIndex, setActiveEnvironmentIndex] = useState(0);
  const [activeEnvironmentVideo, setActiveEnvironmentVideo] = useState(initialEnvironmentVideoKey);
  const [environmentVideosEnabled, setEnvironmentVideosEnabled] = useState(false);
  const [isEnvironmentTransitioning, setIsEnvironmentTransitioning] = useState(false);
  const [isDesktopCareerLayout, setIsDesktopCareerLayout] = useState(
    () => window.matchMedia('(min-width: 1025px)').matches,
  );
  const floatingNavRef = useRef(null);
  const companyProfileRef = useRef(null);
  const companyProfileVideoRef = useRef(null);
  const companyDevelopmentRef = useRef(null);
  const workingEnvironmentRef = useRef(null);
  const environmentVideoRefs = useRef({});
  const energyModalTriggerRef = useRef(null);
  const careerModalTriggerRef = useRef(null);
  const careerCharacterRef = useRef(null);
  const careersSectionRef = useRef(null);
  const careerCardsInView = useInView(careersSectionRef, { amount: 0.18 });
  const careerCharacterInView = useRef(false);

  const activeNavItem = navItems.find((item) => item.id === activeSection) ?? navItems[0];
  const activeEnvironment = workingEnvironments[activeEnvironmentIndex];

  const calculateEnergyModalScale = () => Math.min(
    1,
    Math.max(0.28, (window.innerWidth - 32) / 1000),
    Math.max(0.28, (window.innerHeight - 32) / 770),
  );

  const calculateCareerModalScale = () => (
    window.innerWidth > 1024
      ? Math.min(1, window.innerWidth / 1920, (window.innerHeight - 32) / 800)
      : Math.min(1, (window.innerWidth - 32) / 640, (window.innerHeight - 32) / 800)
  );

  const handleEnvironmentChange = (index) => {
    if (
      isEnvironmentTransitioning
      || index === activeEnvironmentIndex
      || Math.abs(index - activeEnvironmentIndex) !== 1
    ) {
      return;
    }

    const isForward = index > activeEnvironmentIndex;
    const transitionIndex = isForward ? activeEnvironmentIndex : index;
    const transition = workingEnvironmentTransitions[transitionIndex];
    const direction = isForward ? 'forward' : 'reverse';
    const nextVideoKey = `${transition.id}-${direction}`;
    const nextVideo = environmentVideoRefs.current[nextVideoKey];
    const previousVideo = environmentVideoRefs.current[activeEnvironmentVideo];

    if (!nextVideo) return;

    previousVideo?.pause();
    nextVideo.pause();
    nextVideo.defaultMuted = true;
    nextVideo.muted = true;
    if (nextVideo.readyState > 0) {
      nextVideo.currentTime = 0;
    }

    setActiveEnvironmentVideo(nextVideoKey);
    setActiveEnvironmentIndex(index);
    setIsEnvironmentTransitioning(true);

    nextVideo.play().catch(() => {
      setIsEnvironmentTransitioning(false);
    });
  };

  const isEnvironmentItemDisabled = (index, selectedIndex) => (
    isEnvironmentTransitioning
    || Math.abs(index - selectedIndex) > 1
  );

  const openEnergyProjectModal = (event) => {
    energyModalTriggerRef.current = event.currentTarget;
    setEnergyModalScale(calculateEnergyModalScale());
    setIsEnergyModalOpen(true);
  };

  const closeEnergyProjectModal = () => {
    setIsEnergyModalOpen(false);
    window.requestAnimationFrame(() => energyModalTriggerRef.current?.focus());
  };

  const openCareerModal = (opening, event) => {
    careerModalTriggerRef.current = event.currentTarget;
    setExitingCareerPosition(null);
    setCareerModalScale(calculateCareerModalScale());
    setActiveCareer(opening);
  };

  const closeCareerModal = () => {
    setExitingCareerPosition(activeCareer?.position ?? null);
    setActiveCareer(null);
  };

  const handleCareerModalExitComplete = () => {
    setExitingCareerPosition(null);
    window.requestAnimationFrame(() => careerModalTriggerRef.current?.focus());
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1025px)');
    const handleChange = (event) => setIsDesktopCareerLayout(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isEnergyModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleResize = () => setEnergyModalScale(calculateEnergyModalScale());
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeEnergyProjectModal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEnergyModalOpen]);

  useEffect(() => {
    if (!activeCareer) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleResize = () => setCareerModalScale(calculateCareerModalScale());
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeCareerModal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCareer]);

  useEffect(() => {
    const character = careerCharacterRef.current;
    const canvas = character?.querySelector('.careers-character-canvas');
    const context = canvas?.getContext('2d');
    if (!character || !canvas || !context) return undefined;

    const sprite = new Image();
    let animationFrame = 0;
    let currentAngle = null;
    let targetAngle = null;
    let previousTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let renderedFrame = -1;
    let spriteReady = false;
    let spriteRequested = false;
    const loadSprite = () => {
      if (spriteRequested) return;
      spriteRequested = true;
      sprite.src = '/character-look/sprite.webp';
      sprite.decode().then(() => {
        spriteReady = true;
        if (targetAngle !== null && !animationFrame) {
          animationFrame = window.requestAnimationFrame(renderCharacter);
        }
      }).catch(() => {});
    };
    const resetCharacter = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      currentAngle = null;
      targetAngle = null;
      previousTime = 0;
      renderedFrame = -1;
      character.classList.remove('is-looking');
      character.dataset.direction = 'center';
      character.dataset.frame = 'front';
      character.dataset.sourceFrame = '0';
    };
    const renderCharacter = (time) => {
      if (targetAngle === null) return;

      const elapsed = previousTime ? Math.min(time - previousTime, 32) : 16;
      const rect = character.getBoundingClientRect();
      const dx = pointerX - (rect.left + rect.width * 0.5);
      const dy = pointerY - (rect.top + rect.height * 0.15);
      if (Math.hypot(dx, dy) <= Math.max(56, rect.height * 0.08)) {
        resetCharacter();
        return;
      }
      targetAngle = Math.atan2(dy, dx) * 180 / Math.PI;
      const delta = ((targetAngle - currentAngle + 540) % 360) - 180;
      const easedDelta = delta * (1 - Math.exp(-elapsed / 72));
      const maxStep = elapsed * 0.45;
      currentAngle += Math.sign(easedDelta) * Math.min(Math.abs(easedDelta), maxStep);
      previousTime = time;

      const frame = nearestAngle(careerCharacterFrames, currentAngle);
      const direction = nearestAngle(careerCharacterAngleKeys, currentAngle);
      const position = ((currentAngle + 180) % 360 + 360) % 360 / 7.5;
      const spriteFrame = Math.round(position) % 48;
      if (spriteReady && spriteFrame !== renderedFrame) {
        context.globalCompositeOperation = 'copy';
        context.drawImage(sprite, spriteFrame % 8 * 450, Math.floor(spriteFrame / 8) * 800, 450, 800, 0, 0, 450, 800);
        context.globalCompositeOperation = 'source-over';
        renderedFrame = spriteFrame;
      }
      if (spriteReady) character.classList.add('is-looking');
      character.dataset.direction = direction.direction;
      character.dataset.frame = String(frame.spriteFrame);
      character.dataset.sourceFrame = String(frame.sourceFrame);

      if (Math.abs(delta) > 0.1) {
        animationFrame = window.requestAnimationFrame(renderCharacter);
      } else {
        currentAngle = targetAngle;
        animationFrame = 0;
      }
    };
    const updateTarget = (x, y) => {
      pointerX = x;
      pointerY = y;
      if (currentAngle === null) {
        const rect = character.getBoundingClientRect();
        currentAngle = Math.atan2(y - (rect.top + rect.height * 0.15), x - (rect.left + rect.width * 0.5)) * 180 / Math.PI;
        targetAngle = currentAngle;
      }
      if (!animationFrame) animationFrame = window.requestAnimationFrame(renderCharacter);
    };
    const handlePointerMove = (event) => {
      if (!careerCharacterInView.current) return;
      loadSprite();
      updateTarget(event.clientX, event.clientY);
    };

    const observer = new IntersectionObserver(([entry]) => {
      careerCharacterInView.current = entry.isIntersecting;
      if (entry.isIntersecting) loadSprite();
      else resetCharacter();
    }, { rootMargin: '20% 0px' });

    observer.observe(character);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', resetCharacter);
    window.addEventListener('blur', resetCharacter);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      careerCharacterInView.current = false;
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', resetCharacter);
      window.removeEventListener('blur', resetCharacter);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.12, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const animatedSections = document.querySelectorAll('.hero, .projects-section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-runtime-visible', entry.isIntersecting);
      });
    });

    animatedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (floatingNavRef.current?.contains(event.target)) return;
      setMenuOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const section = companyProfileRef.current;
    const video = companyProfileVideoRef.current;

    if (!section || !video) return undefined;

    let isVisible = false;

    video.defaultMuted = true;
    video.muted = true;

    const playVideo = () => {
      if (!isVisible) return;

      video.play().catch(() => {
        // Muted inline playback can still be delayed until media data is ready.
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio > 0;

        if (isVisible) {
          playVideo();
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.01, 0.08] },
    );

    video.addEventListener('loadeddata', playVideo);
    video.addEventListener('canplay', playVideo);
    observer.observe(section);

    return () => {
      video.removeEventListener('loadeddata', playVideo);
      video.removeEventListener('canplay', playVideo);
      observer.disconnect();
      video.pause();
    };
  }, []);

  useEffect(() => {
    const section = companyProfileRef.current;

    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 761px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;
        const stage = section.querySelector('.company-profile-stage');
        const brand = section.querySelector('.company-profile-brand');
        const copy = section.querySelector('.company-profile-description');
        const mask = section.querySelector('.company-profile-mask');

        if (!stage || !brand || !copy || !mask) return undefined;

        if (!isDesktop || reduceMotion) {
          gsap.set(brand, {
            autoAlpha: 1,
            y: () => -(13 * stage.clientWidth) / 1920,
            zIndex: 4,
          });
          gsap.set(copy, { autoAlpha: 1, y: 0 });
          gsap.set(mask, { scaleY: 1497 / 525 });
          return undefined;
        }

        const canvasScale = () => stage.clientWidth / 1920;

        gsap.set(brand, {
          autoAlpha: 1,
          y: () => 383 * canvasScale(),
          zIndex: 1,
        });
        gsap.set(copy, {
          autoAlpha: 0,
          y: () => 203 * canvasScale(),
        });
        gsap.set(mask, {
          scaleY: 1,
          transformOrigin: '50% 100%',
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 3)}`,
            pin: stage,
            scrub: 0.45,
            invalidateOnRefresh: true,
            refreshPriority: 10,
            onEnter: () => setActiveSection('company-profile'),
            onEnterBack: () => setActiveSection('company-profile'),
          },
        });

        timeline
          .addLabel('board-two', 0)
          .to(brand, { y: 0, duration: 2, ease: companyProfileInOutEase }, 'board-two')
          .addLabel('board-three', 2)
          .set(brand, { zIndex: 4 }, 'board-three')
          .to(brand, {
            y: () => -13 * canvasScale(),
            duration: 1,
            ease: companyProfileInOutEase,
          }, 'board-three')
          .to(mask, {
            scaleY: 1497 / 525,
            duration: 1,
            ease: companyProfileInOutEase,
          }, 'board-three')
          .to(copy, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: companyProfileInOutEase,
          }, 'board-three');

        return () => timeline.kill();
      },
      section,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const section = companyDevelopmentRef.current;

    if (!section) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const timelinePath = '.company-development-timeline';
      const vectorLayer = '.company-development-curve';
      const labels = '.development-milestone';

      gsap.set(timelinePath, { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(vectorLayer, { autoAlpha: 0 });
      gsap.set(labels, { autoAlpha: 0, y: 24 });

      gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          toggleActions: 'restart none restart reset',
        },
      })
        .to(
          timelinePath,
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.4,
            ease: 'power2.inOut',
          },
          0,
        )
        .to(
          vectorLayer,
          {
            autoAlpha: 1,
            duration: 0.6,
            ease: 'power1.out',
          },
          0.8,
        )
        .to(
          labels,
          {
            y: 0,
            duration: 1.5,
            ease: 'power3.out',
          },
          1.5,
        )
        .to(
          labels,
          {
            autoAlpha: 1,
            duration: 1.2,
            ease: 'power2.out',
          },
          1.8,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = workingEnvironmentRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setEnvironmentVideosEnabled(entry.isIntersecting && entry.intersectionRatio > 0);
    }, { threshold: [0, 0.01] });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeSection === 'working-environment') {
      Object.values(environmentVideoRefs.current).forEach(resetVideoElement);
      setActiveEnvironmentVideo(initialEnvironmentVideoKey);
      setActiveEnvironmentIndex(0);
      setIsEnvironmentTransitioning(false);
    } else {
      Object.values(environmentVideoRefs.current).forEach((video) => video.pause());
      setIsEnvironmentTransitioning(false);
    }
  }, [activeSection]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const revealBlocks = gsap.utils.toArray(
        '.services-section .services-heading, .projects-section .section-heading, .working-environment-section .working-environment-heading, .careers-section .careers-heading',
      );

      revealBlocks.forEach((block, index) => {
        const section = block.closest('section') ?? block;
        const eyebrow = block.querySelector('.eyebrow');
        const title = block.querySelector('h2');
        const supporting = Array.from(
          block.querySelectorAll('p:not(.eyebrow)'),
        );

        gsap.set(eyebrow, { autoAlpha: 0, y: 34 });
        gsap.set(title, {
          autoAlpha: 0,
          y: 126,
          scale: 1.22,
          clipPath: 'inset(0 0 100% 0)',
          filter: 'blur(12px)',
          transformOrigin: '0% 100%',
        });
        gsap.set(supporting, { autoAlpha: 0, y: 58, filter: 'blur(10px)' });

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            toggleActions: 'restart none restart reset',
            refreshPriority: index + 20,
          },
        });

        tl.to(
          title,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            clipPath: 'inset(0 0 0% 0)',
            filter: 'blur(0px)',
            duration: 1.35,
            ease: 'power4.out',
          },
          0,
        )
          .to(
            eyebrow,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: 'power3.out',
            },
            0.18,
          )
          .to(
            supporting,
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.1,
              stagger: 0.1,
              ease: 'power3.out',
            },
            0.48,
          );
      });

      gsap.fromTo(
        '.project-marquee',
        {
          autoAlpha: 0,
          y: 96,
          scale: 0.965,
          clipPath: 'inset(12% 0 12% 0)',
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0 0% 0)',
          duration: 1.45,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.projects-section',
            start: 'top 56%',
            toggleActions: 'restart none restart reset',
            refreshPriority: 24,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id, behavior = 'smooth') => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = reduceMotion ? 'auto' : behavior;

    const target = document.getElementById(id);

    if (!target) {
      return false;
    }

    if (id === 'projects') {
      window.scrollTo({
        top: target.offsetTop,
        behavior: scrollBehavior,
      });
      return true;
    }

    target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    return true;
  };

  useEffect(() => {
    let frameId;
    let timeoutIds = [];

    const scrollToHashTarget = () => {
      const targetId = window.location.hash.replace('#', '');
      if (!targetId) return;
      if (navItems.some((item) => item.id === targetId)) {
        setActiveSection(targetId);
      }
      scrollToSection(targetId, 'auto');
    };

    const scheduleHashScroll = () => {
      scrollToHashTarget();
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timeoutIds = [80, 360, 900].map((delay) =>
        window.setTimeout(scrollToHashTarget, delay),
      );
    };

    frameId = window.requestAnimationFrame(scheduleHashScroll);
    window.addEventListener('hashchange', scheduleHashScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
      window.removeEventListener('hashchange', scheduleHashScroll);
    };
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setMenuOpen(false);

    if (scrollToSection(id)) {
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const supportsServiceHover = () => window.matchMedia('(min-width: 761px)').matches;

  const activateService = (serviceId) => {
    if (supportsServiceHover()) {
      setActiveService(serviceId);
    }
  };

  return (
    <div className="site-shell">
      <header
        ref={floatingNavRef}
        className={`floating-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="主导航"
        aria-hidden={isEnergyModalOpen || Boolean(activeCareer || exitingCareerPosition) || undefined}
      >
        <button
          className="current-section-pill"
          type="button"
          aria-label={`当前栏目：${activeNavItem.label}，${menuOpen ? '关闭' : '打开'}导航菜单`}
          aria-expanded={menuOpen}
          aria-controls="floating-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="current-section-dot" aria-hidden="true" />
          <span>{activeNavItem.label}</span>
        </button>

        <button
          className="floating-nav-toggle"
          type="button"
          aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={menuOpen}
          aria-controls="floating-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>

        <nav
          id="floating-nav-menu"
          className="floating-nav-menu"
          aria-label="页面栏目"
          aria-hidden={!menuOpen}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? 'is-active' : ''}
                aria-current={isActive ? 'page' : undefined}
                tabIndex={menuOpen ? undefined : -1}
                onClick={(event) => handleNavClick(event, item.id)}
              >
                <span>{item.label}</span>
                <span className="floating-nav-menu-dot" aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </header>

      <main aria-hidden={isEnergyModalOpen || Boolean(activeCareer || exitingCareerPosition) || undefined}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-aurora-backdrop" aria-hidden="true">
            <Aurora
              colorStops={heroAuroraColorStops}
              blend={0.5}
              amplitude={1}
              speed={0.5}
            />
            <div className="hero-grid" />
          </div>

          <div className="container hero-content">
            <p className="eyebrow">Digital Intelligence · Energy Services</p>
            <h1 id="hero-title">
              <TextType
                text="打造数字化转型驱动标杆"
                typingSpeed={95}
                initialDelay={250}
              />
              <TextType
                text="数智服务美好生活"
                typingSpeed={95}
                initialDelay={2550}
                showCursor
                hideCursorOnComplete
              />
            </h1>
            <p className="hero-subtitle">
              聚焦数字化转型，专注数智化技术研发与专业运营，以科技赋能业务升级。
            </p>
            <div className="hero-actions">
              <StarBorder
                as="a"
                className="hero-project-button"
                color="#c45cff"
                speed="5s"
                thickness={3}
                href="#projects"
              >
                查看项目
              </StarBorder>
            </div>
          </div>
        </section>

        <section
          id="company-profile"
          ref={companyProfileRef}
          className="company-profile-section"
          aria-labelledby="company-profile-title"
        >
          <div className="company-profile-stage">
            <video
              ref={companyProfileVideoRef}
              className="company-profile-video"
              src={companyProfileVideoSrc}
              aria-hidden="true"
              autoPlay
              disablePictureInPicture
              disableRemotePlayback
              loop
              muted
              playsInline
              preload="metadata"
            />
            <div className="company-profile-brand">
              <h2 id="company-profile-title">冠德数智科技</h2>
              <p>Guande Digital Intelligence Technology</p>
            </div>
            <img
              className="company-profile-floor-cutout"
              src={companyProfileFloorCutoutSrc}
              alt=""
              aria-hidden="true"
            />
            <div className="company-profile-mask" aria-hidden="true" />
            <p className="company-profile-description">{companyProfileDescription}</p>
          </div>
        </section>

        <section id="services" className="services-section" aria-labelledby="services-title">
          <div className="container">
            <div className="services-heading">
              <p className="eyebrow">ABOUT GUANDE</p>
              <h2 id="services-title">业务介绍</h2>
              <p>以咨询、设计、研发、交付、运营构成完整服务链路，支撑企业数智化转型。</p>
            </div>

            <div
              className={`services-grid ${activeService ? `is-active-${activeService}` : ''}`.trim()}
              aria-label="业务介绍"
              onMouseLeave={() => setActiveService(null)}
            >
              {services.map((service) => {
                const isActive = activeService === service.id;
                const isCoveredSibling = activeService
                  && services.find((item) => item.id === activeService)?.column === service.column
                  && !isActive;

                return (
                  <motion.button
                    className={`service-card service-card--${service.id} ${isActive ? 'is-active' : ''}`.trim()}
                    type="button"
                    key={service.id}
                    layout
                    transition={serviceMotionTransition}
                    animate={{
                      opacity: isCoveredSibling ? 0 : 1,
                      y: isCoveredSibling ? 24 : 0,
                    }}
                    aria-expanded={isActive}
                    onMouseEnter={() => activateService(service.id)}
                    onFocus={() => activateService(service.id)}
                    onBlur={() => setActiveService(null)}
                  >
                    <span className="service-card-content">
                      <span className="service-card-number-stack" aria-hidden="true">
                        <img className="service-card-number" src={service.icon} alt="" />
                        <img className="service-card-number service-card-number--active" src={service.activeIcon} alt="" />
                      </span>
                      <span className="sr-only">{service.number}</span>
                      <span className="service-card-title">{service.title}</span>
                    </span>
                    <span className="service-card-description">{service.description}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section page-section" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Project introduction</p>
              <h2 id="projects-title">项目介绍</h2>
              <p>围绕能源、风险、安全、消费与车主服务场景，构建可持续的数智化业务能力。</p>
            </div>
          </div>

          <div className="project-marquee" aria-label="项目卡片自动展示">
            <div className="project-track">
              {scrollingProjects.map((project, index) => {
                const isNewEnergyProject = project.title === '新能源项目';

                return (
                  <TiltedCard
                    ariaLabel={isNewEnergyProject ? '打开新能源项目详情' : undefined}
                    className={`project-card ${isNewEnergyProject ? 'is-interactive' : ''}`.trim()}
                    key={`${project.title}-${index}`}
                    onClick={isNewEnergyProject ? openEnergyProjectModal : undefined}
                    onKeyDown={isNewEnergyProject ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        openEnergyProjectModal(event);
                      }
                    } : undefined}
                    role={isNewEnergyProject ? 'button' : undefined}
                    tabIndex={isNewEnergyProject ? 0 : undefined}
                    foregroundContent={(
                      <span className="project-visual" aria-hidden="true">
                        {project.blurImage ? (
                          <img
                            className={`project-gaussian-blur project-gaussian-blur-image ${project.blurClassName}`}
                            src={project.blurImage}
                            alt=""
                          />
                        ) : project.blurClassName ? (
                          <span className={`project-gaussian-blur ${project.blurClassName}`} />
                        ) : null}
                        <img
                          className={`project-card-image ${project.imageClassName}`}
                          src={project.image}
                          alt=""
                        />
                      </span>
                    )}
                    style={{
                      '--project-gradient': project.gradient,
                      '--project-border-color': project.borderColor,
                      '--project-border-gradient': project.borderGradient,
                      '--project-button-glow': project.buttonGlow,
                    }}
                  >
                    <span className="project-visual-reserve" aria-hidden="true" />
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="project-card-button">
                      了解详情
                      <img src={projectArrowSrc} alt="" aria-hidden="true" />
                    </span>
                  </TiltedCard>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="development"
          ref={companyDevelopmentRef}
          className="company-development-section"
          aria-labelledby="development-title"
        >
          <div className="company-development-image-layer" aria-hidden="true">
            <img src={companyDevelopmentImageSrc} alt="" />
          </div>

          <img
            className="company-development-curve"
            src={companyDevelopmentCurveSrc}
            alt=""
            aria-hidden="true"
          />

          <div className="company-development-mask" aria-hidden="true" />

          <div className="company-development-inner">
            <div className="company-development-heading">
              <p className="company-development-eyebrow">The node of the company's development</p>
              <h2 id="development-title">公司发展节点</h2>
              <p>列举公司主要重要发展的节点，公司稳步发展中</p>
            </div>

            <img
              className="company-development-timeline"
              src={companyDevelopmentTimelineSrc}
              alt=""
              aria-hidden="true"
            />

            <ol className="development-milestones" aria-label="公司发展节点">
              {companyDevelopmentMilestones.map((milestone) => (
                <li
                  className={`development-milestone ${milestone.className}`}
                  key={`${milestone.date}-${milestone.title}`}
                >
                  <img
                    className="development-milestone-marker"
                    src={milestone.marker}
                    alt=""
                    aria-hidden="true"
                  />
                  <div className="development-milestone-copy">
                    <time>{milestone.date}</time>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="working-environment"
          ref={workingEnvironmentRef}
          className="working-environment-section"
          aria-labelledby="working-environment-title"
        >
          <div className="container working-environment-heading">
            <p className="eyebrow">WORKING ENVIRONMENT</p>
            <h2 id="working-environment-title">工作环境</h2>
            <p>我们坐落在广州琶洲 CBD 区域，提供高级舒适的工作环境，创造更优质的价值</p>
          </div>

          <div className="working-environment-stage">
            <div
              className="working-environment-gallery"
              aria-busy={isEnvironmentTransitioning}
            >
              {workingEnvironmentTransitions.flatMap((transition, transitionIndex) => (
                ['forward', 'reverse'].map((direction) => {
                  const videoKey = `${transition.id}-${direction}`;
                  const isAdjacentTransition = (
                    transitionIndex === activeEnvironmentIndex
                    || transitionIndex === activeEnvironmentIndex - 1
                  );

                  if (!environmentVideosEnabled || !isAdjacentTransition) return null;

                  return (
                    <video
                      key={videoKey}
                      ref={(element) => {
                        if (element) {
                          environmentVideoRefs.current[videoKey] = element;
                        } else {
                          delete environmentVideoRefs.current[videoKey];
                        }
                      }}
                      className={`working-environment-video${activeEnvironmentVideo === videoKey ? ' is-active' : ''}`}
                      src={transition[`${direction}Src`]}
                      aria-hidden="true"
                      disablePictureInPicture
                      disableRemotePlayback
                      muted
                      playsInline
                      preload="auto"
                      onLoadedData={(event) => {
                        event.currentTarget.defaultMuted = true;
                        event.currentTarget.muted = true;
                      }}
                      onEnded={() => setIsEnvironmentTransitioning(false)}
                      onError={() => setIsEnvironmentTransitioning(false)}
                    />
                  );
                })
              ))}
            </div>

            <div className="working-environment-wheel-shell">
              <OptionWheel
                items={workingEnvironmentLabels}
                selectedIndex={activeEnvironmentIndex}
                isItemDisabled={isEnvironmentItemDisabled}
                textColor="rgba(255, 255, 255, 0.46)"
                activeColor="#ffffff"
                side="left"
                fontSize={7 / 3}
                spacing={1.5}
                curve={1}
                tilt={7}
                blur={2}
                fade={0.22}
                minOpacity={0.08}
                smoothing={300}
                inset={20}
                className="working-environment-wheel"
                ariaLabel="切换工作环境视频"
                onChange={handleEnvironmentChange}
              />
            </div>

            <div className="working-environment-description" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeEnvironment.id}
                  initial={{ opacity: 0, y: 200 }}
                  animate={activeSection === 'working-environment'
                    ? workingEnvironmentDescriptionEnter
                    : { opacity: 0, y: 200 }}
                  exit={{
                    opacity: 0,
                    y: 200,
                    transition: { duration: 0.22, ease: 'easeIn' },
                  }}
                  transition={activeSection === 'working-environment'
                    ? workingEnvironmentDescriptionTransition
                    : { duration: 0.22, ease: 'easeIn' }}
                >
                  {activeEnvironment.description}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="sr-only" aria-live="polite">
              {isEnvironmentTransitioning
                ? `正在切换至：${activeEnvironment.label}`
                : `当前展示：${activeEnvironment.label}`}
            </p>
          </div>
        </section>

        <section
          ref={careersSectionRef}
          id="careers"
          className="careers-section"
          aria-labelledby="careers-title"
        >
          <div className="careers-stage">
            <div className="careers-heading">
              <p className="eyebrow">JOIN US</p>
              <h2 id="careers-title">加入我们</h2>
              <p>我们招兵买马，共同进步；期待加入我们的大家庭</p>
            </div>

            <div className="career-cards" aria-label="招聘岗位">
              {careerOpenings.map((opening) => {
                const isModalPlaceholder = activeCareer?.position === opening.position;
                const isModalReturning = exitingCareerPosition === opening.position;
                const isTransitionActive = isModalPlaceholder || isModalReturning;
                const entryOffset = careerCardEntryOffsets[opening.position];
                const cardLayoutId = `career-card-shell-${opening.position}`;
                const imageLayoutId = `career-card-image-${opening.position}`;
                const cardVisual = (
                  <>
                    <motion.img
                      className="career-card-background"
                      src={opening.image}
                      alt=""
                      aria-hidden="true"
                      layoutId={imageLayoutId}
                      transition={{
                        layout: {
                          duration: prefersReducedMotion ? 0 : 0.4,
                          ease: 'easeOut',
                        },
                      }}
                    />
                    <span className="career-card-content">
                      <h3>{opening.title}</h3>
                      <p>{opening.description}</p>
                      <span className="career-card-cta">了解详情</span>
                    </span>
                  </>
                );

                return (
                  <motion.button
                    className={`career-card career-card--${opening.position} is-interactive ${isModalPlaceholder ? 'is-modal-placeholder' : ''} ${isModalReturning ? 'is-modal-returning' : ''}`.trim()}
                    key={opening.title}
                    type="button"
                    aria-label={`查看${opening.title}岗位详情`}
                    onClick={(event) => openCareerModal(opening, event)}
                    disabled={isTransitionActive || undefined}
                    initial={prefersReducedMotion ? false : 'collapsed'}
                    animate={careerCardsInView ? 'expanded' : 'collapsed'}
                    variants={{
                      collapsed: {
                        borderWidth: 0.3,
                        opacity: 0,
                        x: isDesktopCareerLayout ? entryOffset.x : 0,
                        y: isDesktopCareerLayout ? entryOffset.y : 0,
                      },
                      expanded: {
                        borderWidth: 1,
                        opacity: 1,
                        x: 0,
                        y: 0,
                      },
                    }}
                    transition={prefersReducedMotion ? { duration: 0 } : careerCardEntryTransition}
                    style={{
                      borderColor: 'transparent',
                      borderStyle: 'solid',
                      transformOrigin: 'top left',
                    }}
                  >
                    {!isModalPlaceholder ? (
                      <motion.span
                        className="career-card-shared-shell"
                        layoutId={cardLayoutId}
                        style={{
                          borderColor: 'rgba(255, 255, 255, 0.16)',
                          borderRadius: 'inherit',
                          borderStyle: 'solid',
                          borderWidth: 1,
                        }}
                        transition={{
                          layout: {
                            duration: prefersReducedMotion ? 0 : 0.4,
                            ease: 'easeOut',
                          },
                        }}
                      >
                        <motion.span
                          className="career-card-visual"
                          initial={false}
                          animate={careerCardsInView ? 'expanded' : 'collapsed'}
                          variants={{
                            collapsed: { scale: 0.3 },
                            expanded: { scale: 1 },
                          }}
                          whileHover={careerCardsInView && !isTransitionActive ? {
                            scale: 1.1,
                            transition: {
                              duration: prefersReducedMotion ? 0 : 0.26,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          } : undefined}
                          transition={prefersReducedMotion ? { duration: 0 } : careerCardEntryTransition}
                        >
                          {cardVisual}
                        </motion.span>
                      </motion.span>
                    ) : null}
                  </motion.button>
                );
              })}
            </div>

            <div
              ref={careerCharacterRef}
              className="careers-character"
              data-direction="center"
              data-frame="front"
              data-source-frame="0"
              aria-hidden="true"
            >
              <img
                className="careers-character-front"
                src="/character-look/frame_front.webp"
                alt=""
              />
              <canvas className="careers-character-canvas" width="450" height="800" />
            </div>
            <div className="careers-fade" aria-hidden="true" />
          </div>
        </section>

      </main>

      <AnimatePresence onExitComplete={handleCareerModalExitComplete}>
        {activeCareer ? (
          <CareerModal
            key={`career-modal-${activeCareer.position}`}
            opening={activeCareer}
            onClose={closeCareerModal}
            scale={careerModalScale}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isEnergyModalOpen ? (
          <EnergyProjectModal
            key="energy-project-modal"
            onClose={closeEnergyProjectModal}
            scale={energyModalScale}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
