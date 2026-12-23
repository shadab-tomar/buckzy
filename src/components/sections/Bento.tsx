"use client";

import { motion } from "framer-motion";
import { ShieldTick, Code1, Element3, Card as CardIcon, Global } from "iconsax-reactjs";
import { bento } from "@/lib/content";
import { SectionHeading } from "@/components/ui/Primitives";
import { Reveal, EASE } from "@/components/ui/Reveal";
import Globe from "@/components/ui/Globe";

const cardBase = "relative overflow-hidden rounded-[24px] border border-line";

export default function Bento() {
  return (
    <section className="bg-white pb-24 md:pb-32 lg:pb-40">
      <div className="container-x">
        <SectionHeading title={bento.title} lead={bento.lead} />

        <div className="mt-14 grid gap-4 md:mt-16 lg:grid-cols-[1.5fr_1fr]">
          {/* Security */}
          <Reveal className={`${cardBase} h-[460px] bg-[linear-gradient(160deg,#ffffff_0%,#f1f6ff_50%,#dbe8ff_100%)]`}>
            <div className="relative z-10 max-w-[420px] p-6 md:p-8">
              <h3 className="t-h3">{bento.security.title}</h3>
              <p className="t-sm mt-2">{bento.security.lead}</p>
            </div>
            <div className="absolute bottom-[-6%] right-[-18%] grid size-[240px] place-items-center sm:right-[4%] sm:bottom-[-12%] sm:size-[300px] md:right-[10%] md:size-[340px]">
              {[0, 1, 2].map((r) => (
                <motion.span
                  key={r}
                  className="absolute inset-0 rounded-full border border-brand/25"
                  initial={{ scale: 0.55, opacity: 0.9 }}
                  animate={{ scale: 1.15, opacity: 0 }}
                  transition={{ duration: 3.6, repeat: Infinity, delay: r * 1.2, ease: "easeOut" }}
                />
              ))}
              <div className="grid size-[130px] place-items-center rounded-full sm:size-[170px] bg-[radial-gradient(circle_at_35%_30%,#6aa2ff,#0c65ff_55%,#0645c4)] shadow-[0_30px_60px_-20px_rgba(12,101,255,0.8),inset_0_2px_0_rgba(255,255,255,0.4)]">
                <ShieldTick size={84} color="#fff" variant="Bulk" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 flex flex-col gap-2 md:bottom-8 md:left-8">
              {[
                ["FINTRAC", "MSB M18404307"],
                ["FCA", "API 925620"],
                ["PSD2", "Compliant transfers"],
              ].map(([a, b], i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.12 }}
                  className="flex w-fit items-center gap-3 rounded-full border border-white bg-white/80 py-1.5 pl-1.5 pr-4 text-[13px] shadow-[0_10px_30px_-15px_rgba(8,3,34,0.3)] backdrop-blur"
                >
                  <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">{a}</span>
                  <span className="text-ink/80">{b}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Banking relationships (dark) */}
          <Reveal delay={0.1} className={`${cardBase} h-[460px] border-navy bg-navy text-white`}>
            <div className="relative z-10 p-6 md:p-8">
              <h3 className="t-h3">Banking relationships</h3>
              <p className="mt-2 max-w-[300px] text-[14px] leading-[1.45] text-white/55">
                The banking partnerships needed to do business in several major regions, so you can focus on growth.
              </p>
            </div>
            <div className="absolute -bottom-[30%] left-1/2 size-[360px] -translate-x-1/2 rounded-full bg-brand blur-[2px]" />
            <div className="absolute inset-x-0 bottom-10 flex justify-center [perspective:900px]">
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0, rotate: i ? 8 : -14 }}
                  whileInView={{ y: i ? 0 : -40, opacity: 1, rotate: i ? 8 : -14 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.15 }}
                  className={`absolute aspect-[1.586] w-[240px] rounded-[16px] p-4 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)] ${
                    i ? "translate-x-10 bg-[linear-gradient(135deg,#1c3f9e,#0b1a4d)]" : "-translate-x-12 bg-[linear-gradient(135deg,#1a1a2e,#2d2d48)]"
                  }`}
                  style={{ bottom: 0 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="h-7 w-9 rounded-md bg-[linear-gradient(135deg,#f5d77a,#c9a646)]" />
                    <CardIcon size={20} color="rgba(255,255,255,0.6)" />
                  </div>
                  <p className="mt-6 text-[14px] font-medium tracking-[0.12em] text-white/80">•••• 4021</p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-white/60">
                    <span>{i ? "Multi-currency" : "Virtual account"}</span>
                    <span className="font-semibold text-white">{i ? "USD · EUR · GBP" : "CAD"}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className={`${cardBase} h-[360px] bg-[linear-gradient(180deg,#ffffff,#eef4ff)]`}>
            <CardHead title={bento.cards[0].title} lead={bento.cards[0].lead} />
            <div className="absolute inset-x-0 top-[120px] z-10 flex flex-wrap justify-center gap-2 px-6">
              {["INR", "GBP", "EUR", "USD", "SEK", "LKR", "AED", "CAD"].map((c, i) => (
                <span
                  key={c}
                  className={`rounded-xl px-3 py-2 text-[13px] font-semibold ${
                    i === 3 ? "bg-brand text-white shadow-[0_10px_20px_-8px_rgba(12,101,255,0.7)]" : "bg-white/70 text-brand/60 ring-1 ring-brand-100"
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
            <Globe className="absolute -bottom-[92%] left-1/2 w-[115%] -translate-x-1/2" speed={50} />
          </Reveal>

          <Reveal delay={0.1} className={`${cardBase} h-[360px] bg-[linear-gradient(180deg,#ffffff,#eef4ff)]`}>
            <CardHead title={bento.cards[1].title} lead={bento.cards[1].lead} />
            <div className="absolute inset-x-6 bottom-6 grid grid-cols-3 gap-2">
              {["Payouts", "Billing", "Statements", "Reporting", "Cards", "KYC"].map((m, i) => (
                <motion.span
                  key={m}
                  initial={{ opacity: 0, y: 30, rotate: i % 2 ? 6 : -6 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.2 + i * 0.08 }}
                  className={`flex h-[58px] flex-col items-start justify-center gap-1 rounded-xl px-3 text-[12px] font-medium ${
                    i === 1 ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line"
                  }`}
                >
                  <Element3 size={14} color="currentColor" variant="Bulk" />
                  {m}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className={`${cardBase} h-[360px] md:col-span-2 lg:col-span-1 bg-[linear-gradient(180deg,#ffffff,#eef4ff)]`}>
            <CardHead title={bento.cards[2].title} lead={bento.cards[2].lead} />
            <div className="absolute inset-x-6 bottom-6 overflow-hidden rounded-2xl bg-navy p-4 text-[12px] font-medium leading-[1.7] text-white/80 shadow-[0_20px_40px_-20px_rgba(8,3,34,0.6)]">
              <div className="mb-2 flex items-center gap-2 text-white/55">
                <Code1 size={14} color="currentColor" /> POST /v1/payouts
              </div>
              <p>{"{"}</p>
              <p className="pl-4"><span className="text-[#7fb0ff]">&quot;amount&quot;</span>: 1840.50,</p>
              <p className="pl-4"><span className="text-[#7fb0ff]">&quot;currency&quot;</span>: <span className="text-[#ffb4ad]">&quot;INR&quot;</span>,</p>
              <p className="pl-4"><span className="text-[#7fb0ff]">&quot;rail&quot;</span>: <span className="text-[#ffb4ad]">&quot;real_time&quot;</span></p>
              <p>{"}"}</p>
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#16a34a]/20 px-2 py-0.5 text-[10px] text-[#4ade80]">
                <Global size={11} color="currentColor" /> 200 OK
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CardHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="relative z-10 p-6">
      <h3 className="t-h3">{title}</h3>
      <p className="t-sm mt-2 max-w-[240px]">{lead}</p>
    </div>
  );
}

