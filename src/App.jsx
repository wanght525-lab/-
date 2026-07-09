import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Aurora from './Aurora.jsx';
import StarBorder from './StarBorder.jsx';
import SpotlightCard from './SpotlightCard.jsx';
import TextType from './TextType.jsx';
import TiltedCard from './TiltedCard.jsx';
import companyDevelopmentCurveSrc from './assets/company-development/curve.svg';
import companyDevelopmentImageSrc from './assets/company-development/image-layer.png';
import companyDevelopmentMarker1Src from './assets/company-development/marker-1.svg';
import companyDevelopmentMarker2Src from './assets/company-development/marker-2.svg';
import companyDevelopmentMarker3Src from './assets/company-development/marker-3.svg';
import companyDevelopmentMarker4Src from './assets/company-development/marker-4.svg';
import companyDevelopmentMarker5Src from './assets/company-development/marker-5.svg';
import companyDevelopmentTimelineSrc from './assets/company-development/timeline.svg';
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

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: '首页', id: 'home' },
  { label: '关于冠德', id: 'about' },
  { label: '业务介绍', id: 'services' },
  { label: '项目介绍', id: 'projects' },
  { label: '公司发展节点', id: 'development' },
  { label: '当前工作', id: 'current-work' },
  { label: '招贤纳士', id: 'careers' },
  { label: '关于我们', id: 'about-us' },
];

const narrativeServices = [
  {
    title: '研发',
    variant: 'wide',
    description:
      '提供数智创新研究，包括传统业务与数字化技术的创新研究和研发、大数据应用实践研究和应用、智能化设备与设施研发、行业数智化解决方案的研究和应用。',
  },
  {
    title: '交付',
    variant: 'wide',
    description: '提供应用开发和和软件产品开发、测试、中心部署和企业属地运维技术指导和支持。',
  },
  {
    title: '咨询',
    description: '为中石化销售板块和系统外有关单位提供信息和数字化转型发展战略规划和',
    descriptionTail: '架构设计',
  },
  {
    title: '设计',
    description: '提供公司产品及服务方案售前技术支持，拥有从设计，生产到运营的',
    descriptionTail: '全过程产业链。',
  },
  {
    title: '运营',
    description: '提供应用运营支持，包括应用推广实施、培训、运维、需求及问题反馈等。',
  },
];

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

const placeholderSections = [
  {
    id: 'current-work',
    eyebrow: 'Current Work',
    title: '当前工作',
    description: '这里预留公司当前重点工作、项目推进和阶段成果，后续可扩展为专题展示页面。',
  },
  {
    id: 'careers',
    eyebrow: 'Careers',
    title: '招贤纳士',
    description: '这里预留岗位介绍、人才理念和投递入口，后续可扩展为招聘详情页。',
  },
];

