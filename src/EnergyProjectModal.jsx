import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import CountUp from './CountUp.jsx';
import chartGridSrc from './assets/projects/energy-modal/chart-grid.svg';
import closeSrc from './assets/projects/energy-modal/close.svg';
import energyAppCenterSrc from './assets/projects/energy-modal/energy-app-center.svg';
import energyIconSrc from './assets/projects/energy-modal/energy-icon.png';
import energyStarSrc from './assets/projects/energy-modal/energy-star.svg';
import energyStationsOverlaySrc from './assets/projects/energy-modal/energy-stations-overlay.png';
import lineAccentSrc from './assets/projects/energy-modal/line-accent.svg';
import playButtonSrc from './assets/projects/energy-modal/play-button.svg';
import topAccentSrc from './assets/projects/energy-modal/top-accent.svg';

const projectDescription = '聚焦光伏、储能、充换电等清洁能源领域，打造“源网荷储”一体化解决方案。通过智能能源管理平台，实现多能互补与高效调度，助力企业降碳减排，构建绿色低碳的新型能源体系。';
const energyHeaderVideoSrc = 'https://company-build-video.oss-cn-guangzhou.aliyuncs.com/%E5%A4%B4%E5%9B%BE%E8%A7%86%E9%A2%91.mp4';
const energyStationsVideoSrc = 'https://company-build-video.oss-cn-guangzhou.aliyuncs.com/%E6%96%B0%E5%BB%BA%E7%94%B5%E6%A1%A9.mp4';

const rankingStates = [
  {
    year: 2025,
    rank: 1,
    data: [
      { name: '石化易电', width: 149, featured: true },
      { name: '小鹏充电', width: 126 },
      { name: '理想充电', width: 115 },
      { name: '特来电', width: 92 },
      { name: '小桔充电', width: 70 },
    ],
  },
  {
    year: 2021,
    rank: 5,
    data: [
      { name: '理想充电', width: 136 },
      { name: '小桔充电', width: 116 },
      { name: '特来电', width: 101 },
      { name: '小鹏充电', width: 74 },
      { name: '石化易电', width: 36, featured: true },
    ],
  },
  {
    year: 2022,
    rank: 4,
    data: [
      { name: '小桔充电', width: 148 },
      { name: '理想充电', width: 116 },
      { name: '特来电', width: 101 },
      { name: '石化易电', width: 67, featured: true },
      { name: '小鹏充电', width: 50 },
    ],
  },
  {
    year: 2023,
    rank: 3,
    data: [
      { name: '理想充电', width: 136 },
      { name: '小桔充电', width: 112 },
      { name: '石化易电', width: 103, featured: true },
      { name: '特来电', width: 78 },
      { name: '小鹏充电', width: 50 },
    ],
  },
  {
    year: 2024,
    rank: 2,
    data: [
      { name: '理想充电', width: 139 },
      { name: '石化易电', width: 124, featured: true },
      { name: '小鹏充电', width: 104 },
      { name: '小桔充电', width: 86 },
      { name: '特来电', width: 63 },
    ],
  },
];

const motionEaseOut = [0, 0, 0.58, 1];

const rankingTransition = {
  duration: 0.4,
  ease: motionEaseOut,
};

const cardEntranceTimings = {
  ranking: { delay: 0, duration: 0.75663 },
  growth: { delay: 0.25663, duration: 0.713088 },
  stations: { delay: 0.642819, duration: 0.703078 },
  app: { delay: 0.969718, duration: 0.718816 },
};

const appBackgroundTransition = {
  delay: 1.688534,
  duration: 1.354943,
  ease: [0.7, -0.4, 0.4, 1.4],
};

const appMetricDelay = 1.688534;

const getCardEntranceProps = (prefersReducedMotion, timing) => ({
  initial: prefersReducedMotion ? false : { opacity: 0, y: 200 },
  animate: { opacity: 1, y: 0 },
  transition: prefersReducedMotion
    ? { duration: 0 }
    : { delay: timing.delay, duration: timing.duration, ease: motionEaseOut },
});

const getMetricEntranceProps = (prefersReducedMotion, delay) => ({
  initial: prefersReducedMotion
    ? false
    : { opacity: 0, y: 10, scaleX: 0.8199999928474426, scaleY: 0.8199999928474426 },
  animate: { opacity: 1, y: 0, scaleX: 1, scaleY: 1 },
  transition: prefersReducedMotion
    ? { duration: 0 }
    : {
        opacity: { delay, duration: 0.5, ease: motionEaseOut },
        y: { delay, duration: 0.5, ease: motionEaseOut },
        scaleX: { delay, type: 'spring', mass: 1, stiffness: 300, damping: 20 },
        scaleY: { delay, type: 'spring', mass: 1, stiffness: 300, damping: 20 },
      },
});

