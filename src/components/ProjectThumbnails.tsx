import type { ProjectId } from '../data/portfolioData';

interface ThumbnailProps {
  id: ProjectId;
}

function BrowserFrame({
  url,
  theme = 'dark',
  children,
}: {
  url: string;
  theme?: 'dark' | 'light';
  children: React.ReactNode;
}) {
  const isDark = theme === 'dark';
  return (
    <div
      className={`w-full h-full flex flex-col overflow-hidden ${
        isDark ? 'bg-[#0B1220] text-[#F8FAFC]' : 'bg-[#F8FAFC] text-[#111827]'
      }`}
    >
      <div
        className={`flex items-center gap-2 px-3 py-1.5 border-b shrink-0 ${
          isDark
            ? 'bg-[#161F30] border-white/10 text-slate-400'
            : 'bg-[#F1F5F9] border-[#E2E8F0] text-[#64748B]'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/25' : 'bg-slate-300'}`} />
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/25' : 'bg-slate-300'}`} />
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/25' : 'bg-slate-300'}`} />
        </div>
        <div
          className={`flex-1 min-w-0 truncate rounded px-2 py-0.5 text-[10px] font-mono ${
            isDark ? 'bg-black/25 text-slate-300' : 'bg-white text-[#475569] border border-[#E2E8F0]'
          }`}
        >
          {url}
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden relative">{children}</div>
    </div>
  );
}

