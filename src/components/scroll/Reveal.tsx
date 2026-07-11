"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
};

type RevealProps = {
  children: ReactNode;
  /** 등장 지연(초) */
  delay?: number;
  className?: string;
  /** 자식 순차 등장 간격(초). 지정 시 자식들은 RevealItem이어야 한다. */
  stagger?: number;
};

/** 뷰포트 진입 시 1회 페이드·상승하는 범용 래퍼 (첫 화면 요소에는 쓰지 않는다). */
export function Reveal({ children, delay = 0, className, stagger }: RevealProps) {
  if (stagger !== undefined) {
    return (
      <m.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
        data-reveal
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: EASE_OUT, delay }}
      data-reveal
    >
      {children}
    </m.div>
  );
}

/** Reveal(stagger) 내부에서 순차 등장하는 단위 항목. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} variants={itemVariants} data-reveal>
      {children}
    </m.div>
  );
}