const locationData = [
  ['湖南（Hunan）', '+87'],
  ['广东（Guangdong）', '+102'],
  ['北京（Beijing）', '+211'],
  ['天津（Tianjin）', '+87'],
  ['河南（Henan）', '+74'],
  ['河北（Hebei）', '+37'],
  ['黑龙江（Heilongjiang）', '+54'],
  ['辽宁（Liaoning）', '+54'],
  ['吉林（Jilin）', '+101'],
  ['宁夏（Ningxia）', '+154'],
  ['湖北（Hubei）', '+147'],
  ['湖南（Hunan）', '+175'],
  ['浙江（Zhejiang）', '+210'],
  ['上海（Shanghai）', '+287'],
  ['福建（Fujian）', '+259'],
  ['云南（Yunnan）', '+104'],
];

const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

const appBackgroundTiles = [
  { left: 35, top: 173, opacity: 0.3, border: '#00b141', angle: 40.3745, start: '#3b3a3a', startAt: 6.8932, end: '#0c704f', endAt: 93.288 },
  { left: 227, top: 173, opacity: 0.3, border: '#02d750', angle: -63.291, start: '#3b3a3a', startAt: 12.273, end: '#0c704f', endAt: 85.916 },
  { left: 227, top: 75, opacity: 0.4, border: '#02d750', angle: -63.291, start: '#3b3a3a', startAt: 12.273, end: '#0c704f', endAt: 85.916 },
  { left: 227, top: -23, opacity: 0.2, border: '#02d750', angle: -63.291, start: '#3b3a3a', startAt: 12.273, end: '#0c704f', endAt: 85.916 },
  { left: 35, top: 75, opacity: 0.4, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#0c704f', endAt: 89 },
  { left: 35, top: -23, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#0c704f', endAt: 89 },
  { left: 129, top: 22, opacity: 0.5, border: '#02d750', angle: 159.5377, start: '#3b3a3a', startAt: 31.075, end: '#0c704f', endAt: 92.838 },
  { left: 129, top: -76, opacity: 0.2, border: '#02d750', angle: 159.5377, start: '#3b3a3a', startAt: 31.075, end: '#0c704f', endAt: 92.838 },
  { left: 129, top: 218, opacity: 0.5, border: '#666666', angle: -20.4623, start: '#3b3a3a', startAt: 7.1618, end: '#0c704f', endAt: 68.925 },
  { left: -63, top: 41, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: -63, top: 135, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: -63, top: 229, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: 325, top: 41, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: 325, top: -57, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: 325, top: 139, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
  { left: 325, top: 237, opacity: 0.2, border: '#00b141', angle: 124.3421, start: '#3b3a3a', startAt: 11.056, end: '#004830', endAt: 89 },
];

export default function EnergyProjectModal({ onClose, scale }) {
  const modalRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [rankingStateIndex, setRankingStateIndex] = useState(0);
  const rankingState = rankingStates[rankingStateIndex];
  const activeRankingTransition = prefersReducedMotion ? { duration: 0 } : rankingTransition;

  useEffect(() => {
    modalRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      className="energy-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="energy-modal-sizer"
        style={{ width: 1000 * scale, height: 770 * scale }}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.985 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        <section
          ref={modalRef}
          className="energy-modal-frame"
          style={{ transform: `scale(${scale})` }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="energy-project-modal-title"
          aria-describedby="energy-project-modal-description"
          tabIndex={-1}
        >
          <header className="energy-modal-header">
            <video
              className="energy-modal-header-video"
              src={energyHeaderVideoSrc}
              aria-hidden="true"
              autoPlay
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              loop
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
            />
            <div className="energy-modal-icon" aria-hidden="true">
              <img className="energy-modal-icon-glow" src={energyStarSrc} alt="" />
              <div className="energy-modal-icon-crop">
                <img className="energy-modal-icon-image" src={energyIconSrc} alt="" />
              </div>
            </div>
            <h2 id="energy-project-modal-title">新能源项目</h2>
            <p id="energy-project-modal-description">{projectDescription}</p>
            <button
              className="energy-modal-close"
              type="button"
              aria-label="关闭新能源项目详情"
              onClick={onClose}
            >
              <img src={closeSrc} alt="" aria-hidden="true" />
            </button>
          </header>

          <motion.section
            className="energy-modal-card energy-ranking-card"
            aria-label="充电桩市场占有率排名"
            {...getCardEntranceProps(prefersReducedMotion, cardEntranceTimings.ranking)}
          >
            <img className="energy-modal-top-accent" src={topAccentSrc} alt="" aria-hidden="true" />
            <div className="energy-ranking-number">
              <span>NO.</span>
              <motion.strong
                key={`ranking-number-${rankingState.rank}`}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={activeRankingTransition}
              >
                {rankingState.rank}
              </motion.strong>
            </div>
            <p className="energy-ranking-label">充电桩市场占有率</p>
            <motion.p
              key={`ranking-date-${rankingState.year}`}
              className="energy-ranking-date"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={activeRankingTransition}
            >
              截止{rankingState.year}底
            </motion.p>
            <motion.button
              className="energy-ranking-play"
              type="button"
              aria-label="播放下一年度排名动效"
              onClick={() => {
                setRankingStateIndex((current) => (current + 1) % rankingStates.length);
              }}
              whileTap={{ scale: 0.9 }}
            >
              <img src={playButtonSrc} alt="" aria-hidden="true" />
            </motion.button>
            <ol className="energy-ranking-list" aria-live="polite">
              {rankingState.data.map((item, index) => (
                <motion.li
                  layout
                  key={item.name}
                  transition={{ layout: activeRankingTransition }}
                >
                  <motion.span
                    key={`${rankingState.year}-${item.name}-index`}
                    className="energy-ranking-index"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={activeRankingTransition}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.span>
                  <motion.span
                    key={`${rankingState.year}-${item.name}-name`}
                    className="energy-ranking-name"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={activeRankingTransition}
                  >
                    {item.name}
                  </motion.span>
                  <motion.span
                    className={`energy-ranking-bar ${item.featured ? 'is-featured' : ''}`}
                    initial={{ scaleX: 0, width: item.width }}
                    animate={{ scaleX: 1, width: item.width }}
                    transition={{
                      scaleX: {
                        duration: 0.62,
                        delay: 0.16 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      width: activeRankingTransition,
                    }}
                  />
                </motion.li>
              ))}
            </ol>
            <motion.div
              key={`ranking-footer-${rankingState.year}`}
              className="energy-ranking-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={activeRankingTransition}
            >
              全国 {rankingState.year} 年占有率排名
            </motion.div>
          </motion.section>

          <motion.section
            className="energy-modal-card energy-growth-card"
            aria-label="新能源服务人数增长"
            {...getCardEntranceProps(prefersReducedMotion, cardEntranceTimings.growth)}
          >
            <img className="energy-modal-top-accent" src={topAccentSrc} alt="" aria-hidden="true" />
            <motion.div
              className="energy-growth-value"
              {...getMetricEntranceProps(prefersReducedMotion, 0.2)}
            >
              <CountUp
                from={0}
                to={425}
                direction="up"
                duration={0.5}
                delay={1}
                className="energy-count-up-number"
              />
              <span>%</span>
            </motion.div>
            <span className="energy-growth-years">2022-2026</span>
            <p className="energy-growth-description">
              接手新能源项目后，相关领导十分重视，组织各类相关专家进行项目研讨，优化和完善相关软硬件体验。2022 年至 2026 年期间，使用此服务人数显著上升，相较之前提升 425% 用户活跃度。
            </p>
            <div className="energy-growth-chart" aria-hidden="true">
              {[27, 67, 107, 147].map((top) => (
                <img
                  key={top}
                  className="energy-chart-grid"
                  src={chartGridSrc}
                  alt=""
                  style={{ top }}
                />
              ))}
              <div className="energy-chart-drawing">
                <motion.svg
                  className="energy-chart-glow"
                  viewBox="0 0 559 115"
                  fill="none"
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={prefersReducedMotion
                    ? { duration: 0 }
                    : { delay: 1.5, duration: 0.622022, ease: motionEaseOut }}
                >
                  <path d="M0 114.042C64.3594 114.042 432.681 133.213 559 0H0V114.042Z" fill="url(#energy-chart-glow-gradient)" />
                  <defs>
                    <linearGradient id="energy-chart-glow-gradient" x1="317.977" y1="7.512" x2="336.02" y2="95.3945" gradientUnits="userSpaceOnUse">
                      <stop stopOpacity="0" />
                      <stop offset="1" stopColor="#38F289" stopOpacity="0.21" />
                    </linearGradient>
                  </defs>
                </motion.svg>
                <svg
                  className="energy-chart-line"
                  viewBox="0 0 561 117"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M1 115.042C65.3594 115.042 433.681 134.213 560 1"
                    pathLength={1}
                    stroke="url(#energy-chart-line-gradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { strokeDasharray: '0 1', strokeDashoffset: 0 }}
                    animate={{ strokeDasharray: '1 1', strokeDashoffset: 0 }}
                    transition={prefersReducedMotion
                      ? { duration: 0 }
                      : { delay: 1.5, duration: 1.008231, ease: motionEaseOut }}
                  />
                  <defs>
                    <linearGradient id="energy-chart-line-gradient" x1="0.999109" y1="108.874" x2="508.068" y2="-113.595" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#37FF81" stopOpacity="0" />
                      <stop offset="1" stopColor="#34FF7F" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="energy-chart-years">
                {years.map((year) => <span key={year}>{year}</span>)}
              </div>
              <img className="energy-chart-bottom-accent" src={lineAccentSrc} alt="" />
            </div>
          </motion.section>

          <motion.section
            className="energy-modal-card energy-stations-card"
            aria-label="充电桩建设数据"
            {...getCardEntranceProps(prefersReducedMotion, cardEntranceTimings.stations)}
          >
            <img className="energy-modal-top-accent" src={topAccentSrc} alt="" aria-hidden="true" />
            <video
              className="energy-stations-video"
              src={energyStationsVideoSrc}
              aria-hidden="true"
              autoPlay
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              loop
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
            />
            <img
              className="energy-stations-overlay"
              src={energyStationsOverlaySrc}
              alt=""
              aria-hidden="true"
            />
            <motion.div
              className="energy-stations-value"
              {...getMetricEntranceProps(prefersReducedMotion, 0.35)}
            >
              <span>+</span>
              <CountUp
                from={0}
                to={2425}
                separator=","
                direction="up"
                duration={0.5}
                delay={1}
                className="energy-count-up-number"
              />
            </motion.div>
            <p className="energy-stations-description">在全国 30 个省市建设超过 2000 个充电桩，能够让更多的人使用到我们的服务</p>
            <div className="energy-locations">
              <motion.div
                className="energy-locations-track"
                initial={prefersReducedMotion ? false : { y: 0 }}
                animate={{ y: prefersReducedMotion ? 0 : -279 }}
                transition={prefersReducedMotion
                  ? { duration: 0 }
                  : { delay: 1.688534, duration: 6.29808, ease: 'linear' }}
              >
                {locationData.map(([location, value], index) => (
                  <div className="energy-location-row" key={`${location}-${index}`}>
                    <span>{location}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.section>

          <motion.section
            className="energy-modal-card energy-app-card"
            aria-label="C端应用用户增长"
            {...getCardEntranceProps(prefersReducedMotion, cardEntranceTimings.app)}
          >
            <img className="energy-modal-top-accent" src={topAccentSrc} alt="" aria-hidden="true" />
            <motion.div
              className="energy-app-background"
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 2, scaleY: 2 }}
              animate={{ scaleX: 1, scaleY: 1 }}
              transition={prefersReducedMotion ? { duration: 0 } : appBackgroundTransition}
            >
              {appBackgroundTiles.map((tile) => (
                <div
                  className="energy-app-tile"
                  key={`${tile.left}-${tile.top}`}
                  style={{
                    left: tile.left,
                    top: tile.top,
                    opacity: tile.opacity,
                    borderColor: tile.border,
                    backgroundImage: `linear-gradient(${tile.angle}deg, ${tile.start} ${tile.startAt}%, ${tile.end} ${tile.endAt}%)`,
                  }}
                />
              ))}
              <div className="energy-app-center">
                <img src={energyAppCenterSrc} alt="" />
              </div>
            </motion.div>
            <motion.div
              className="energy-app-value"
              {...getMetricEntranceProps(prefersReducedMotion, appMetricDelay)}
            >
              <span>+</span>
              {prefersReducedMotion ? (
                <span className="energy-count-up-number">512,425</span>
              ) : (
                <CountUp
                  from={0}
                  to={512425}
                  separator=","
                  direction="up"
                  duration={0.5}
                  delay={appMetricDelay}
                  finishAtDuration
                  className="energy-count-up-number"
                />
              )}
            </motion.div>
            <p className="energy-app-description">2022-2026 年期间，C 端应用的用户增长量</p>
          </motion.section>
        </section>
      </motion.div>
    </motion.div>
  );
}
