import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  Cloud,
  Brain,
  Shield,
} from "lucide-react";

const floatingIcons = [
  { Icon: Code2, x: "10%", y: "20%", delay: 0 },
  { Icon: Database, x: "85%", y: "15%", delay: 0.5 },
  { Icon: Globe, x: "75%", y: "70%", delay: 1 },
  { Icon: Server, x: "15%", y: "75%", delay: 1.5 },
  { Icon: Smartphone, x: "50%", y: "10%", delay: 0.3 },
  { Icon: Cloud, x: "90%", y: "45%", delay: 0.8 },
  { Icon: Brain, x: "5%", y: "50%", delay: 1.2 },
  { Icon: Shield, x: "60%", y: "80%", delay: 0.6 },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0f172a 50%, #1e1b4b 100%)" }}
    >
      {/* Animated gradient overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.15) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-blue-500/20"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
        >
          <Icon className="size-8 md:size-12" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="mb-4 text-5xl font-extrabold tracking-tight text-white md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            디지털 혁신을 이끄는 파트너
          </motion.h1>

          <motion.p
            className="mb-2 text-2xl font-bold tracking-widest text-blue-400 md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            WDOT
          </motion.p>

          <motion.p
            className="mx-auto mb-10 max-w-2xl text-lg text-slate-400 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            비즈니스에 최적화된 웹 앱 솔루션을 설계하고 구축합니다.
            <br />
            기획부터 운영까지, 기술로 성장을 만듭니다.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              size="lg"
              className="h-12 cursor-pointer rounded-lg bg-blue-600 px-8 text-base font-semibold text-white hover:bg-blue-700"
              onClick={() =>
                document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              솔루션 보기
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 cursor-pointer rounded-lg border-slate-600 px-8 text-base font-semibold text-slate-300 hover:border-blue-500 hover:bg-blue-500/10 hover:text-white"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              문의하기
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-32 w-full"
        style={{
          background: "linear-gradient(to top, #0a0f1e, transparent)",
        }}
      />
    </section>
  );
}
