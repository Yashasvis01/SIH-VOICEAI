import { createClient } from '@supabase/supabase-js'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const supabasePublishableKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabasePublishableKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null

export interface ContactInquiryPayload {
  inquiry_type: 'general' | 'pilot'
  full_name: string
  email: string
  organization: string | null
  message: string
  consent_given: true
}

export interface UserFeedbackPayload {
  easy_to_understand: string
  most_useful_feature: string
  would_use_solution: string
  suggestions: string
  pilot_interest: string
  consent_given: true
}

export async function submitContactInquiry(payload: ContactInquiryPayload): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return {
      ok: false,
      error: 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in frontend/.env.',
    }
  }

  // Note: Do NOT chain .select() — anon role has column-scoped INSERT only (no public SELECT) to protect privacy.
  const { error } = await supabase.from('contact_inquiries').insert({
    inquiry_type: payload.inquiry_type,
    full_name: payload.full_name.trim(),
    email: payload.email.trim(),
    organization: payload.organization ? payload.organization.trim() : null,
    message: payload.message.trim(),
    consent_given: payload.consent_given,
  })

  if (error) {
    return { ok: false, error: error.message || 'Unable to save your inquiry. Please try again.' }
  }
  return { ok: true }
}

export async function submitUserFeedback(payload: UserFeedbackPayload): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return {
      ok: false,
      error: 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in frontend/.env.',
    }
  }

  const { error } = await supabase.from('user_feedback').insert({
    easy_to_understand: payload.easy_to_understand.trim(),
    most_useful_feature: payload.most_useful_feature.trim(),
    would_use_solution: payload.would_use_solution.trim(),
    suggestions: payload.suggestions.trim(),
    pilot_interest: payload.pilot_interest.trim(),
    consent_given: payload.consent_given,
  })

  if (error) {
    return { ok: false, error: error.message || 'Unable to save your feedback. Please try again.' }
  }
  return { ok: true }
}
