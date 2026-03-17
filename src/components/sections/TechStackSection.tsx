import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface TechItem {
  name: string;
  color: string;
}

const techCategories: Record<string, TechItem[]> = {
  Frontend: [
    { name: "React", color: "bg-cyan-500/20 text-cyan-400" },
    { name: "Next.js", color: "bg-white/10 text-white" },
    { name: "Vue.js", color: "bg-emerald-500/20 text-emerald-400" },
    { name: "TypeScript", color: "bg-blue-500/20 text-blue-400" },
    { name: "Tailwind CSS", color: "bg-sky-500/20 text-sky-400" },
    { name: "Angular", color: "bg-red-500/20 text-red-400" },
  ],
  Backend: [
    { name: "Node.js", color: "bg-green-500/20 text-green-400" },
    { name: "Spring Boot", color: "bg-emerald-500/20 text-emerald-400" },
    { name: "Django", color: "bg-green-700/20 text-green-400" },
    { name: "FastAPI", color: "bg-teal-500/20 text-teal-400" },
    { name: "Go", color: "bg-cyan-500/20 text-cyan-400" },
    { name: "NestJS", color: "bg-red-500/20 text-red-400" },
  ],
  DB: [
    { name: "PostgreSQL", color: "bg-blue-500/20 text-blue-400" },
    { name: "MongoDB", color: "bg-green-500/20 text-green-400" },
    { name: "Redis", color: "bg-red-500/20 text-red-400" },
    { name: "MySQL", color: "bg-orange-500/20 text-orange-400" },
    { name: "Elasticsearch", color: "bg-yellow-500/20 text-yellow-400" },
    { name: "DynamoDB", color: "bg-blue-400/20 text-blue-300" },
  ],
  Cloud: [
    { name: "AWS", color: "bg-orange-500/20 text-orange-400" },
    { name: "GCP", color: "bg-blue-500/20 text-blue-400" },
    { name: "Azure", color: "bg-sky-500/20 text-sky-400" },
    { name: "Vercel", color: "bg-white/10 text-white" },
    { name: "Cloudflare", color: "bg-orange-500/20 text-orange-400" },
  ],
  DevOps: [
    { name: "Docker", color: "bg-blue-500/20 text-blue-400" },
    { name: "Kubernetes", color: "bg-blue-600/20 text-blue-400" },
    { name: "Terraform", color: "bg-purple-500/20 text-purple-400" },
    { name: "GitHub Actions", color: "bg-white/10 text-white" },
    { name: "Jenkins", color: "bg-red-500/20 text-red-400" },
    { name: "ArgoCD", color: "bg-orange-500/20 text-orange-400" },
  ],
  Mobile: [
    { name: "React Native", color: "bg-cyan-500/20 text-cyan-400" },
    { name: "Flutter", color: "bg-sky-500/20 text-sky-400" },
    { name: "Swift", color: "bg-orange-500/20 text-orange-400" },
    { name: "Kotlin", color: "bg-purple-500/20 text-purple-400" },
  ],
  "AI/ML": [
    { name: "TensorFlow", color: "bg-orange-500/20 text-orange-400" },
    { name: "PyTorch", color: "bg-red-500/20 text-red-400" },
    { name: "OpenAI", color: "bg-green-500/20 text-green-400" },
    { name: "LangChain", color: "bg-emerald-500/20 text-emerald-400" },
    { name: "Hugging Face", color: "bg-yellow-500/20 text-yellow-400" },
    { name: "scikit-learn", color: "bg-blue-500/20 text-blue-400" },
  ],
};

const tabKeys = Object.keys(techCategories);

export default function TechStackSection() {
  return (
    <section id="tech" className="px-6 py-24" style={{ background: "#0d1321" }}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">기술 스택</h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            최신 기술을 활용하여 최적의 솔루션을 구축합니다
          </p>
        </motion.div>

        <Tabs defaultValue="Frontend">
          <div className="mb-10 flex justify-center">
            <TabsList className="flex-wrap gap-1 bg-slate-900/80 p-1">
              {tabKeys.map((key) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="text-slate-400 data-active:bg-blue-600 data-active:text-white"
                >
                  {key}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabKeys.map((key) => (
            <TabsContent key={key} value={key}>
              <motion.div
                className="flex flex-wrap justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {techCategories[key].map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Badge
                      className={`${tech.color} cursor-default px-4 py-2 text-sm font-medium`}
                    >
                      {tech.name}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
