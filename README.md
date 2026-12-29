# VoxShield AI

**Detect. Verify. Prevent.**  
*AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks.*

- **Team:** Alphax
- **Contact:** Yashasvi Singh (`yashasvis274@gmail.com`)
- **Category / Theme:** Software · AI Cybersecurity

> **Transparency Notice:** No trained voice-deepfake ML model weights are mounted in this build. All dashboard gauges, risk trajectories, and scenario recommendations operate strictly in **clearly labelled Illustrative Demo Mode** using sample data. The optional FastAPI backend validates uploaded audio files and explicitly returns HTTP `501 Not Implemented` until a real model is integrated into `backend/app/services/inference_pipeline.py`.

---

## Project Structure

```text
VOICE AI/
├── frontend/                  # React 19 + Vite + TypeScript + Tailwind CSS v4
│   ├── public/assets/         # Hero 3D shield emblem visual
│   ├── src/
│   │   ├── components/        # Navbar, Footer, HeroWaveform, ScoreGauge, AudioWaveformPreview, badges
│   │   ├── data/              # Illustrative demo scenarios & structured site content
│   │   ├── pages/             # All 11 routes (Home, Platform, Demo, HowItWorks, Technology,
│   │   │                      #   Applications, Research, Security, Team, Engineering, Contact)
│   │   ├── services/          # FastAPI health/upload client & audio validation
│   │   └── utils/             # Web Audio API waveform decoding & formatting helpers
│   └── package.json
├── backend/                   # Optional FastAPI scaffold
│   ├── app/
│   │   ├── config.py          # Environment-driven settings (pydantic-settings)
│   │   ├── main.py            # /api/v1/health & /api/v1/analyze (501 until model loaded)
│   │   └── services/          # Upload validator & VoiceSecurityPipeline interface
│   ├── .env.example
│   └── requirements.txt
└── README.md
```

---

## Quick Start (Frontend)

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Production Build & Type Check

```bash
cd frontend
npm run lint
npm run build
npm run preview
```

---

## Optional FastAPI Backend Scaffold

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Verify health endpoint: `http://localhost:8000/api/v1/health`

To point the frontend at a different backend URL, copy `frontend/.env.example` to `frontend/.env` and update `VITE_API_BASE_URL`.

---

## Updating Placeholders Before Final Submission

No fake names, testimonials, metrics, or repository URLs were invented. Update the following files with verified details once ready:

1. **Team Member Names & Links:** `frontend/src/data/siteContent.ts` (`TEAM_MEMBERS`)
2. **Contact Email / LinkedIn / GitHub:** `frontend/src/pages/ContactPage.tsx` and `frontend/src/pages/EngineeringPage.tsx`
3. **Experimental Metrics (after real training/evaluation):** `frontend/src/data/siteContent.ts` (`EVALUATION_METRICS`)
4. **Live Model Integration:** Implement `VoiceSecurityPipeline` in `backend/app/services/inference_pipeline.py` and flip `model_loaded` in `backend/app/config.py` only when real validated weights are loaded.

---

## Supabase Backend (Forms & Inquiries)

Contact inquiries (`general` / `pilot`) and user feedback submissions on `/contact` are stored in the **VoxShield AI** Supabase project (`ap-south-1` — Mumbai, ref: `nvpptryvgcrwjicwjpbb`).

- **Tables:**
  - `public.contact_inquiries` — stores General & Organization/Pilot inquiries with input checks, timestamps, and status workflow (`new`, `reviewing`, `replied`, `archived`).
  - `public.user_feedback` — stores the 5-question structured User Feedback responses.
- **Security (RLS):** Row Level Security is enabled on both tables with **column-scoped `INSERT`-only access** for `anon`/`authenticated`. Public visitors cannot read, edit, or delete submitted records. Review submissions in the Supabase Dashboard → Table Editor.
- **Frontend Environment:** `frontend/.env` (gitignored) holds `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Never place a `service_role` or secret key in frontend code.

---

## Local Verification Notes

- Upload & waveform preview use the browser's `Web Audio API` (`AudioContext.decodeAudioData`) and support `.wav`, `.mp3`, `.ogg`, `.m4a`, `.webm`, and `.flac` up to 15 MB.
- Microphone capture uses `MediaRecorder` only after explicit user interaction and browser permission.
- Forms on `/contact` validate input client-side + enforce Postgres constraints server-side, require explicit consent, and save directly to Supabase.
- Reduced-motion accessibility preferences (`prefers-reduced-motion`) are respected in CSS, canvas waveform animation, and Framer Motion (`<MotionConfig reducedMotion="user">`).
