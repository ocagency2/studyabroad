import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Star,
  MapPin,
  Calendar,
  Home,
  Compass,
  Camera,
  MessageCircle,
  Sparkles,
  Phone,
  GraduationCap,
  FileCheck,
  Plane,
  Building2,
  BookOpen,
  X,
} from "lucide-react";

import tsmu1 from "@/assets/tsmu-1.jpg";
import tsmu2 from "@/assets/tsmu-2.jpg";
import tsmu3 from "@/assets/tsmu-3.jpg";
import tsmu4 from "@/assets/tsmu-4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const WHY_UZ = [
  "Safe & student-friendly country",
  "English-medium MBBS",
  "6-year MBBS program",
  "Affordable education",
  "International student support",
  "Complete admission assistance",
];

const WHY_TSMU = [
  "Experienced faculty",
  "Modern campus",
  "Clinical training",
  "English-medium education",
  "International students welcome",
];

const SERVICES = [
  "University Admission",
  "Visa Assistance",
  "Hostel Arrangement",
  "Mess / Food Guidance",
  "Registration Support",
  "Document Verification",
  "Police Verification Assistance",
  "Travel Guidance",
  "Airport Assistance",
  "Student Support",
];

const PROCESS = [
  { n: "01", t: "Apply", d: "Submit your enquiry with basic details." },
  { n: "02", t: "Document Verification", d: "We verify eligibility & records." },
  { n: "03", t: "University Admission", d: "Application filed with TSMU." },
  { n: "04", t: "Admission Letter", d: "Official offer letter issued." },
  { n: "05", t: "Visa Processing", d: "Full visa documentation support." },
  { n: "06", t: "Travel to Uzbekistan", d: "Flights & airport assistance." },
  { n: "07", t: "Join University", d: "Hostel, mess & registration handled." },
];

const INCLUDED = [
  "Admission Assistance",
  "Visa Guidance",
  "Hostel Assistance",
  "Food/Mess Guidance",
  "Registration Support",
  "Document Assistance",
  "Student Support Before & After Arrival",
];