const heroAuroraColorStops = ['#7cff67', '#b497cf', '#5227ff'];
const servicesScrollViewportOffset = 3.9;
const aboutStoryVideoSrc = 'https://company-build-video.oss-cn-guangzhou.aliyuncs.com/%E5%85%AC%E5%8F%B8%E5%A4%A7%E6%A5%BC%E8%A7%86%E9%A2%91.mp4';
const aboutStoryVideoDuration = 4;
const aboutStoryVideoMidpoint = 2;

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectMarqueePaused, setProjectMarqueePaused] = useState(false);
  const floatingNavRef = useRef(null);
  const aboutStoryRef = useRef(null);
  const aboutStoryVideoRef = useRef(null);
  const companyDevelopmentRef = useRef(null);

  const scrollingProjects = useMemo(() => [...projects, ...projects], []);
  const activeNavItem = navItems.find((item) => item.id === activeSection) ?? navItems[0];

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
    const story = aboutStoryRef.current;

    if (!story) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      story.classList.add('is-reduced-motion');
      return () => story.classList.remove('is-reduced-motion');
    }

    const ctx = gsap.context(() => {
      const states = gsap.utils.toArray('.story-state');
      const cards = gsap.utils.toArray('.story-service-card');
      const cardInner = gsap.utils.toArray('.story-service-card h3, .story-service-card p');

      gsap.set(states, { autoAlpha: 0, y: 16, filter: 'blur(6px)' });
      gsap.set(cards, {
        autoAlpha: 0,
        y: 18,
        scale: 0.992,
        filter: 'blur(8px)',
      });
      gsap.set(cardInner, { autoAlpha: 0, y: 8 });

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: story,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to({}, { duration: 0.86 })
        .to(
          '.story-state-1',
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.42 },
        )
        .to({}, { duration: 0.52 })
        .to(
          '.story-state-2',
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.42 },
        )
        .to({}, { duration: 0.68 })
        .to('.story-state-1, .story-state-2', {
          autoAlpha: 0,
          y: -20,
          filter: 'blur(6px)',
          duration: 0.36,
        })
        .to({}, { duration: 0.52 })
        .to(
          '.story-state-3',
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.42 },
        )
        .to({}, { duration: 0.38 })
        .to('.story-state-3', {
          autoAlpha: 0,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.2,
        })
        .to(
          '.story-state-4',
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.2 },
          '<',
        )
        .to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.42,
            stagger: { each: 0.07, from: 'start' },
          },
          '<0.12',
        )
        .to(cardInner, { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.025 }, '<0.08')
        .to({}, { duration: 1.15 });
    }, story);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = companyDevelopmentRef.current;

    if (!section) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      section.classList.add('is-reduced-motion');
      return () => section.classList.remove('is-reduced-motion');
    }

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
          once: true,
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
    const story = aboutStoryRef.current;
    const video = aboutStoryVideoRef.current;

    if (!story || !video || !aboutStoryVideoSrc) {
      return undefined;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      return undefined;
    }

    let isBound = false;
    let frameId = 0;
    let targetTime = 0;
    let displayedTime = 0;
    let isAnimating = false;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const getVideoEndTime = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        return Math.min(aboutStoryVideoDuration, video.duration);
      }

      return aboutStoryVideoDuration;
    };

    const getScrollStops = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
      const start = story.offsetTop;
      const end = Math.max(start + 1, story.offsetTop + story.offsetHeight - viewportHeight);
      const servicesAnchor = document.getElementById('services');
      const rawServicesStart = servicesAnchor
        ? story.offsetTop + servicesAnchor.offsetTop
        : start + (end - start) / 2;
      const servicesStart = clamp(rawServicesStart, start + 1, end - 1);

      return { start, servicesStart, end };
    };

    const getTargetTime = () => {
      const { start, servicesStart, end } = getScrollStops();
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const endTime = getVideoEndTime();
      const midpointTime = Math.min(aboutStoryVideoMidpoint, endTime);

      if (scrollY <= start) return 0;
      if (scrollY >= end) return endTime;

      if (scrollY <= servicesStart) {
        const progress = (scrollY - start) / (servicesStart - start);
        return clamp(progress, 0, 1) * midpointTime;
      }

      const progress = (scrollY - servicesStart) / (end - servicesStart);
      return midpointTime + clamp(progress, 0, 1) * (endTime - midpointTime);
    };

    const seekVideo = (time) => {
      if (video.seeking) return;

      try {
        if (Math.abs(video.currentTime - time) > 0.016) {
          video.currentTime = time;
        }

        if (!video.paused) {
          video.pause();
        }
      } catch {
        // Browsers can reject seeks briefly while media state is changing.
      }
    };

    const animateVideoToTarget = () => {
      frameId = 0;
      const delta = targetTime - displayedTime;

      if (Math.abs(delta) < 0.01) {
        displayedTime = targetTime;
      } else {
        displayedTime += delta * 0.24;
      }

      seekVideo(displayedTime);

      if (Math.abs(targetTime - displayedTime) > 0.01 || Math.abs(video.currentTime - targetTime) > 0.04) {
        frameId = window.requestAnimationFrame(animateVideoToTarget);
      } else {
        isAnimating = false;
      }
    };

    const requestSync = () => {
      targetTime = getTargetTime();

      if (Math.abs(targetTime - displayedTime) > 0.85) {
        displayedTime = targetTime;
        seekVideo(displayedTime);
      }

      if (!isAnimating) {
        isAnimating = true;
        frameId = window.requestAnimationFrame(animateVideoToTarget);
      }
    };

    const requestInitialSync = () => {
      targetTime = getTargetTime();
      displayedTime = targetTime;
      seekVideo(displayedTime);
    };

    const bindScrollSync = () => {
      if (isBound) return;
      isBound = true;
      video.pause();
      window.addEventListener('scroll', requestSync, { passive: true });
      window.addEventListener('resize', requestSync);
      requestInitialSync();
    };

    if (video.readyState >= 1) {
      bindScrollSync();
    } else {
      video.addEventListener('loadedmetadata', bindScrollSync, { once: true });
    }

    return () => {
      video.removeEventListener('loadedmetadata', bindScrollSync);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const scrollToSection = (id, behavior = 'smooth') => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = reduceMotion ? 'auto' : behavior;

    if (id === 'services' && aboutStoryRef.current && !reduceMotion) {
      window.scrollTo({
        top: aboutStoryRef.current.offsetTop + window.innerHeight * servicesScrollViewportOffset,
        behavior: scrollBehavior,
      });
      return true;
    }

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

  return (
    <div className="site-shell">
      <header
        ref={floatingNavRef}
        className={`floating-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="主导航"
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

      <main>
        <section id="home" className="hero section-screen" aria-labelledby="hero-title">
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
                as="span"
                text="打造数字化转型驱动标杆"
                typingSpeed={95}
                initialDelay={250}
                loop={false}
                showCursor={false}
                startOnVisible
              />
              <TextType
                as="span"
                text="数智服务美好生活"
                typingSpeed={95}
                initialDelay={2550}
                loop={false}
                showCursor
                hideCursorOnComplete
                cursorCharacter="|"
                cursorClassName="hero-title-cursor"
                startOnVisible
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
          id="about"
          ref={aboutStoryRef}
          className="about-story-section"
          aria-labelledby="about-title"
        >
          <span id="services" className="story-anchor story-anchor-services" aria-hidden="true" />

          <div className="about-story-sticky">
            {aboutStoryVideoSrc ? (
              <video
                ref={aboutStoryVideoRef}
                className="about-story-video"
                src={aboutStoryVideoSrc}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : null}

            <div className="story-stage">
              <article className="story-state story-state-1">
                <p className="story-eyebrow">ABOUT GUANDE</p>
                <h2 id="about-title">冠德数智科技（广州）有限公司</h2>
              </article>

              <article className="story-state story-state-2">
                <p className="story-eyebrow">ABOUT GUANDE</p>
                <h2>冠德数智科技（广州）有限公司</h2>
                <p className="story-body">
                  冠德数智科技（广州）有限公司是中国石化销售股份有限公司（以下简称“销售公司”）贯彻国家关于推动数字经济与实体经济深度融合的战略规划，落实中国石化集团公司党组大力推进数字化转型的部署要求，于2022年5月组建的全资子公司，是聚焦于数字化转型、专注于数智化技术研发和服务的数智化赋能科技、数智化专业运营公司。
                </p>
              </article>

              <article className="story-state story-state-3">
                <p className="story-eyebrow">ABOUT GUANDE</p>
                <h2>业务介绍</h2>
                <p className="story-lead">
                  以咨询、设计、研发、交付、运营构成完整服务链路，支撑企业数智化转型。
                </p>
              </article>

              <article className="story-state story-state-4">
                <p className="story-eyebrow">ABOUT GUANDE</p>
                <h2>业务介绍</h2>
                <p className="story-lead">
                  以咨询、设计、研发、交付、运营构成完整服务链路，支撑企业数智化转型。
                </p>

                <div className="story-service-grid" aria-label="业务介绍服务项目">
                  {narrativeServices.map((service) => (
                    <SpotlightCard
                      className={`story-service-card ${service.variant === 'wide' ? 'is-wide' : ''}`}
                      key={service.title}
                      spotlightColor="rgba(255, 255, 255, 0.24)"
                    >
                      <h3>{service.title}</h3>
                      <p>
                        {service.description}
                        {service.descriptionTail ? (
                          <span className="story-service-card-tail">{service.descriptionTail}</span>
                        ) : null}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </article>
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
            <div className={`project-track ${projectMarqueePaused ? 'is-paused' : ''}`}>
              {scrollingProjects.map((project, index) => {
                return (
                  <TiltedCard
                    className="project-card"
                    key={`${project.title}-${index}`}
                    onMouseEnter={() => setProjectMarqueePaused(true)}
                    onMouseLeave={() => setProjectMarqueePaused(false)}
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
                        {project.halo ? (
                          <img className="project-card-halo" src={project.halo} alt="" />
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

        {placeholderSections.map((section) => (
          <section
            className="placeholder-section page-section"
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-title`}
          >
            <div className="container placeholder-panel">
              <p className="eyebrow">{section.eyebrow}</p>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <p>{section.description}</p>
            </div>
          </section>
        ))}

        <section id="about-us" className="contact-section page-section" aria-labelledby="contact-title">
          <div className="container contact-panel">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">关于我们</h2>
              <p>欢迎围绕数字化转型、数智化研发、业务运营和项目合作进行沟通。</p>
            </div>
            <a className="primary-action" href="mailto:contact@example.com">
              发起联系
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
