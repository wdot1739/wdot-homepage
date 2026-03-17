import { motion } from "framer-motion";
import {
  Lightbulb,
  PenTool,
  Code2,
  TestTube,
  Rocket,
  Settings,
} from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "기획",
    titleEn: "Planning",
    description: "요구사항 분석 및 프로젝트 범위 정의",
  },
  {
    icon: PenTool,
    title: "설계",
    titleEn: "Design",
    description: "UI/UX 디자인 및 시스템 아키텍처 설계",
  },
  {
    icon: Code2,
    title: "개발",
    titleEn: "Development",
    description: "프론트엔드/백엔드 개발 및 통합",
  },
  {
    icon: TestTube,
    title: "테스트",
    titleEn: "Testing",
    description: "QA, 성능 테스트, 보안 점검",
  },
  {
    icon: Rocket,
    title: "배포",
    titleEn: "Deployment",
    description: "안정적인 배포 및 모니터링 설정",
  },
  {
    icon: Settings,
    title: "운영",
    titleEn: "Operations",
    description: "지속적 유지보수 및 기능 개선",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="px-6 py-24" style={{ background: "#0d1321" }}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">개발 프로세스</h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            체계적인 프로세스로 프로젝트를 성공적으로 이끕니다
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-colors hover:border-blue-500/40"
              >
                {/* Step number */}
                <span className="absolute top-4 right-4 text-3xl font-bold text-slate-800">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-blue-600/20">
                  <Icon className="size-6 text-blue-400" />
                </div>

                <h3 className="mb-1 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mb-2 text-xs font-medium tracking-wider text-blue-400/60 uppercase">
                  {step.titleEn}
                </p>
                <p className="text-sm text-slate-400">{step.description}</p>

                {/* Arrow indicator for flow */}
                {i < steps.length - 1 && (
                  <div className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 text-slate-700 lg:block">
                    {/* connector shown via grid gap */}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
