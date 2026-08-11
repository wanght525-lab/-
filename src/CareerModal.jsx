import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import closeSrc from './assets/careers/ui-detail-close.svg';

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

export default function CareerModal({ opening, onClose, scale }) {
  const modalRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const titleId = `career-modal-title-${opening.position}`;
  const descriptionId = `career-modal-description-${opening.position}`;
  const cardLayoutId = `career-card-shell-${opening.position}`;
  const imageLayoutId = `career-card-image-${opening.position}`;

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
        layoutId={cardLayoutId}
        data-node-id={opening.detailNodeId}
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
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
        >
          <header className="ui-designer-modal-header">
            <motion.img
              className="ui-designer-modal-header-image"
              src={opening.image}
              alt=""
              aria-hidden="true"
              layoutId={imageLayoutId}
              transition={{
                layout: {
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: 'easeOut',
                },
              }}
            />
            <h2 id={titleId}>{opening.title}</h2>
            <p id={descriptionId}>{opening.description}</p>
            <div className="ui-designer-modal-tags" aria-label="岗位信息">
              {opening.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <button
              className="ui-designer-modal-close"
              type="button"
              aria-label={`关闭${opening.title}岗位详情`}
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
              <div><p>{opening.skills}</p></div>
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
              <div><p>{opening.requirements}</p></div>
            </motion.section>
          </motion.div>
        </section>
      </motion.div>
    </motion.div>
  );
}
