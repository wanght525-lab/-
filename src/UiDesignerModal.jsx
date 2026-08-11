import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import careerCardGreenSrc from './assets/careers/card-green.png';
import closeSrc from './assets/careers/ui-detail-close.svg';

const skills = [
  '1、熟练使用Axure、XMind、Visio等产品设计工具，可独立输出原型图、流程图、需求文档；',
  '2、掌握用户调研、需求挖掘、竞品分析方法，具备完整的产品迭代思维；',
  '3、熟悉互联网B端/C端产品逻辑，了解产品数据埋点、数据分析基础方法；',
  '4、具备基础的项目协调能力，熟悉产品研发全流程。',
];

const requirements = [
  '1、本科及以上学历，3年以上互联网产品经理工作经验，有SAAS、数字化系统产品经验者优先；',
  '2、具备独立负责产品从需求调研、方案设计、落地迭代到数据复盘的全流程能力；3、逻辑思维清晰，善于拆解复杂业务问题，具备良好的文字功底和沟通协调能力；',
  '4、抗压能力强，能适配项目迭代节奏，有良好的团队协作意识；5、无不良从业记录，学习能力强，可快速适配新业务场景。',
];

const skillsMotion = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: [0, 1, 1], y: [100, 0, 0] },
  transition: {
    opacity: { duration: 3, times: [0, 0.3381, 1], ease: ['easeOut', 'linear'] },
    y: { duration: 3, times: [0, 0.3381, 1], ease: ['easeOut', 'linear'] },
  },
};

const requirementsMotion = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: [0, 0, 1, 1], y: [100, 100, 0, 0] },
  transition: {
    opacity: { duration: 3, times: [0, 0.1968, 0.535, 1], ease: ['linear', 'easeOut', 'linear'] },
    y: { duration: 3, times: [0, 0.1968, 0.535, 1], ease: ['linear', 'easeOut', 'linear'] },
  },
};

const getMotionProps = (prefersReducedMotion, props) => (
  prefersReducedMotion
    ? { initial: false, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : props
);

export default function UiDesignerModal({ onClose, scale }) {
  const modalRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    modalRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      className="ui-designer-modal-overlay"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeOut' }}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="ui-designer-modal-sizer"
        layoutId="ui-designer-card-shell"
        data-node-id="3295:3971"
        style={{
          width: 640 * scale,
          height: 800 * scale,
          borderRadius: 26 * scale,
        }}
        transition={{
          layout: {
            duration: prefersReducedMotion ? 0 : 0.6,
            ease: 'easeOut',
          },
        }}
      >
        <section
          ref={modalRef}
          className="ui-designer-modal"
          style={{ transform: `scale(${scale})` }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ui-designer-modal-title"
          aria-describedby="ui-designer-modal-description"
          tabIndex={-1}
        >
          <header className="ui-designer-modal-header">
            <motion.img
              className="ui-designer-modal-header-image"
              src={careerCardGreenSrc}
              alt=""
              aria-hidden="true"
              layoutId="ui-designer-card-image"
              transition={{
                layout: {
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: 'easeOut',
                },
              }}
            />
            <h2 id="ui-designer-modal-title">UI 设计师</h2>
            <p id="ui-designer-modal-description">共 5 个项目 12 个相关岗位待入职</p>
            <div className="ui-designer-modal-tags" aria-label="岗位信息">
              <span>杭州</span>
              <span>全日制本科</span>
              <span>5 年以上</span>
            </div>
            <button
              className="ui-designer-modal-close"
              type="button"
              aria-label="关闭 UI 设计师岗位详情"
              onClick={onClose}
            >
              <img src={closeSrc} alt="" aria-hidden="true" />
            </button>
          </header>

          <motion.div
            className="ui-designer-modal-detail-content"
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.08 }}
          >
            <motion.section
              className="ui-designer-detail-section ui-designer-detail-skills"
              {...getMotionProps(prefersReducedMotion, skillsMotion)}
            >
              <h3><span aria-hidden="true" />必备专业技能：</h3>
              <div>{skills.map((item) => <p key={item}>{item}</p>)}</div>
            </motion.section>

            <div className="ui-designer-divider" aria-hidden="true">
              <svg viewBox="0 0 560 1" preserveAspectRatio="none">
                <motion.line
                  y1="0.5"
                  x2="560"
                  y2="0.5"
                  pathLength="1"
                  stroke="white"
                  strokeOpacity="0.2"
                  initial={prefersReducedMotion ? false : { strokeDasharray: '0 1', strokeDashoffset: 0 }}
                  animate={{ strokeDasharray: prefersReducedMotion ? '1 1' : ['0 1', '0 1', '1 1', '1 1'] }}
                  transition={prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 3, ease: ['linear', 'easeOut', 'linear'], times: [0, 0.279, 0.535, 1] }}
                />
              </svg>
            </div>

            <motion.section
              className="ui-designer-detail-section ui-designer-detail-requirements"
              {...getMotionProps(prefersReducedMotion, requirementsMotion)}
            >
              <h3><span aria-hidden="true" />任职要求：</h3>
              <div>{requirements.map((item) => <p key={item}>{item}</p>)}</div>
            </motion.section>
          </motion.div>
        </section>
      </motion.div>
    </motion.div>
  );
}
