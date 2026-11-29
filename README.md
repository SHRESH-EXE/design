# LPU OneHub — Unified Student Operating Portal

> **Executive Student Operating Portal for Lovely Professional University (LPU)**  
> Consolidating 7 fragmented university portals (*UMS, MyClass, LPU Live, NeoColab, OAS, Seating Plan, and Digital ID*) into a single-pane command center with Single Sign-On (SSO).

---

## 🌟 Key Features

- **Institutional SSO & Biometric Auth (`SSOLogin.tsx`):**
  - WebGL animated `GlassFold` shader canvas.
  - Asymmetric institutional split-screen layout with radiant amber (`#FF6B00`) and obsidian (`#06080F`) glassmorphism.
  - One-tap FIDO2/WebAuthn biometrics and registration number credential sign-in.
  - Interactive live student pass preview before authentication.

- **Executive Command Cockpit (`DashboardView.tsx`):**
  - **4 Instant Telemetry Metrics:** Next lecture countdown, statutory attendance health, upcoming lab/exam deadlines, and verified academic CGPA.
  - **Live Today's Schedule Terminal:** Real-time countdowns, classroom wayfinding triggers, faculty contacts, and class types.
  - **Interactive Attendance Predictor & "Can I Skip?" Calculator:** Real-time simulation of aggregate and subject-specific attendance against the mandatory 75% university policy.
  - **Mini Digital ID Quick Pass:** Holographic turnstile clearance widget.
  - **Critical Deadlines Strip:** Direct jump targets to NeoColab IDE, OAS Exam, and assignments.
  - **Urgent University Circulars:** Priority academic announcements with full drawer reader.

- **Integrated Digital ID Card (`DigitalIDModal.tsx`):**
  - 3D interactive specular sheen tilt card with micro-holographic badge.
  - Real-time animated anti-spoofing laser line scanning across dynamic QR code.
  - Live seconds ticker and verified turnstile clearance status for campus gates, hostels, and SCSE computer labs.

- **Consolidated Academic Modules:**
  - **Block Map & Interactive Wayfinding (`BlockMapModal.tsx`):** Step-by-step navigation instructions for Block 34, 38, Uni-Mall, and Central Library.
  - **Examination Seating Allotment (`SeatingPlanModal.tsx`):** Visual desk grid locator with room and roll-number mapping.
  - **NeoColab Integrated Coding Workspace (`NeoColabWorkspace.tsx`):** Embedded programming environment with test case runner.
  - **OAS Online Assessment System (`OASExamWorkspace.tsx`):** Timed assessment runner with auto-save telemetry.
  - **System Federation Status (`PlatformStatusModal.tsx`):** Real-time health beacons and latency monitors for all 7 university subsystems.
  - **Interactive 3D Cursor Physics (`Cursor3DBackground.tsx`):** Smooth mouse-following light field.

---

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS with custom glassmorphism utilities & CSS variables
- **Icons:** Lucide React
- **Graphics & Shaders:** WebGL 1.0 Fragment Shader (`GlassFold`) & Canvas Confetti
- **Tooling:** Vite, PostCSS, Autoprefixer

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/SHRESH-EXE/design.git
cd design

# Install dependencies
npm install

# Start local development server
npm run dev
```

The portal will be accessible at `http://localhost:5173/`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 👥 Student Dossier (Mock Persona)

- **Student:** Shreyansh Kumar Singh
- **Registration No:** 12604821
- **Roll No:** RK23SEA42
- **Program:** B.Tech Computer Science & Engineering (AI & Machine Learning Core)
- **School:** School of Computer Science & Engineering (SCSE)
- **Hostel:** Boys Hostel 4 (BH-4)
