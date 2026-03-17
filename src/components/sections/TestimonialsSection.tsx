import { motion } from "framer-motion";
import { testimonials } from "@/data/content";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-6 py-24" style={{ background: "#0d1321" }}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">고객 후기</h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            WDOT과 함께한 고객들의 이야기입니다
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative rounded-xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <Quote className="mb-4 size-8 text-blue-500/30" />
              <p className="mb-6 text-sm leading-relaxed text-slate-300">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-blue-600/20 text-sm font-bold text-blue-400">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