function Index() {
  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });
  const [rot, setRot] = useState({ x: -18, y: 24 });
  const [open, setOpen] = useState(false);
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      setRot({ x: -18 + dy * -14, y: 24 + dx * 32 });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none fixed z-0 hidden h-[420px] w-[420px] rounded-full opacity-40 blur-3xl transition-transform duration-300 md:block"
        style={{
          left: cursor.x - 210,
          top: cursor.y - 210,
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--electric) 55%, transparent) 0%, transparent 70%)",
        }}
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 hidden md:block">
        <div className="animate-float-slower absolute left-[6%] top-[38%] h-16 w-16 rounded-full bg-orange brutal-border" />
        <div className="animate-float-slow absolute right-[8%] top-[18%] h-24 w-24 rotate-12 rounded-[24px] bg-lime brutal-border" />
        <div className="animate-float-slower absolute bottom-[16%] left-[42%] h-10 w-32 rounded-full bg-purple brutal-border" />
      </div>

      {/* Announcement */}
      <div className="relative z-30 pt-4">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center px-4">
          <a
            href="#contact"
            className="animate-rise flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-primary-foreground brutal-border sm:gap-3 sm:px-5"
          >
            <span className="animate-pulse-dot inline-block h-2 w-2 rounded-full bg-lime" />
            <span className="label-xs">2026 Intake</span>
            <span className="hidden text-xs sm:inline sm:text-sm">MBBS admissions open at TSMU — limited seats</span>
            <span className="text-xs sm:hidden">TSMU admissions open</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="relative z-30 mt-4 sm:mt-5">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground brutal-border sm:h-12 sm:w-12">
              <span className="font-bold">OC</span>
            </div>
            <div className="min-w-0">
              <div className="truncate text-base font-bold leading-tight tracking-tight sm:text-lg">OC Student Travels</div>
              <div className="label-xs hidden text-ink-soft sm:block">MBBS · Uzbekistan · TSMU</div>
            </div>
          </div>
          <nav className="hidden items-center gap-1 rounded-full bg-card px-2 py-2 brutal-border lg:flex">
            {[
              ["About", "about"],
              ["Why TSMU", "tsmu"],
              ["Process", "process"],
              ["Services", "services"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="brutal-shadow brutal-shadow-hover grid h-14 w-14 shrink-0 place-items-center rounded-full bg-electric text-white brutal-border sm:h-16 sm:w-16"
            aria-label="Open application form"
          >
            <ArrowUpRight className="h-6 w-6" strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {/* Ticker */}
      <div className="relative z-20 mt-6 overflow-hidden border-y-2 border-ink bg-card py-3">
        <div className="animate-ticker flex w-max gap-8 whitespace-nowrap sm:gap-10">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
              {[
                "MBBS in English",
                "6-Year Program",
                "Tashkent State Medical University",
                "Visa · Hostel · Travel",
                "Since 2019",
                "500+ Students Placed",
                "Airport Assistance",
              ].map((t) => (
                <div key={`${i}-${t}`} className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4" />
                  <span className="label-xs">{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1.15fr_0.95fr] lg:gap-8">
          {/* Left: headline */}
          <div className="animate-rise flex flex-col">
            <span className="label-xs mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-card px-3 py-1.5 brutal-border">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" />
              Intake · 2026
            </span>
            <h1 className="text-[44px] font-bold leading-[0.95] tracking-tight sm:text-[64px] lg:text-[82px]">
              Study
              <br />
              <span className="italic text-orange">MBBS</span>
              <br />
              in Uzbekistan<span className="text-electric">.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
              Start your medical career at <strong className="text-ink">Tashkent State Medical University</strong> with complete admission
              guidance and student support from OC Student Travels.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "English-medium 6-year MBBS program",
                "Visa, hostel, mess & travel — fully handled",
                "Support before and after arrival in Tashkent",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime brutal-border">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="brutal-shadow brutal-shadow-hover inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground brutal-border"
              >
                Apply now
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="#process"
                className="inline-flex items-center gap-2 rounded-full bg-transparent px-6 py-3.5 text-sm font-semibold text-primary transition-colors brutal-border hover:bg-primary hover:text-primary-foreground"
              >
                View process
              </a>
            </div>
          </div>

          {/* Center: cube */}
          <div className="relative flex items-center justify-center py-4 sm:py-6" style={{ perspective: "1400px" }}>
            <div
              className="animate-float-slow absolute -left-2 top-2 z-10 rounded-2xl bg-purple px-3 py-2 text-xs font-semibold text-white brutal-border sm:-left-6 sm:top-6"
              style={{ transform: "rotate(-6deg)" }}
            >
              TSMU · Est. 1919
            </div>
            <div
              className="animate-float-slower absolute -right-1 bottom-4 z-10 rounded-2xl bg-orange px-3 py-2 text-xs font-semibold text-white brutal-border sm:-right-2 sm:bottom-8"
              style={{ transform: "rotate(4deg)" }}
            >
              6-Year MBBS
            </div>

            <div
              ref={cubeRef}
              className="relative h-[260px] w-[260px] sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                transition: "transform 400ms cubic-bezier(0.2, 0.9, 0.2, 1)",
              }}
            >
              {/* 6 faces: image + colored panel overlays like reference collage */}
              <PanelFace
                translate="translateZ(var(--half))"
                img={tsmu1}
                alt="TSMU Facade"
                panels={[
                  { top: "0%", left: "0%", w: "42%", h: "18%", color: "var(--electric)" },
                  { top: "0%", right: "0%", w: "22%", h: "26%", color: "var(--brand-orange)" },
                  { bottom: "0%", left: "18%", w: "26%", h: "12%", color: "var(--lime)" },
                ]}
                label="TSMU · Main"
              />
              <PanelFace
                translate="rotateY(180deg) translateZ(var(--half))"
                img={tsmu3}
                alt="TSMU Interior"
                panels={[
                  { top: "0%", left: "0%", w: "30%", h: "22%", color: "var(--brand-purple)" },
                  { bottom: "0%", right: "0%", w: "40%", h: "16%", color: "var(--lime)" },
                ]}
                label="Library · Study"
              />
              <PanelFace
                translate="rotateY(90deg) translateZ(var(--half))"
                img={tsmu2}
                alt="Students"
                panels={[
                  { top: "0%", right: "0%", w: "36%", h: "20%", color: "var(--electric)" },
                  { bottom: "0%", left: "0%", w: "24%", h: "14%", color: "var(--brand-orange)" },
                ]}
                label="Campus Life"
              />
              <PanelFace
                translate="rotateY(-90deg) translateZ(var(--half))"
                img={tsmu4}
                alt="Tashkent"
                panels={[
                  { top: "0%", left: "20%", w: "30%", h: "16%", color: "var(--brand-orange)" },
                  { bottom: "0%", right: "10%", w: "28%", h: "18%", color: "var(--brand-purple)" },
                ]}
                label="Tashkent · UZ"
              />
              <CubeFace transform="rotateX(90deg) translateZ(var(--half))" bg="var(--electric)">
                <div className="grid h-full w-full place-content-center gap-1 p-6 text-center text-white">
                  <div className="label-xs opacity-80">Duration</div>
                  <div className="text-5xl font-bold sm:text-7xl">6</div>
                  <div className="text-xs">Years · English medium</div>
                </div>
              </CubeFace>
              <CubeFace transform="rotateX(-90deg) translateZ(var(--half))" bg="var(--lime)">
                <div className="grid h-full w-full place-content-center gap-1 p-6 text-center">
                  <div className="label-xs">Placed</div>
                  <div className="text-5xl font-bold sm:text-7xl">500+</div>
                  <div className="text-xs">Students since 2019</div>
                </div>
              </CubeFace>
            </div>
          </div>

          {/* Right: cards */}
          <div className="flex flex-col gap-4">
            <div className="animate-float-slow brutal-shadow brutal-shadow-hover relative rounded-3xl bg-card p-5 brutal-border">
              <div className="flex items-center justify-between">
                <span className="label-xs">Student review</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed">
                "OC handled everything — admission, visa, hostel. I landed in Tashkent and just started studying."
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-orange text-xs font-bold text-white brutal-border">
                  A
                </div>
                <div>
                  <div className="text-xs font-semibold">Aisha R.</div>
                  <div className="label-xs text-ink-soft">MBBS · Year 2, TSMU</div>
                </div>
              </div>
            </div>

            <div className="animate-float-slower brutal-shadow brutal-shadow-hover -ml-2 rounded-3xl bg-electric p-5 text-white brutal-border sm:-ml-2">
              <div className="flex items-center gap-2">
                <span className="animate-pulse-dot inline-block h-2 w-2 rounded-full bg-lime" />
                <span className="label-xs">Live · Admissions</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Stat n="500+" l="Students placed" />
                <Stat n="6yr" l="MBBS duration" />
                <Stat n="EN" l="Medium" />
                <Stat n="98%" l="Visa success" />
              </div>
            </div>

            <div className="animate-float-slow brutal-shadow brutal-shadow-hover ml-3 overflow-hidden rounded-3xl bg-card brutal-border sm:ml-4">
              <div className="relative h-32 w-full bg-cream-deep">
                <svg className="h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id="g" width="12" height="12" patternUnits="userSpaceOnUse">
                      <path d="M12 0H0V12" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
                    </pattern>
                  </defs>
                  <rect width="200" height="100" fill="url(#g)" className="text-ink" />
                  <path d="M0 60 Q40 40 80 55 T160 45 T200 50" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink" />
                  <circle cx="120" cy="48" r="4" fill="var(--brand-orange)" stroke="currentColor" strokeWidth="1.5" className="text-ink" />
                </svg>
                <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
                  <MapPin className="h-3 w-3" /> Tashkent
                </div>
              </div>
              <div className="p-4">
                <div className="label-xs">University</div>
                <div className="mt-1 text-sm font-semibold">Tashkent State Medical University</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="brutal-shadow brutal-shadow-hover overflow-hidden rounded-3xl brutal-border">
                <img src={tsmu2} alt="Students" width={512} height={256} className="h-24 w-full object-cover sm:h-28" loading="lazy" />
                <div className="flex items-center justify-between bg-card px-3 py-2">
                  <span className="label-xs">Campus</span>
                  <Camera className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="brutal-shadow brutal-shadow-hover flex flex-col justify-between rounded-3xl bg-lime p-4 brutal-border">
                <Calendar className="h-5 w-5" />
                <div>
                  <div className="text-xs font-semibold">Next intake</div>
                  <div className="text-lg font-bold leading-tight">Sept 2026</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="Your medical career, guided end-to-end.">
        <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
          OC Student Travels helps Indian and international students secure admission at Tashkent State Medical University (TSMU) —
          one of Uzbekistan's oldest and most respected medical institutions. From your first enquiry to landing in Tashkent, we
          handle documents, visas, hostel, mess and registration so you can focus on studying.
        </p>
      </Section>

      {/* Why Uzbekistan */}
      <Section id="why" eyebrow="Why Uzbekistan" title="A safe, affordable path to MBBS." bg>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_UZ.map((f, i) => (
            <div key={f} className="brutal-shadow brutal-shadow-hover flex items-start gap-3 rounded-2xl bg-card p-4 brutal-border">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime brutal-border">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <div>
                <div className="label-xs text-ink-soft">0{i + 1}</div>
                <div className="text-sm font-semibold">{f}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Why TSMU */}
      <Section id="tsmu" eyebrow="Why TSMU" title="A campus built for future doctors.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="overflow-hidden rounded-3xl brutal-border brutal-shadow">
            <img src={tsmu1} alt="TSMU campus" width={1024} height={640} className="h-full max-h-[420px] w-full object-cover" loading="lazy" />
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {WHY_TSMU.map((f) => (
              <li key={f} className="brutal-shadow brutal-shadow-hover flex items-center gap-3 rounded-2xl bg-card p-4 brutal-border">
                <Building2 className="h-5 w-5 shrink-0" />
                <span className="text-sm font-semibold">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" eyebrow="Our Services" title="Everything you need — from enquiry to enrollment." bg>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SERVICES.map((s, i) => {
            const colors = ["bg-electric text-white", "bg-lime", "bg-orange text-white", "bg-purple text-white", "bg-card"];
            const c = colors[i % colors.length];
            return (
              <div key={s} className={`brutal-shadow brutal-shadow-hover flex min-h-[110px] flex-col justify-between rounded-2xl p-4 brutal-border ${c}`}>
                <div className="label-xs opacity-80">0{i + 1}</div>
                <div className="text-sm font-bold leading-tight">{s}</div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Process */}
      <Section id="process" eyebrow="Admission Process" title="Seven steps from apply to arrive.">
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.n} className="brutal-shadow brutal-shadow-hover flex flex-col gap-2 rounded-3xl bg-card p-5 brutal-border">
              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold">{p.n}</span>
                <FileCheck className="h-5 w-5" />
              </div>
              <div className="text-base font-bold">{p.t}</div>
              <div className="text-xs text-ink-soft">{p.d}</div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Course + Included */}
      <Section id="course" eyebrow="Course & Inclusions" title="What you're signing up for." bg>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="brutal-shadow rounded-3xl bg-primary p-6 text-primary-foreground brutal-border sm:p-8">
            <div className="label-xs opacity-70">Course Details</div>
            <div className="mt-4 grid grid-cols-2 gap-5">
              <CourseRow k="Course" v="MBBS" />
              <CourseRow k="Duration" v="6 Years" />
              <CourseRow k="Language" v="English" />
              <CourseRow k="University" v="TSMU" />
            </div>
            <div className="mt-6 border-t-2 border-cream/20 pt-4 text-xs opacity-80">
              Tashkent State Medical University · Tashkent, Uzbekistan
            </div>
          </div>
          <div className="brutal-shadow rounded-3xl bg-card p-6 brutal-border sm:p-8">
            <div className="label-xs">What's Included</div>
            <ul className="mt-4 space-y-3">
              {INCLUDED.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime brutal-border">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact / Help */}
      <Section id="contact" eyebrow="Need Help?" title="Talk to our admission counselors.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div className="brutal-shadow rounded-3xl bg-card p-6 brutal-border sm:p-8">
            <p className="text-base leading-relaxed text-ink-soft">
              Complete guidance on eligibility, admission process, fees, travel, accommodation, and student life.
              Reach out — we usually reply within a few hours.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ContactCard label="Tashkent Office" v="WhatsApp available" icon={<Phone className="h-4 w-4" />} />
              <ContactCard label="India Office" v="Admission Support" icon={<Phone className="h-4 w-4" />} />
              <ContactCard label="Zain" v="Admission Counselor" icon={<MessageCircle className="h-4 w-4" />} />
              <ContactCard label="Email" v="admissions@ocstudent.travel" icon={<BookOpen className="h-4 w-4" />} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="brutal-shadow brutal-shadow-hover mt-6 inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3.5 text-sm font-semibold text-white brutal-border"
            >
              Start your application
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="brutal-shadow rounded-3xl bg-orange p-6 text-white brutal-border sm:p-8">
            <GraduationCap className="h-8 w-8" />
            <div className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
              Your white coat starts with one form.
            </div>
            <p className="mt-3 text-sm opacity-90">
              Two minutes to submit. A counselor will call you back with next steps for MBBS at TSMU.
            </p>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="mx-auto max-w-[1400px] px-4 pb-40 pt-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 border-t-2 border-ink pt-6 sm:flex-row sm:items-center">
          <div className="label-xs">© {new Date().getFullYear()} OC Student Travels · MBBS Admissions</div>
          <div className="label-xs text-ink-soft">Tashkent · India</div>
        </div>
      </footer>

      {/* Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6">
        <div className="pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto rounded-full bg-card p-2 brutal-border brutal-shadow">
          {[
            { icon: Home, label: "Top", href: "#" },
            { icon: Compass, label: "Why", href: "#why" },
            { icon: Building2, label: "TSMU", href: "#tsmu" },
            { icon: Plane, label: "Process", href: "#process" },
            { icon: MessageCircle, label: "Talk", href: "#contact" },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="group flex shrink-0 items-center gap-2 rounded-full px-3 py-2 transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Icon className="h-4 w-4" />
              <span className="hidden text-xs font-semibold sm:inline sm:w-0 sm:overflow-hidden sm:transition-all sm:group-hover:w-auto sm:group-hover:pl-1">
                {label}
              </span>
            </a>
          ))}
          <div className="mx-1 h-6 w-px bg-ink/20" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 rounded-full bg-electric px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
          >
            Apply
          </button>
        </div>
      </div>

      <ApplyDialog open={open} onClose={() => setOpen(false)} />

      <style>{`
        :root { --half: 130px; }
        @media (min-width: 640px) { :root { --half: 190px; } }
        @media (min-width: 1024px) { :root { --half: 210px; } }
      `}</style>
    </main>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  bg,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  bg?: boolean;
}) {
  return (
    <section id={id} className={`relative z-10 ${bg ? "bg-cream-deep" : ""} border-t-2 border-ink`}>
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <span className="label-xs inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 brutal-border">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" />
              {eyebrow}
            </span>
            <h2 className="mt-4 max-w-3xl text-[32px] font-bold leading-[1.02] tracking-tight sm:text-[46px] lg:text-[56px]">
              {title}
            </h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

function CubeFace({
  children,
  transform,
  bg,
}: {
  children: React.ReactNode;
  transform: string;
  bg: string;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-3xl brutal-border"
      style={{
        transform,
        backgroundColor: bg,
        boxShadow: "0 20px 40px -20px rgba(0,0,0,0.25)",
        backfaceVisibility: "hidden",
      }}
    >
      {children}
    </div>
  );
}

type Panel = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  w: string;
  h: string;
  color: string;
};

function PanelFace({
  translate,
  img,
  alt,
  panels,
  label,
}: {
  translate: string;
  img: string;
  alt: string;
  panels: Panel[];
  label: string;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-3xl bg-cream brutal-border"
      style={{
        transform: translate,
        boxShadow: "0 20px 40px -20px rgba(0,0,0,0.25)",
        backfaceVisibility: "hidden",
      }}
    >
      <img src={img} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      {panels.map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: p.top,
            bottom: p.bottom,
            left: p.left,
            right: p.right,
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
            borderTop: "2px solid var(--ink)",
            borderBottom: "2px solid var(--ink)",
            borderLeft: "2px solid var(--ink)",
            borderRight: "2px solid var(--ink)",
          }}
        />
      ))}
      <div className="absolute bottom-3 left-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
        {label}
      </div>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="text-2xl font-bold leading-none">{n}</div>
      <div className="label-xs mt-1 opacity-80">{l}</div>
    </div>
  );
}

function CourseRow({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="label-xs opacity-60">{k}</div>
      <div className="mt-1 text-xl font-bold sm:text-2xl">{v}</div>
    </div>
  );
}

function ContactCard({ label, v, icon }: { label: string; v: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-cream-deep p-4 brutal-border">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="label-xs text-ink-soft">{label}</div>
        <div className="truncate text-sm font-semibold">{v}</div>
      </div>
    </div>
  );
}

function ApplyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [state, setState] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    qualification: "12th Science (PCB)",
    intake: "September 2026",
    notes: "",
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return;
    setState("sent");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto p-3 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-lg animate-rise rounded-[28px] bg-card brutal-border brutal-shadow">
        <div className="flex items-center justify-between border-b-2 border-ink px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-electric text-white brutal-border">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <div className="label-xs text-ink-soft">MBBS · TSMU</div>
              <div className="text-sm font-bold">Apply for admission</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-cream-deep brutal-border transition-transform hover:scale-105"
            aria-label="Close form"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {state === "sent" ? (
          <div className="px-5 py-10 text-center sm:px-8">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime brutal-border">
              <Check className="h-6 w-6" strokeWidth={3} />
            </div>
            <div className="mt-4 text-xl font-bold">Application received</div>
            <p className="mt-2 text-sm text-ink-soft">
              A counselor from OC Student Travels will reach out within one working day with next steps.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="brutal-shadow brutal-shadow-hover mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground brutal-border"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-3 px-5 py-5 sm:grid-cols-2 sm:px-6">
            <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Phone (WhatsApp)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required type="tel" />
            <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required type="email" className="sm:col-span-2" />
            <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
            <SelectField
              label="Qualification"
              value={form.qualification}
              onChange={(v) => setForm({ ...form, qualification: v })}
              options={["12th Science (PCB)", "12th Appearing", "Diploma / Other"]}
            />
            <SelectField
              label="Intake"
              value={form.intake}
              onChange={(v) => setForm({ ...form, intake: v })}
              options={["September 2026", "February 2027", "September 2027"]}
              className="sm:col-span-2"
            />
            <label className="sm:col-span-2">
              <span className="label-xs mb-1 block text-ink-soft">Notes (optional)</span>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full rounded-2xl bg-cream-deep px-4 py-3 text-sm brutal-border focus:outline-none focus:ring-2 focus:ring-electric"
                placeholder="Anything we should know?"
              />
            </label>
            <div className="mt-1 flex items-center justify-between gap-3 sm:col-span-2">
              <span className="label-xs text-ink-soft">Your data stays with OC.</span>
              <button
                type="submit"
                className="brutal-shadow brutal-shadow-hover inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 text-sm font-semibold text-white brutal-border"
              >
                Submit
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="label-xs mb-1 block text-ink-soft">{label}{required ? " *" : ""}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        maxLength={120}
        className="w-full rounded-2xl bg-cream-deep px-4 py-3 text-sm brutal-border focus:outline-none focus:ring-2 focus:ring-electric"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="label-xs mb-1 block text-ink-soft">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl bg-cream-deep px-4 py-3 text-sm brutal-border focus:outline-none focus:ring-2 focus:ring-electric"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
