import { Code2, Cpu, LayoutDashboard, Server } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { ImplementationBadge } from '../components/StatusBadge'
import { Reveal } from '../components/Reveal'
import { TECH_STACK, TechItem } from '../data/siteContent'

const GROUPS: {
  name: TechItem['category']
  icon: typeof Cpu
  desc: string
}[] = [
  {
    name: 'Programming & AI',
    icon: Cpu,
    desc: 'Core ML ecosystem powering the planned deepfake detection ensemble and optimized inference.',
  },
  {
    name: 'Audio Intelligence',
    icon: Code2,
    desc: 'Digital signal processing, time-frequency representations, VAD, and speaker embedding comparison.',
  },
  {
    name: 'Backend',
    icon: Server,
    desc: 'Typed API validation layer and planned persistent storage for risk policies and metadata.',
  },
  {
    name: 'Frontend',
    icon: LayoutDashboard,
    desc: 'Responsive dark cybersecurity interface, interactive dashboard visualizations, and browser audio preview.',
  },
]

export function TechnologyPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          index="010"
          tag="Technology Stack"
          title="Built With Modern, Credible Engineering."
          description="Every technology listed below is tagged honestly based on whether it is actively implemented in this repository or part of the planned full-scale ML architecture."
        />

        <div className="space-y-12">
          {GROUPS.map((group) => {
            const items = TECH_STACK.filter((t) => t.category === group.name)
            return (
              <Reveal key={group.name}>
                <section className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-800/80">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-300">
                        <group.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold text-white">{group.name}</h2>
                        <p className="text-xs text-slate-400">{group.desc}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {items.map((tech) => (
                      <div key={tech.name} className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h3 className="font-display text-base font-semibold text-white">{tech.name}</h3>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">{tech.purpose}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-800/70">
                          <ImplementationBadge status={tech.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