export function ProjectThumbnail({ id }: ThumbnailProps) {
  switch (id) {
    /* -------------------- GRAPHIC DESIGN BOARDS -------------------- */
    case 'pixelhub-design':
      return (
        <div
          className="relative w-full h-full overflow-hidden bg-[#0b1220] text-[#f7f9fc] select-none"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {/* Subtle architectural grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,250,219,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(66,107,255,0.22) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="relative z-10 h-full w-full p-5 sm:p-6 grid grid-cols-12 gap-3.5">
            {/* Primary Brand Card */}
            <div className="col-span-8 bg-[#101828] border border-white/15 rounded-lg p-4 sm:p-5 flex flex-col justify-between shadow-lg">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-[#38fadb]">
                  IDENTITY SYSTEM
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-3 h-3 bg-[#38fadb] rounded-xs" />
                  <span className="w-3 h-3 bg-[#426bff] rounded-xs" />
                  <span className="w-3 h-3 bg-[#fc0ef5] rounded-xs" />
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-none">
                  PIXEL<span className="text-[#38fadb]">HUB</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#aab5c5] mt-2 font-sans">
                  Gaming · Workspace · Digital · Cafe · Community
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[9px] sm:text-[10px] text-[#aab5c5]">
                <span>Space Grotesk</span>
                <span>#101828 / #38FADB</span>
              </div>
            </div>

            {/* Right Column: Mark + Swatches */}
            <div className="col-span-4 flex flex-col gap-3">
              <div className="flex-1 bg-[#182232] border border-white/12 rounded-lg p-3 flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-14 h-14 sm:w-16 sm:h-16" aria-hidden="true">
                  <rect x="8" y="8" width="28" height="28" rx="4" fill="#38fadb" />
                  <rect x="44" y="8" width="28" height="28" rx="4" fill="#426bff" />
                  <rect x="8" y="44" width="28" height="28" rx="4" fill="#202b3a" stroke="#f7f9fc" strokeWidth="1.5" />
                  <rect x="44" y="44" width="28" height="28" rx="14" fill="#fc0ef5" />
                </svg>
              </div>
              <div className="grid grid-cols-2 gap-1.5 h-12 sm:h-14">
                <div className="rounded bg-[#38fadb] flex items-end p-1 font-mono text-[8px] font-medium text-[#0b1220]">
                  38FADB
                </div>
                <div className="rounded bg-[#426bff] flex items-end p-1 font-mono text-[8px] font-medium text-white">
                  426BFF
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'futuristic-software-design':
      return (
        <div
          className="relative w-full h-full overflow-hidden bg-[#101820] text-[#f4f7f5] select-none"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <div className="relative z-10 h-full w-full p-5 sm:p-6 grid grid-cols-12 gap-3.5">
            {/* Dark architectural sheet */}
            <div className="col-span-7 flex flex-col justify-between bg-[#16202a] border border-white/12 rounded-lg p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] sm:text-[10px] text-[#b6f23a]">
                  TECH IDENTITY
                </span>
                <svg viewBox="0 0 28 28" className="w-5 h-5" aria-hidden="true">
                  <path d="M4 20V8l10-4 10 4v12l-10 4-10-4Z" fill="none" stroke="#b6f23a" strokeWidth="1.8" />
                  <circle cx="14" cy="14" r="3" fill="#b6f23a" />
                </svg>
              </div>
              <div className="my-2">
                <div className="text-xl sm:text-2xl md:text-[26px] font-bold tracking-tight leading-[1.08]">
                  Futuristic
                  <br />
                  Software
                  <br />
                  <span className="text-[#b6f23a]">Technology</span>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-[9px] text-[#aab4b7] border-t border-white/10 pt-2">
                <span>GRID 12×8</span>
                <span>#101820</span>
                <span>#B6F23A</span>
              </div>
            </div>

            {/* Right stationery stack */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 bg-[#b6f23a] text-[#101820] rounded-lg p-3.5 flex flex-col justify-between">
                <span className="font-mono text-[9px] font-medium">NRN · SYSTEM</span>
                <div className="text-lg sm:text-xl font-bold tracking-tight leading-none">
                  01 / Aa
                </div>
                <span className="text-[10px] font-medium font-sans leading-tight">
                  Space Grotesk + Mono
                </span>
              </div>
              <div className="h-16 sm:h-20 bg-[#222e38] border border-white/12 rounded-lg p-3 flex items-center justify-between">
                <div className="space-y-1.5 w-full">
                  <div className="h-1 w-2/3 bg-[#b6f23a] rounded-full" />
                  <div className="h-1 w-full bg-white/25 rounded-full" />
                  <div className="h-1 w-1/2 bg-white/15 rounded-full" />
                </div>
                <div className="ml-3 w-8 h-8 rounded border border-[#b6f23a]/70 shrink-0 flex items-center justify-center font-mono text-[10px] text-[#b6f23a]">
                  ↗
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'vyfit-design':
      return (
        <div
          className="relative w-full h-full overflow-hidden bg-[#F8F6ED] text-[#1F1F1F] select-none"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <div className="h-full w-full p-5 sm:p-6 grid grid-cols-12 gap-3.5">
            {/* Forest green hero tile */}
            <div className="col-span-7 bg-[#0B3D2E] text-[#F8F6ED] rounded-lg p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] sm:text-[10px] text-[#F59E0B]">
                  CLUB IDENTITY
                </span>
                <span className="w-6 h-0.5 bg-[#F59E0B]" aria-hidden="true" />
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                  VYFIT
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#F8F6ED]/75 mt-2 font-sans">
                  Fitness Club Branding &amp; Visual System
                </p>
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-[#F8F6ED]/70 border-t border-white/15 pt-2">
                <span>Montserrat</span>
                <span>#0B3D2E</span>
              </div>
            </div>

            {/* Cream card + amber swatch */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 bg-white border border-[#1F1F1F]/12 rounded-lg p-3.5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#6B6B63]">MEMBER PASS</span>
                  <div className="w-5 h-5 rounded-full bg-[#0B3D2E]" aria-hidden="true" />
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs font-bold tracking-wide text-[#0B3D2E]">
                      STRONGER
                    </div>
                    <div className="text-[10px] font-sans text-[#77776f]">Every session</div>
                  </div>
                  <svg viewBox="0 0 32 24" className="w-8 h-6" aria-hidden="true">
                    <path d="M2 20L10 6l7 10 5-7 8 11" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 h-12 sm:h-14">
                <div className="rounded bg-[#0B3D2E]" />
                <div className="rounded bg-[#F59E0B]" />
                <div className="rounded bg-[#1F1F1F]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'coffee-brand-design':
      return (
        <div
          className="relative w-full h-full overflow-hidden bg-[#f2f1ec] text-[#101714] select-none"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          <div className="h-full w-full p-5 sm:p-6 grid grid-cols-12 gap-3.5 items-stretch">
            {/* Packaging pouch silhouette */}
            <div className="col-span-5 bg-[#0b3935] text-[#fafaf7] rounded-lg p-4 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-white/15 pb-2">
                <span className="font-mono text-[8px] sm:text-[9px] tracking-widest text-[#8cd8d1]">
                  250G ROAST
                </span>
                <span className="w-2 h-2 rounded-full bg-[#159b91]" aria-hidden="true" />
              </div>
              <div className="text-center py-2">
                <div className="text-lg sm:text-xl font-extrabold tracking-wide leading-tight">
                  NEXORA
                </div>
                <div className="text-[9px] tracking-[0.22em] text-[#8cd8d1] mt-1">
                  COFFEE
                </div>
                <div className="mx-auto mt-3 w-12 h-0.5 bg-[#159b91]" />
              </div>
              <div className="text-center font-mono text-[8px] text-[#fafaf7]/65">
                WHOLE BEAN · SPECIALTY
              </div>
            </div>

            {/* Label system card */}
            <div className="col-span-7 flex flex-col gap-3">
              <div className="flex-1 bg-[#fafaf7] border border-[#0b3935]/15 rounded-lg p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#087d76]">PACKAGING SYSTEM</span>
                  <span className="font-mono text-[9px] text-[#64748B]">04</span>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#0b3935] leading-snug">
                    Coffee Brand Identity
                  </div>
                  <p className="text-[11px] text-[#4b5c58] mt-1">
                    Dream Bigger, Brew Better.
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-[9px] text-[#4b5c58] border-t border-[#0b3935]/10 pt-2">
                  <span>Manrope / DM Sans</span>
                  <span>#0B3935</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-10 sm:h-11">
                <div className="rounded bg-[#0b3935]" />
                <div className="rounded bg-[#087d76]" />
                <div className="rounded bg-[#159b91]" />
                <div className="rounded bg-[#101714]" />
              </div>
            </div>
          </div>
        </div>
      );

    /* -------------------- WEB DEVELOPMENT BROWSER MOCKUPS -------------------- */
    case 'pixelhub-web':
      return (
        <BrowserFrame url="pixelhub-bynaeemur.vercel.app" theme="dark">
          <div
            className="h-full w-full bg-[#101828] text-[#f7f9fc] flex flex-col p-4 sm:p-5 select-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {/* Actual verified nav */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="text-xs font-bold tracking-wide">
                PIXEL<span className="text-[#38fadb]">HUB</span>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-[9px] text-[#aab5c5] font-sans">
                <span>Home</span>
                <span>About</span>
                <span>Gaming</span>
                <span>Workspace</span>
                <span>Cafe</span>
              </div>
            </div>
            {/* Actual verified hero */}
            <div className="flex-1 flex flex-col justify-center py-3">
              <div className="text-[9px] font-mono text-[#38fadb] mb-1.5">
                Six worlds. One destination.
              </div>
              <div className="text-xl sm:text-2xl font-bold leading-[1.08] tracking-tight max-w-[14ch]">
                Where digital life begins.
              </div>
              <p className="text-[10px] text-[#aab5c5] font-sans mt-2 max-w-[34ch] leading-relaxed">
                Gaming, workspace, digital services, coffee and community together in one destination.
              </p>
              <div className="flex items-center gap-2 mt-3.5">
                <span className="px-2.5 py-1 rounded bg-[#38fadb] text-[#0b1220] text-[9px] font-semibold font-sans">
                  Choose experience
                </span>
                <span className="px-2.5 py-1 rounded border border-white/20 text-[#f7f9fc] text-[9px] font-sans">
                  Explore
                </span>
              </div>
            </div>
            {/* Bottom zones strip */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
              <div className="bg-[#182232] rounded p-1.5 text-[8px] font-mono text-[#38fadb]">
                01 Gaming
              </div>
              <div className="bg-[#182232] rounded p-1.5 text-[8px] font-mono text-[#aab5c5]">
                02 Workspace
              </div>
              <div className="bg-[#182232] rounded p-1.5 text-[8px] font-mono text-[#aab5c5]">
                03 Digital &amp; Cafe
              </div>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'nrnloop-web':
      return (
        <BrowserFrame url="nrnloop.vercel.app" theme="dark">
          <div
            className="h-full w-full bg-[#101820] text-[#f4f7f5] flex flex-col p-4 sm:p-5 select-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
              <div className="text-xs font-bold tracking-wide">NRNLOOP</div>
              <div className="text-[9px] font-mono text-[#b6f23a]">Start a project ↗</div>
            </div>
            <div className="flex-1 grid grid-cols-12 gap-3 items-center py-2">
              <div className="col-span-7">
                <div className="text-xl sm:text-2xl font-bold tracking-tight leading-[1.05]">
                  We engineer
                  <br />
                  <span className="text-[#b6f23a]">what&apos;s next.</span>
                </div>
                <p className="text-[10px] text-[#aab4b7] font-sans mt-2 leading-relaxed">
                  Software development and technology solutions agency building digital products.
                </p>
              </div>
              <div className="col-span-5 flex flex-col gap-1.5">
                <div className="bg-[#18232c] border border-white/10 rounded px-2.5 py-1.5">
                  <div className="font-mono text-[8px] text-[#b6f23a]">01 / SERVICE</div>
                  <div className="text-[10px] font-semibold">Web Development</div>
                </div>
                <div className="bg-[#18232c] border border-white/10 rounded px-2.5 py-1.5">
                  <div className="font-mono text-[8px] text-[#aab4b7]">02 / SERVICE</div>
                  <div className="text-[10px] font-semibold">App Development</div>
                </div>
                <div className="bg-[#18232c] border border-white/10 rounded px-2.5 py-1.5">
                  <div className="font-mono text-[8px] text-[#aab4b7]">03 / SERVICE</div>
                  <div className="text-[10px] font-semibold">Software Development</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[8px] text-[#aab4b7]">
              <span>One agency. Multiple technologies.</span>
              <span>Built for the real world.</span>
            </div>
          </div>
        </BrowserFrame>
      );

    case 'vyfit-web':
      return (
        <BrowserFrame url="vyfit-naeemur.vercel.app" theme="light">
          <div
            className="h-full w-full bg-[#F8F6ED] text-[#1F1F1F] flex flex-col p-4 sm:p-5 select-none"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {/* Verified nav */}
            <div className="flex items-center justify-between border-b border-[#1F1F1F]/15 pb-2.5">
              <div className="text-xs font-extrabold tracking-tight text-[#0B3D2E]">
                VYFIT
              </div>
              <div className="hidden sm:flex items-center gap-2.5 text-[9px] text-[#4b4b46] font-sans">
                <span>Home</span>
                <span>About</span>
                <span>Classes</span>
                <span>Trainers</span>
                <span>Contact</span>
              </div>
              <span className="px-2 py-0.5 bg-[#0B3D2E] text-[#F8F6ED] rounded text-[8px] font-semibold">
                Join now ↗
              </span>
            </div>
            {/* Split layout */}
            <div className="flex-1 grid grid-cols-12 gap-3 items-center py-2">
              <div className="col-span-7">
                <div className="text-xl sm:text-[22px] font-extrabold leading-[1.04] tracking-tight text-[#0B3D2E]">
                  BUILD YOUR
                  <br />
                  STRONGER
                  <br />
                  SELF.
                </div>
                <p className="text-[9.5px] text-[#5c5c55] font-sans mt-2 leading-relaxed max-w-[30ch]">
                  Explore training programmes, membership options and an intentional approach to wellbeing.
                </p>
              </div>
              <div className="col-span-5 h-full max-h-[120px] bg-[#0B3D2E] rounded-lg p-3 flex flex-col justify-between text-[#F8F6ED]">
                <span className="w-5 h-1 bg-[#F59E0B] rounded-full" aria-hidden="true" />
                <div>
                  <div className="text-[10px] font-bold leading-snug">
                    TRAIN.
                    <br />
                    TRANSFORM.
                    <br />
                    THRIVE.
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-[#1F1F1F]/12 text-[8.5px] font-sans text-[#6b6b63]">
              Fitness is not a finish line. It is a way forward.
            </div>
          </div>
        </BrowserFrame>
      );

    case 'nexora-coffee-web':
      return (
        <BrowserFrame url="nexora-caffee.vercel.app" theme="light">
          <div
            className="h-full w-full bg-[#fafaf7] text-[#101714] flex flex-col select-none"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            {/* Verified announcement strip */}
            <div className="bg-[#0b3935] text-[#fafaf7] text-[7.5px] sm:text-[8px] font-mono text-center py-1 px-2 tracking-wider truncate">
              FRESHLY ROASTED, ALWAYS MADE WITH PURPOSE · FREE SHIPPING OVER $45
            </div>
            <div className="flex-1 flex flex-col p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#0b3935]/12 pb-2">
                <div className="text-[11px] font-extrabold tracking-wide text-[#0b3935]">
                  NEXORA COFFEE
                </div>
                <div className="hidden sm:flex items-center gap-2.5 text-[9px] text-[#4b5c58]">
                  <span>Our Coffee</span>
                  <span>Menu</span>
                  <span>Shop</span>
                  <span>About</span>
                </div>
                <span className="text-[8.5px] font-semibold text-[#087d76]">
                  Order Now →
                </span>
              </div>
              <div className="flex-1 grid grid-cols-12 gap-3 items-center py-2">
                <div className="col-span-7">
                  <div className="text-[8.5px] font-mono text-[#087d76] mb-1">
                    Crafted For Every Moment
                  </div>
                  <div className="text-xl sm:text-[22px] font-extrabold leading-[1.08] tracking-tight text-[#0b3935]">
                    Dream Bigger,
                    <br />
                    Brew Better.
                  </div>
                  <p className="text-[9.5px] text-[#4b5c58] mt-1.5 leading-relaxed">
                    Our Signature Roasts · More Than Coffee. It&apos;s a Mindset.
                  </p>
                </div>
                <div className="col-span-5 h-full max-h-[104px] bg-[#0b3935] rounded-lg p-3 flex flex-col justify-between text-[#fafaf7]">
                  <span className="font-mono text-[8px] text-[#8cd8d1]">SIGNATURE</span>
                  <div className="w-full h-1.5 bg-[#159b91] rounded-full opacity-90" />
                  <div className="text-[9.5px] font-semibold leading-tight">
                    Find Your Perfect Roast.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BrowserFrame>
      );
  }
}
