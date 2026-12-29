import { Github, Info, Linkedin, User } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { PROJECT_META, TEAM_MEMBERS } from '../data/siteContent'

export function TeamPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            index="014"
            tag="Team Alphax"
            title="Building Intelligent Security for a World Where Voices Can Be Replicated."
            description={`Multidisciplinary team structure for VoxShield AI (${PROJECT_META.team} — ${PROJECT_META.department}). Category: ${PROJECT_META.category} · Theme: ${PROJECT_META.theme}.`}
          />
        </div>

        <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
          <Info className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Placeholder Profile Notice:</strong> Suggested six-role engineering structure is displayed below. Actual member names, photographs, LinkedIn URLs, and GitHub links should be inserted inside{' '}
            <code className="font-mono text-cyan-300">frontend/src/data/siteContent.ts</code> once confirmed by Team Alphax.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, i) => (
            <Reveal key={member.slot} delay={i * 0.05}>
              <article className="glass-panel glass-panel-hover frame-corners rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-violet-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                        <User className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                          Role {member.slot}
                        </span>
                        <h2 className="font-display text-base font-bold text-white leading-snug">
                          {member.roleCategory}
                        </h2>
                        <p className="text-xs text-slate-400 italic mt-0.5">{member.name}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      Suggested Responsibilities
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                      {member.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] font-mono text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-4 text-[11px] font-mono text-slate-500">
                  <span className="inline-flex items-center gap-1.5" title="Replace placeholder in siteContent.ts">
                    <Linkedin className="h-3.5 w-3.5" />
                    {member.linkedinPlaceholder}
                  </span>
                  <span className="inline-flex items-center gap-1.5" title="Replace placeholder in siteContent.ts">
                    <Github className="h-3.5 w-3.5" />
                    {member.githubPlaceholder}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
