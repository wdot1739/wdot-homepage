import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  ShoppingCart,
  Users,
  Smartphone,
  Brain,
  Cloud,
  Wifi,
  Link,
  BarChart3,
  Shield,
  Network,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import type { Solution } from "@/data/solutions";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  ShoppingCart,
  Users,
  Smartphone,
  Brain,
  Cloud,
  Wifi,
  Link,
  BarChart3,
  Shield,
  Network,
  MessageSquare,
};

interface SolutionCardProps {
  solution: Solution;
  index: number;
}

export default function SolutionCard({ solution, index }: SolutionCardProps) {
  const Icon = iconMap[solution.icon] || Building2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Card className="h-full border-0 bg-slate-900/60 ring-slate-700/50 backdrop-blur-sm transition-colors hover:ring-blue-500/40">
          <CardHeader>
            <div className="mb-2 flex size-12 items-center justify-center rounded-lg bg-blue-600/20">
              <Icon className="size-6 text-blue-400" />
            </div>
            <CardTitle className="text-lg text-white">{solution.titleKo ?? solution.title}</CardTitle>
            <CardDescription className="text-slate-400">
              {solution.descriptionKo ?? solution.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {solution.techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-slate-800 text-xs text-slate-300"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
