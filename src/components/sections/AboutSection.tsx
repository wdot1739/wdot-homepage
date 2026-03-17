import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}

function AnimatedCounter({ value, suffix, label }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl font-bold text-blue-400 md:text-5xl">
        {count}
        <span className="text-2xl">{suffix}</span>
      </p>
      <p className="mt-2 text-slate-400">{label}</p>
    </div>
  );
}

const stats = [
  { value: 200, suffix: "+", label: "완료 프로젝트" },
  { value: 50, suffix: "+", label: "기업 고객" },
  { value: 8, suffix: "년", label: "업력" },
  { value: 30, suffix: "+", label: "전문 인력" },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24" style={{ background: "#0a0f1e" }}>
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
              WDOT은 <span className="text-blue-400">기술</span>로
              <br />
              비즈니스를 혁신합니다
            </h2>
            <p className="mb-4 text-slate-400 leading-relaxed">
              더블유닷은 웹 앱 솔루션 전문 개발사입니다. 기업의 디지털 전환을 지원하며,
              ERP, CRM, 이커머스, AI/ML 등 다양한 분야의 솔루션을 기획부터 운영까지
              일관된 프로세스로 제공합니다.
            </p>
            <p className="text-slate-400 leading-relaxed">
              최신 기술과 검증된 방법론을 기반으로 고객의 비즈니스 가치를 극대화하고,
              지속 가능한 성장을 함께 만들어 갑니다.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
