import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SolutionCard from "@/components/SolutionCard";
import { solutions } from "@/data/solutions";

const categories = [
  { value: "all", label: "전체" },
  { value: "Enterprise", label: "엔터프라이즈" },
  { value: "Commerce", label: "커머스" },
  { value: "Mobile", label: "모바일" },
  { value: "AI", label: "AI" },
  { value: "Infrastructure", label: "인프라" },
  { value: "IoT", label: "IoT" },
  { value: "Data", label: "데이터" },
  { value: "Security", label: "보안" },
];

export default function SolutionsSection() {

  return (
    <section id="solutions" className="px-6 py-24" style={{ background: "#0a0f1e" }}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            우리가 만드는 솔루션
          </h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            비즈니스 성장을 위한 다양한 디지털 솔루션을 제공합니다
          </p>
        </motion.div>

        <Tabs defaultValue="all">
          <div className="mb-10 flex justify-center">
            <TabsList className="flex-wrap gap-1 bg-slate-900/80 p-1">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  className="text-slate-400 data-active:bg-blue-600 data-active:text-white"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat.value} value={cat.value}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(cat.value === "all"
                  ? solutions
                  : solutions.filter((s) => s.category === cat.value)
                ).map((solution, i) => (
                  <SolutionCard key={solution.id} solution={solution} index={i} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
