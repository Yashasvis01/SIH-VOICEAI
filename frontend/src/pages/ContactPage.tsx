import { FormEvent, useState } from 'react'
import { AlertCircle, CheckCircle2, Github, Info, Linkedin, Loader2, Mail, Send, User } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { PROJECT_META } from '../data/siteContent'
import { submitContactInquiry, submitUserFeedback } from '../lib/supabase'

type TabKey = 'general' | 'pilot' | 'feedback'

interface FormErrors {
  [key: string]: string
}

export function ContactPage() {
  const [tab, setTab] = useState<TabKey>('general')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})

  // General & Pilot fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)

  // Feedback fields (exact 5 requested questions)
  const [easyToUnderstand, setEasyToUnderstand] = useState('Yes, very clear')
  const [mostUsefulFeature, setMostUsefulFeature] = useState('Interactive Demo & Decision Engine')
  const [wouldUseSolution, setWouldUseSolution] = useState('Yes, if validated')
  const [suggestions, setSuggestions] = useState('')
  const [pilotInterest, setPilotInterest] = useState('Maybe later')

  const emailValid = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())

  const resetNotice = () => {
    setSubmitted(false)
    setSubmitError(null)
    setErrors({})
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    const nextErrors: FormErrors = {}

    if (tab !== 'feedback') {
      if (name.trim().length < 2) nextErrors.name = 'Please enter your name (at least 2 characters).'
      if (!emailValid(email)) nextErrors.email = 'Please enter a valid email address.'
      if (tab === 'pilot' && organization.trim().length < 2) {
        nextErrors.organization = 'Please specify your organization name.'
      }
      if (message.trim().length < 12) {
        nextErrors.message = 'Please include a short message (at least 12 characters).'
      }
    } else {
      if (suggestions.trim().length < 6) {
        nextErrors.suggestions = 'Please share a brief suggestion or comment.'
      }
    }

    if (!consent) {
      nextErrors.consent = 'Please confirm your consent to store this submission securely in our VoxShield AI Supabase database.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const result =
      tab === 'feedback'
        ? await submitUserFeedback({
            easy_to_understand: easyToUnderstand,
            most_useful_feature: mostUsefulFeature,
            would_use_solution: wouldUseSolution,
            suggestions,
            pilot_interest: pilotInterest,
            consent_given: true,
          })
        : await submitContactInquiry({
            inquiry_type: tab,
            full_name: name,
            email,
            organization: tab === 'pilot' ? organization : null,
            message,
            consent_given: true,
          })
    setSubmitting(false)

    if (!result.ok) {
      setSubmitError(result.error || 'Could not submit your response right now. Please try again.')
      return
    }

    setSubmitted(true)
  }

  const inputClass =
    'w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors'

  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="016"
          tag="Contact & Feedback"
          title="Connect With Team Alphax."
          description="Reach out for project questions, potential research/pilot collaborations, or share structured feedback to help improve VoxShield AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Form Tabs */}
          <div className="lg:col-span-8 glass-panel frame-corners rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4" role="tablist">
              {[
                { key: 'general' as TabKey, label: 'General Enquiry' },
                { key: 'pilot' as TabKey, label: 'Organization / Pilot Enquiry' },
                { key: 'feedback' as TabKey, label: 'User Feedback' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.key}
                  onClick={() => {
                    setTab(item.key)
                    resetNotice()
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    tab === item.key
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/45'
                      : 'text-slate-400 hover:text-white border border-transparent hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/35 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <h2 className="font-display text-lg font-bold text-white">Submission Saved Successfully</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you! Your {tab === 'feedback' ? 'feedback responses have' : 'inquiry has'} been securely saved to our VoxShield AI backend database. Public visitors cannot view submitted entries; only Team Alphax can review them.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setSubmitError(null)
                    setName('')
                    setEmail('')
                    setOrganization('')
                    setMessage('')
                    setSuggestions('')
                    setConsent(false)
                  }}
                  className="btn-bracket px-4 py-2 text-xs cursor-pointer"
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {tab !== 'feedback' ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className={inputClass}
                        />
                        {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@organization.com"
                          className={inputClass}
                        />
                        {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                      </div>
                    </div>

                    {tab === 'pilot' && (
                      <div>
                        <label htmlFor="contact-org" className="block text-xs font-medium text-slate-300 mb-1.5">
                          Organization / Institution *
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Bank, enterprise security team, or research lab"
                          className={inputClass}
                        />
                        {errors.organization && <p className="mt-1 text-xs text-rose-400">{errors.organization}</p>}
                      </div>
                    )}

                    <div>
                      <label htmlFor="contact-msg" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          tab === 'pilot'
                            ? 'Describe the voice-security scenario or evaluation dataset you would like to explore...'
                            : 'How can Team Alphax help?'
                        }
                        className={inputClass}
                      />
                      {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="fb-1" className="block text-xs font-medium text-slate-200 mb-1.5">
                        1. Was VoxShield AI easy to understand?
                      </label>
                      <select id="fb-1" value={easyToUnderstand} onChange={(e) => setEasyToUnderstand(e.target.value)} className={inputClass}>
                        <option>Yes, very clear</option>
                        <option>Mostly clear</option>
                        <option>Somewhat technical / needs simplification</option>
                        <option>Confusing</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fb-2" className="block text-xs font-medium text-slate-200 mb-1.5">
                        2. Which feature did you find most useful?
                      </label>
                      <select id="fb-2" value={mostUsefulFeature} onChange={(e) => setMostUsefulFeature(e.target.value)} className={inputClass}>
                        <option>Interactive Demo & Decision Engine</option>
                        <option>Platform Security Dashboard</option>
                        <option>Technical Architecture & How It Works</option>
                        <option>Research & Evaluation Methodology</option>
                        <option>Engineering Insights (Recruiter View)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fb-3" className="block text-xs font-medium text-slate-200 mb-1.5">
                        3. Would you consider using this solution?
                      </label>
                      <select id="fb-3" value={wouldUseSolution} onChange={(e) => setWouldUseSolution(e.target.value)} className={inputClass}>
                        <option>Yes, if validated</option>
                        <option>Possibly for enterprise workflows</option>
                        <option>Unsure yet</option>
                        <option>No</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fb-4" className="block text-xs font-medium text-slate-200 mb-1.5">
                        4. What improvements would you suggest? *
                      </label>
                      <textarea
                        id="fb-4"
                        rows={3}
                        value={suggestions}
                        onChange={(e) => setSuggestions(e.target.value)}
                        placeholder="Share suggestions on UX, detection transparency, languages, or architecture..."
                        className={inputClass}
                      />
                      {errors.suggestions && <p className="mt-1 text-xs text-rose-400">{errors.suggestions}</p>}
                    </div>

                    <div>
                      <label htmlFor="fb-5" className="block text-xs font-medium text-slate-200 mb-1.5">
                        5. Would you be interested in pilot testing?
                      </label>
                      <select id="fb-5" value={pilotInterest} onChange={(e) => setPilotInterest(e.target.value)} className={inputClass}>
                        <option>Yes — please contact me once ready</option>
                        <option>Maybe later</option>
                        <option>No</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-cyan-400"
                    />
                    <span>
                      I consent to Team Alphax storing this {tab === 'feedback' ? 'feedback' : 'inquiry'} securely in our Supabase backend database solely to review and respond. No audio files are uploaded.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-rose-400">{errors.consent}</p>}
                </div>

                {submitError && (
                  <div role="alert" className="rounded-lg bg-rose-500/10 border border-rose-500/35 p-3 text-xs text-rose-200 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button type="submit" disabled={submitting} className="btn-chamfer px-7 py-3.5 text-xs cursor-pointer disabled:opacity-60">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitting ? 'Saving...' : tab === 'feedback' ? 'Submit Feedback' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Contact Details */}
          <div className="lg:col-span-4 space-y-5">
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-white">Contact Details</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase text-slate-500">Contact Person</p>
                    <p className="text-white font-medium">{PROJECT_META.contactName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase text-slate-500">Email</p>
                    <a
                      href={`mailto:${PROJECT_META.contactEmail}`}
                      className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4 break-all transition-colors"
                    >
                      {PROJECT_META.contactEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Linkedin className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase text-slate-500">LinkedIn</p>
                    <p className="text-slate-300 italic">[Team LinkedIn URL pending]</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Github className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase text-slate-500">GitHub</p>
                    <p className="text-slate-300 italic">[Repository URL pending]</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-2.5 text-xs text-slate-400 leading-relaxed">
              <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                <Info className="h-4 w-4" />
                Privacy Reminder
              </div>
              <p>
                Please do not paste sensitive banking credentials, private call recordings, or personal identification numbers into enquiry forms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
