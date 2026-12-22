/* Homepage markup from Himanshou's Gemini design (21 Dec 2026), with copy fixes.
   Kept as one HTML string; the behaviour is in public/naksh-home.js. */
export const HOME_HTML = `
  <!-- Top Utility Bar -->
  <div class="bg-charcoal border-b border-white/10 text-xs text-ivorySoft">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-3 flex-wrap">
        <span class="inline-flex items-center gap-1.5 text-goldLight font-medium">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
          Mehtta Nova FZCO · IFZA Dubai Licence #92937
        </span>
        <span class="hidden md:inline text-white/25">|</span>
        <button type="button" data-open-legal="advisory" class="hidden md:inline text-ivorySoft hover:text-goldLight underline decoration-gold/40 underline-offset-2 transition">Guidance for reflection, never a prediction · Not medical, legal or financial advice</button>
      </div>
      <div class="flex items-center gap-2 sm:gap-3">
        <label class="inline-flex items-center gap-1.5" for="currencySelect">
          <i data-lucide="coins" class="w-3.5 h-3.5 text-gold"></i>
          <select id="currencySelect" aria-label="Select currency" class="bg-obsidian border border-white/15 rounded px-2 py-1 text-xs text-ivory focus:outline-none focus:border-gold cursor-pointer">
            <option value="USD">USD ($)</option>
            <option value="AED">AED (د.إ)</option>
            <option value="INR">INR (₹)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="SGD">SGD (S$)</option>
            <option value="AUD">AUD (A$)</option>
          </select>
        </label>
        <label class="inline-flex items-center gap-1.5" for="languageSelect">
          <i data-lucide="globe" class="w-3.5 h-3.5 text-gold"></i>
          <select id="languageSelect" aria-label="Select language" class="bg-obsidian border border-white/15 rounded px-2 py-1 text-xs text-ivory focus:outline-none focus:border-gold cursor-pointer">
            <option value="en">English (Native)</option>
            <option value="hi">हिन्दी (Native)</option>
            <option value="ar">العربية (Translated)</option>
            <option value="es">Español (Translated)</option>
            <option value="fr">Français (Translated)</option>
            <option value="de">Deutsch (Translated)</option>
          </select>
        </label>
      </div>
    </div>
  </div>

  <!-- Main Sticky Header (Warm Sandalwood Cream + Official Retained NAKSH369® Logo) -->
  <header class="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-sand shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="h-18 py-2.5 flex items-center justify-between gap-4">
        <!-- Official Retained NAKSH369® Logo -->
        <button id="brandHomeBtn" type="button" class="flex items-center gap-3 text-left group focus:outline-none">
          <div style="width: 42px; height: 42px; border-radius: 50%; border: 1.5px solid #C9A84C; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle, #FBF0D9 0%, #FDF8EF 100%);" class="shrink-0 shadow-sm group-hover:scale-105 transition">
            <svg width="24" height="24" viewBox="0 0 60 60" fill="none" aria-hidden="true">
              <circle cx="30" cy="30" r="22" stroke="#C9A84C" stroke-width="1.5" fill="none"></circle>
              <circle cx="30" cy="30" r="13" stroke="#1A6E78" stroke-width="1.1" fill="none"></circle>
              <circle cx="30" cy="18" r="2.7" fill="#E07B2A"></circle>
              <circle cx="30" cy="30" r="1.7" fill="#C9A84C"></circle>
            </svg>
          </div>
          <div>
            <div class="font-brand text-[21px] tracking-[1.2px] font-semibold text-obsidian leading-none">
              NAKSH<span class="text-gold">369</span><sup class="text-[10px] text-sacredGold ml-0.5">®</sup>
            </div>
            <div class="text-[9px] uppercase tracking-[2.4px] text-goldDark mt-1 font-medium">
              Know Your Moment.®
            </div>
          </div>
        </button>

        <!-- Unified View Switcher (Desktop) -->
        <nav aria-label="Primary navigation" class="hidden md:flex items-center bg-ivorySoft p-1 rounded-full border border-sand">
          <button type="button" data-view="advisory" class="nav-view-btn tab-pill-active px-4 py-1.5 rounded-full text-xs tracking-wide transition">
            Executive Advisory
          </button>
          <button type="button" data-view="automation" class="nav-view-btn tab-pill-inactive px-4 py-1.5 rounded-full text-xs tracking-wide transition inline-flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            AI Automation Lab
          </button>
          <button type="button" data-view="readings" class="nav-view-btn tab-pill-inactive px-4 py-1.5 rounded-full text-xs tracking-wide transition">
            Personal Readings
          </button>
        </nav>

        <!-- Actions -->
        <div class="flex items-center gap-2">
          <button type="button" data-open-booking="Executive Advisory — 20-Min Fit Call" class="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold text-xs sm:text-sm px-4 py-2 rounded-full transition shadow-md shadow-gold/20">
            <i data-lucide="calendar-check" class="w-4 h-4"></i>
            <span id="navCtaLabel">Book Free Fit Call</span>
          </button>
          <button id="mobileMenuBtn" type="button" aria-label="Toggle menu" class="md:hidden p-2 rounded-lg border border-sand text-obsidian hover:border-gold">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Nav Drawer -->
      <div id="mobileMenu" class="hidden md:hidden pb-4 pt-2 border-t border-sand space-y-2">
        <div class="grid grid-cols-3 gap-1.5 bg-ivorySoft p-1 rounded-xl border border-sand">
          <button type="button" data-view="advisory" class="nav-view-btn tab-pill-active px-2 py-2 rounded-lg text-xs text-center transition">Advisory</button>
          <button type="button" data-view="automation" class="nav-view-btn tab-pill-inactive px-2 py-2 rounded-lg text-xs text-center transition">AI Lab</button>
          <button type="button" data-view="readings" class="nav-view-btn tab-pill-inactive px-2 py-2 rounded-lg text-xs text-center transition">Readings</button>
        </div>
        <button type="button" data-open-booking="Executive Advisory — 20-Min Fit Call" class="w-full bg-gold hover:bg-goldDark text-ivory font-semibold text-sm py-2.5 rounded-xl transition">
          Book Free 20-Minute Fit Call
        </button>
      </div>
    </div>
  </header>

  <!-- ====================================================================== -->
  <!-- VIEW 1: EXECUTIVE ADVISORY (UNIFIED HOMEPAGE)                          -->
  <!-- ====================================================================== -->
  <main id="view-advisory" class="view-panel active">
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-obsidian border-b border-gold/15">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-gold/30 text-xs text-goldLight">
              <span class="w-2 h-2 rounded-full bg-gold"></span>
              <span id="heroEyebrow">Life &amp; Growth Strategist · Know your moment. Make better decisions. Build a better future. · Dubai · Singapore · Australia · London · US</span>
            </div>

            <h1 id="heroHeadline" class="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory leading-[1.08] tracking-tight">
              Make your biggest decisions <span class="gold-gradient-text italic">at the right time</span> — with a strategy and a guide beside you.
            </h1>

            <p id="heroSubhead" class="text-base sm:text-lg text-ivorySoft leading-relaxed max-w-2xl">
              Led by Himanshou Mehtta, a Life &amp; Growth Strategist in Dubai, NAKSH369® pairs KP Vedic astrology and numerology in plain business language with a practical growth strategy, so executives and founders know <strong class="text-ivory font-medium">when to act</strong>, with Himanshou alongside to <strong class="text-ivory font-medium">hand-hold the follow-through</strong>. He strategises and hand-holds. You lead the change.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" data-open-booking="Executive Advisory — 20-Min Fit Call" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3.5 rounded-full text-sm transition shadow-lg shadow-gold/15">
                <span id="heroPrimaryCta">Book Free 20-Min Fit Call</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button type="button" data-view="automation" class="inline-flex items-center gap-2 bg-charcoal hover:bg-white/10 text-ivory border border-gold/40 font-medium px-6 py-3.5 rounded-full text-sm transition">
                <i data-lucide="cpu" class="w-4 h-4 text-gold"></i>
                Explore AI Automation Use Cases
              </button>
              <button type="button" data-view="readings" class="inline-flex items-center gap-1.5 text-sm text-goldLight hover:text-ivory px-3 py-2 transition">
                Personal Readings <i data-lucide="chevron-right" class="w-4 h-4"></i>
              </button>
            </div>

            <div id="languageNotice" class="hidden text-xs text-goldLight/90 bg-charcoal/80 border border-gold/25 rounded-xl px-4 py-2.5 max-w-xl"></div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative rounded-2xl overflow-hidden border border-gold/30 shadow-2xl shadow-obsidian/35 bg-charcoal">
              <img src="/images/naksh-astrolabe.jpg" alt="Brushed champagne gold celestial astrolabe on obsidian stone" class="w-full h-auto object-cover aspect-[16/10]" />
              <div class="p-5 bg-gradient-to-t from-obsidian via-obsidian/95 to-charcoal/90 border-t border-gold/20">
                <div class="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-goldLight mb-3">
                  <span>Reflect · Decide · Act</span>
                  <span>KP Vedic + AI</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="bg-charcoal/90 border border-white/10 rounded-xl p-2.5">
                    <div class="font-editorial text-lg text-goldLight font-semibold">Purpose</div>
                    <div class="text-[11px] text-ivorySoft/80">Clarify stakes</div>
                  </div>
                  <div class="bg-charcoal/90 border border-white/10 rounded-xl p-2.5">
                    <div class="font-editorial text-lg text-goldLight font-semibold">Timing</div>
                    <div class="text-[11px] text-ivorySoft/80">KP &amp; Name fit</div>
                  </div>
                  <div class="bg-charcoal/90 border border-white/10 rounded-xl p-2.5">
                    <div class="font-editorial text-lg text-goldLight font-semibold">Action</div>
                    <div class="text-[11px] text-ivorySoft/80">AI follow-through</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Free tools -->
    <section class="bg-charcoal border-b border-gold/15 py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-4">Start free</div>
        <div class="grid md:grid-cols-2 gap-5">
          <a href="/discovery" class="block rounded-2xl p-6 border border-gold/40 bg-obsidian hover:border-gold transition">
            <div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">Free · 5 minutes</div>
            <h3 class="font-editorial text-2xl font-semibold text-ivory mt-1">MOMENT Discovery</h3>
            <p class="text-sm text-ivorySoft mt-2 leading-relaxed">Score your <strong class="font-bold text-goldLight">M</strong>indset, <strong class="font-bold text-goldLight">O</strong>bjectives, <strong class="font-bold text-goldLight">M</strong>arket, <strong class="font-bold text-goldLight">E</strong>xecution, <strong class="font-bold text-goldLight">N</strong>avigation and <strong class="font-bold text-goldLight">T</strong>echnology, and get three actions for this week. No birth details needed.</p>
            <span class="inline-block mt-4 text-xs font-semibold text-gold">Take the Discovery →</span>
          </a>
          <a href="/free-chart" class="block rounded-2xl p-6 border border-white/10 bg-obsidian hover:border-gold transition">
            <div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">Free · instant</div>
            <h3 class="font-editorial text-2xl font-semibold text-ivory mt-1">Free Vedic birth chart</h3>
            <p class="text-sm text-ivorySoft mt-2 leading-relaxed">Your Lagna, Moon sign, nakshatra, current dasha and numerology numbers, calculated in seconds from your date, time and place of birth.</p>
            <span class="inline-block mt-4 text-xs font-semibold text-gold">Make my free chart →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Stat Proof Bar -->
    <section class="bg-charcoal border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="border-l-2 border-gold/60 pl-4">
            <div class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">5 Markets</div>
            <div class="text-xs text-ivorySoft/80 mt-0.5">Dubai, Singapore, Australia, London &amp; US</div>
          </div>
          <div class="border-l-2 border-gold/60 pl-4">
            <div class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">6 Languages</div>
            <div class="text-xs text-ivorySoft/80 mt-0.5">English, Hindi + AR, ES, FR, DE support</div>
          </div>
          <div class="border-l-2 border-gold/60 pl-4">
            <div class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">20 Min</div>
            <div class="text-xs text-ivorySoft/80 mt-0.5">Free fit call before you commit</div>
          </div>
          <div class="border-l-2 border-gold/60 pl-4">
            <div class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">1 Page</div>
            <div class="text-xs text-ivorySoft/80 mt-0.5">Same-day written decision note</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Who It's For + Dubai Purpose-Driven Formula (Warm Ivory Editorial Band) -->
    <section class="bg-ivory text-ink py-16 lg:py-20 border-b border-sand">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-12">
          <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold mb-2">Who We Advise</div>
          <h2 class="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight">
            Clear timing perspective for high-stakes decisions, in plain language.
          </h2>
          <p class="text-muted mt-3 text-base leading-relaxed">
            Every engagement translates your birth chart (KP Vedic system + numerology) into structured reflection on timing, risk windows, and next steps—backed by written notes and optional AI reminders.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          <div class="card-ivory rounded-2xl p-6">
            <div class="w-10 h-10 rounded-xl bg-ivorySoft border border-sand flex items-center justify-center text-goldDark mb-4">
              <i data-lucide="briefcase" class="w-5 h-5"></i>
            </div>
            <h3 class="font-editorial text-2xl font-semibold text-ink mb-2">Executives at a Crossroads</h3>
            <p class="text-sm text-muted leading-relaxed">Role transitions, board moves, regional relocations (Dubai, Singapore, London, US), and negotiation windows.</p>
          </div>
          <div class="card-ivory rounded-2xl p-6">
            <div class="w-10 h-10 rounded-xl bg-ivorySoft border border-sand flex items-center justify-center text-goldDark mb-4">
              <i data-lucide="building-2" class="w-5 h-5"></i>
            </div>
            <h3 class="font-editorial text-2xl font-semibold text-ink mb-2">Established Founders &amp; Business Owners</h3>
            <p class="text-sm text-muted leading-relaxed">Running a business already: launch dates, contract signing windows, venture name checks, leadership hires, and scaling with AI.</p>
          </div>
          <div class="card-ivory rounded-2xl p-6">
            <div class="w-10 h-10 rounded-xl bg-ivorySoft border border-sand flex items-center justify-center text-goldDark mb-4">
              <i data-lucide="rocket" class="w-5 h-5"></i>
            </div>
            <h3 class="font-editorial text-2xl font-semibold text-ink mb-2">First-Time Founders &amp; Small Businesses</h3>
            <p class="text-sm text-muted leading-relaxed">Starting your first business: timing before you commit capital, a name check, a 3-year roadmap, and automating repetitive sales and admin.</p>
          </div>
          <div class="card-ivory rounded-2xl p-6">
            <div class="w-10 h-10 rounded-xl bg-ivorySoft border border-sand flex items-center justify-center text-goldDark mb-4">
              <i data-lucide="users" class="w-5 h-5"></i>
            </div>
            <h3 class="font-editorial text-2xl font-semibold text-ink mb-2">Couples &amp; Families</h3>
            <p class="text-sm text-muted leading-relaxed">Marriage, compatibility, parenting teenagers and big family moves, read from the family’s birth charts.</p>
          </div>
        </div>

        <!-- Dubai Trades Purpose-Driven Formula -->
        <div class="rounded-3xl bg-obsidian text-ivory p-7 sm:p-10 border border-gold/25">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-2">The Purpose-Driven Formula · Dubai &amp; Global Trades</div>
              <h3 class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">
                Purpose → Name &amp; Timing → AI-Assisted Action
              </h3>
            </div>
            <button type="button" data-view="automation" class="inline-flex items-center gap-2 text-xs font-semibold bg-gold text-ivory px-4 py-2.5 rounded-full hover:bg-goldLight transition self-start lg:self-auto">
              See AI Workflows for These 5 Trades
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-gold mb-2"><i data-lucide="gem" class="w-5 h-5"></i></div>
              <div class="font-semibold text-sm text-ivory">Diamond &amp; Jewellery Merchants</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Collection launch timing, store naming alignment, plus AI WhatsApp catalogue &amp; cert lookup automation.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-gold mb-2"><i data-lucide="landmark" class="w-5 h-5"></i></div>
              <div class="font-semibold text-sm text-ivory">Real Estate Developers</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Project launch &amp; signing windows, paired with 24/7 multilingual AI lead qualification &amp; viewing bots.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-gold mb-2"><i data-lucide="sparkles" class="w-5 h-5"></i></div>
              <div class="font-semibold text-sm text-ivory">Salons &amp; Beauty Studios</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Brand expansion timing, paired with automated WhatsApp bookings, no-show guards &amp; win-back flows.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-gold mb-2"><i data-lucide="activity" class="w-5 h-5"></i></div>
              <div class="font-semibold text-sm text-ivory">Fitness Trainers &amp; Studios</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Programme launch cycles, paired with automated member onboarding, renewal nudges &amp; class waitlists.</p> </div> <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"> <div class="text-gold mb-2"><i data-lucide="utensils" class="w-5 h-5"></i></div> <div class="font-semibold text-sm text-ivory">Restaurant &amp; Café Owners</div> <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Opening, relaunch and second-branch timing and name checks, paired with WhatsApp reservations, reminders &amp; review requests.</p> </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Growth Blueprint for founders (Dec 23) -->
    <section id="growth-blueprint" class="bg-obsidian py-16 lg:py-20 border-b border-gold/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-10">
          <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-2">The Growth Blueprint · For founders</div>
          <h2 class="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Your business is growing, but every big deal still depends on you.</h2>
          <p class="text-ivorySoft mt-4 text-base leading-relaxed">The Growth Blueprint is Himanshou’s programme for founders, focused on complex deals, sales leadership, AI and execution. It runs for 90 days (AED 7,500, with 12 weekly sessions) on the MOMENT method, his five-step way to turn a decision into action. He strategises and hand-holds. You lead the change.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-goldLight font-editorial text-3xl font-semibold mb-2">1</div>
              <p class="text-sm text-ivorySoft leading-relaxed"><strong class="text-ivory">Define</strong> the real decision and what is at stake.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-goldLight font-editorial text-3xl font-semibold mb-2">2</div>
              <p class="text-sm text-ivorySoft leading-relaxed"><strong class="text-ivory">Separate</strong> the evidence, the assumptions and the emotions.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-goldLight font-editorial text-3xl font-semibold mb-2">3</div>
              <p class="text-sm text-ivorySoft leading-relaxed"><strong class="text-ivory">Compare</strong> your options and their trade-offs.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-goldLight font-editorial text-3xl font-semibold mb-2">4</div>
              <p class="text-sm text-ivorySoft leading-relaxed"><strong class="text-ivory">Choose</strong> one practical next action, with a deadline.</p>
            </div>
            <div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5">
              <div class="text-goldLight font-editorial text-3xl font-semibold mb-2">5</div>
              <p class="text-sm text-ivorySoft leading-relaxed"><strong class="text-ivory">Revisit</strong> the decision after 30 and 90 days, and learn from the result.</p>
            </div>
        </div>
        <p class="text-ivorySoft text-base leading-relaxed max-w-3xl mb-6">You don’t just get a reading. You leave with a decision, a plan and someone holding you to it. Vedic timing is there as an optional lens for reflection, never a prediction.</p>
        <button type="button" data-open-booking="Growth Blueprint — 20-Min Fit Call" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3.5 rounded-full text-sm transition">Start with a free 20-minute fit call <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
      </div>
    </section>

    <!-- Private Advisory Tiers (Live Currency Conversion) -->
    <section id="advisory-offers" class="bg-obsidian py-16 lg:py-20 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-2">Private Advisory Options</div>
            <h2 class="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-ivory">
              Structured engagements with written clarity.
            </h2>
            <p class="text-sm text-ivorySoft mt-3 max-w-2xl leading-relaxed">Start with a <strong class="text-ivory">free 20-minute fit call</strong> (<span class="line-through opacity-70">AED 750</span> free). Then, if it fits, the <strong class="text-ivory">Growth Blueprint, AED 7,500</strong>: 90 days, with 12 weekly sessions.</p>
          </div>
          <div class="text-xs text-ivorySoft/80 bg-charcoal border border-white/10 rounded-xl px-4 py-2.5">
            Showing fees in <strong id="activeCurrencyLabel" class="text-goldLight">USD ($)</strong> · Regional rates set for AED, USD, GBP, SGD, AUD.
          </div>
        </div>

        <div id="advisoryOffersGrid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Populated dynamically by JS so currency switcher updates instantly -->
        </div>

        <!-- 4-Step Process -->
        <div class="mt-14 pt-12 border-t border-white/10">
          <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-6">How an Engagement Works</div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-charcoal/70 border border-white/10 rounded-2xl p-5">
              <div class="font-editorial text-3xl text-gold font-semibold">01</div>
              <div class="font-semibold text-ivory mt-2">Free 20-Min Fit Call</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Confirm scope, decision context, and whether timing advisory or AI automation is the right fit.</p>
            </div>
            <div class="bg-charcoal/70 border border-white/10 rounded-2xl p-5">
              <div class="font-editorial text-3xl text-gold font-semibold">02</div>
              <div class="font-semibold text-ivory mt-2">Structured Intake</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Birth details (date, time, place) and key decision questions collected securely before we meet.</p>
            </div>
            <div class="bg-charcoal/70 border border-white/10 rounded-2xl p-5">
              <div class="font-editorial text-3xl text-gold font-semibold">03</div>
              <div class="font-semibold text-ivory mt-2">Advisory Session(s)</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Online video session in English, Hindi, or translated AR/ES/FR/DE—plain business terms, zero jargon.</p>
            </div>
            <div class="bg-charcoal/70 border border-white/10 rounded-2xl p-5">
              <div class="font-editorial text-3xl text-gold font-semibold">04</div>
              <div class="font-semibold text-ivory mt-2">Written Decision Note</div>
              <p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Same-day 1-page written decision note plus optional AI-assisted reminders so you execute cleanly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Founder Bio + Client Proof (Warm Ivory Band) -->
    <section class="bg-ivory text-ink py-16 lg:py-20 border-b border-sand">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-7 space-y-5">
            <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold">About Himanshou</div>
            <h2 class="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight">
              Himanshou Mehtta: Life &amp; Growth Strategist. Know your moment. Make better decisions. Build a better future.
            </h2>
            <p class="text-sm sm:text-base text-ink leading-relaxed">
              For years Himanshou sat in boardrooms helping banks and enterprises make big technology decisions. He learned that the best plan fails at the wrong time, and the right time needs a calm mind. Today he is a Life &amp; Growth Strategist: he uses Vedic astrology to read the moment, ancient stories to explain it, and his sales and AI experience to turn it into growth.
            </p>
            <p class="text-sm sm:text-base text-muted leading-relaxed">
              Based in Dubai after working across London, Singapore (8 years), the US, and India, Himanshou spent a decade building services businesses for global technology companies and leading major transformation deals for large banks—earning President’s Club twice and leading a 30-person organisation as Director.
            </p>
            <p class="text-sm sm:text-base text-muted leading-relaxed">
              As an entrepreneur, he founded <strong class="text-ink">Annvika Process Outsourcing Private Limited</strong>, scaling it from 0 to 500 people in 18 months, with ₹1 crore in revenue. Today he combines second-year <strong class="text-ink">Jyotirvid</strong> studies at Jyotisha Bharati (Bharatiya Vidya Bhavan, Mumbai) with executive AI leadership (<strong class="text-ink">AI for Future Leaders, Indian School of Business</strong>; guest talks on AI at WeSchool, NMIMS, and Somaiya). He is an AI automation expert and a student of <strong class="text-ink">Future Agents</strong>.
            </p>
            <div class="grid sm:grid-cols-2 gap-3 pt-2">
              <div class="card-ivory rounded-xl p-4">
                <div class="text-xs uppercase tracking-wider text-goldDark font-semibold">Corporate &amp; Scale</div>
                <div class="text-sm text-ink mt-1 font-medium">10 yrs global tech services · 2× President’s Club · 0→500 team in 18 months</div>
              </div>
              <div class="card-ivory rounded-xl p-4">
                <div class="text-xs uppercase tracking-wider text-goldDark font-semibold">Jyotish &amp; AI Credentials</div>
                <div class="text-sm text-ink mt-1 font-medium">Student of Vedic Astrology: second-year Jyotirvid (Bharatiya Vidya Bhavan) · ISB AI for Future Leaders · Future Agents student, AI automation</div>
              </div>
            </div>
            <div class="pt-2">
              <div class="text-xs uppercase tracking-wider text-goldDark font-semibold mb-2">Four pillars, and the difference is where they meet</div>
              <div class="grid sm:grid-cols-2 gap-3">
                <div class="card-ivory rounded-xl p-4"><div class="text-sm text-ink font-semibold">Life &amp; Purpose</div><div class="text-xs text-muted mt-1 leading-relaxed">Relationships, self-awareness, midlife transitions, personal clarity</div></div>
                <div class="card-ivory rounded-xl p-4"><div class="text-sm text-ink font-semibold">Leadership &amp; Success</div><div class="text-xs text-muted mt-1 leading-relaxed">Corporate politics, well-being and happiness at work, sales excellence, career growth, entrepreneurship</div></div>
                <div class="card-ivory rounded-xl p-4"><div class="text-sm text-ink font-semibold">Vedic Wisdom</div><div class="text-xs text-muted mt-1 leading-relaxed">Astrology, mythology, karma, Indian philosophy</div></div>
                <div class="card-ivory rounded-xl p-4"><div class="text-sm text-ink font-semibold">AI &amp; Business Growth</div><div class="text-xs text-muted mt-1 leading-relaxed">AI automation, sales transformation, productivity, business strategy</div></div>
              </div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3 pt-2">
              <div class="rounded-xl p-4 border-l-4 border-l-goldDark bg-ivorySoft"><div class="text-xs uppercase tracking-wider text-goldDark font-semibold">Vision</div><p class="text-sm text-ink mt-1 leading-relaxed">No one should face a defining decision alone. NAKSH369 becomes the world’s most trusted guide for life’s defining moments, joining India’s ancient wisdom with modern strategy.</p></div>
              <div class="rounded-xl p-4 border-l-4 border-l-goldDark bg-ivorySoft"><div class="text-xs uppercase tracking-wider text-goldDark font-semibold">Mission</div><p class="text-sm text-ink mt-1 leading-relaxed">Help founders, leaders and professionals turn life’s defining decisions into clear action, with a proven method, the right timing and a guide who holds them to it.</p></div>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-5">
            <div class="rounded-2xl bg-obsidian text-ivory p-6 border border-gold/25">
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs uppercase tracking-[0.18em] text-goldLight font-semibold">What clients say</span>
                <span class="text-xs font-semibold bg-gold/20 text-goldLight px-2.5 py-1 rounded-full">Rated 9 / 10</span>
              </div>
              <div class="space-y-4">
                <div class="bg-charcoal/90 border border-white/10 rounded-xl p-4">
                  <p class="text-sm text-ivory italic leading-relaxed">
                    “I recently received this reading and found it to be deeply insightful and thoughtfully structured. … I particularly appreciated the timelines and actionable guidance, which made the reading not just informative but genuinely useful.”
                  </p>
                  <div class="text-xs text-goldLight mt-2.5 font-medium">— Senior Lawyer, Mumbai (Anonymised)</div>
                </div>
                <div class="bg-charcoal/90 border border-white/10 rounded-xl p-4">
                  <p class="text-sm text-ivory italic leading-relaxed">
                    “Thank you very very much. I truly appreciate the effort, time and energy that you have spent, for me. Very very few people will do this.”
                  </p>
                  <div class="text-xs text-goldLight mt-2.5 font-medium">— Technology Director, Bangalore (Anonymised)</div>
                </div>
              </div>
              <p class="text-xs text-ivorySoft/80 mt-4 leading-relaxed">Every session is an online video call, so a client in Dubai, Singapore, London, Sydney or New York gets the same reading and the same written note, at a time set for their time zone.</p>
            </div>

            <div class="card-ivory rounded-2xl p-5 border-l-4 border-l-goldDark space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="text-xs uppercase tracking-wider text-goldDark font-semibold">Legal Boundaries &amp; Statutory Compliance</div>
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-ivorySoft text-goldDark border border-sand">18+ Only</span>
              </div>
              <p class="text-xs text-muted leading-relaxed">
                Himanshou is a <strong class="text-ink">Life &amp; Growth Strategist and student of Vedic astrology, not a doctor, therapist, life coach or financial adviser</strong>. Readings are guidance for personal reflection, never fortune-telling, supernatural prediction or guaranteed outcomes. It does <strong class="text-ink">not</strong> constitute regulated legal, medical, psychological, tax, or financial advice (DFSA/SCA, SEBI, FCA, SEC, MAS, ASIC).
              </p>
              <button type="button" data-open-legal="advisory" class="text-xs font-semibold text-goldDark hover:text-ink underline underline-offset-2 transition">
                Read Full Legal Disclaimers, Privacy &amp; Consumer Rights →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Accordion -->
    <section class="bg-obsidian py-16 border-b border-white/10">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold mb-2">Common Questions</div>
          <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">Straight answers before we speak.</h2>
        </div>
        <div id="faqContainer" class="space-y-3"></div>
      </div>
    </section>
  </main>

  <!-- ====================================================================== -->
  <!-- VIEW 2: AI AUTOMATION LAB (CLIENT USE CASES + INTERNAL PRACTICE + ROI) -->
  <!-- ====================================================================== -->
  <main id="view-automation" class="view-panel">
    <!-- AI Hero -->
    <section class="bg-obsidian border-b border-gold/20 py-14 lg:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-gold/30 text-xs text-goldLight">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-gold"></i>
              Mehtta Nova FZCO · IFZA, Dubai · Trade Licence #92937
            </div>
            <h1 class="font-editorial text-4xl sm:text-5xl font-semibold text-ivory leading-[1.08]">
              AI Automation Use Cases: <span class="gold-gradient-text italic">How NAKSH369 Creates Measurable Value</span>
            </h1>
            <p class="text-base text-ivorySoft leading-relaxed max-w-2xl">
              Drawing on 10 years of global tech transformation, scaling a 500-person BPO, and ISB’s <em>AI for Future Leaders</em>, we design practical WhatsApp, CRM, and decision-support automations—both to <strong class="text-ivory">help your business save hours and convert more leads</strong>, and to <strong class="text-ivory">scale NAKSH369’s own global practice</strong>.
            </p>
            <div class="flex flex-wrap gap-3 pt-1">
              <button type="button" data-open-booking="AI Automation Value Audit — 20-Min Call" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3 rounded-full text-sm transition">
                Book AI Automation Audit
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <a href="#roi-calculator" class="inline-flex items-center gap-2 bg-charcoal hover:bg-white/10 text-ivory border border-white/15 font-medium px-5 py-3 rounded-full text-sm transition">
                <i data-lucide="calculator" class="w-4 h-4 text-gold"></i>
                Estimate Your ROI
              </a>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-gold/30 shadow-2xl bg-charcoal">
              <img src="/images/naksh-ai-workflow.jpg" alt="Luminous gold geometric AI workflow constellation on obsidian glass" class="w-full h-auto object-cover aspect-[16/10]" />
              <div class="p-4 bg-charcoal border-t border-gold/20 flex items-center justify-between text-xs text-ivorySoft">
                <span>Trigger → AI Agent → Human-in-the-Loop</span>
                <span class="text-goldLight font-semibold">WhatsApp · CRM · Docs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mode Switcher: Client Value vs Internal NAKSH369 Automations -->
    <section class="bg-ivory text-ink py-14 lg:py-18 border-b border-sand">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold mb-1">Interactive Workflow Explorer</div>
            <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-ink">Select an Automation Track</h2>
          </div>

          <div class="inline-flex bg-ivorySoft p-1.5 rounded-full border border-sand self-start">
            <button id="modeClientBtn" type="button" class="px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-obsidian text-ivory transition">
              For Client Businesses (10 Use Cases)
            </button>
            <button id="modeInternalBtn" type="button" class="px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-muted hover:text-ink transition">
              For NAKSH369 Practice (5 Automations)
            </button>
          </div>
        </div>

        <!-- Vertical Filters (Shown for Client Mode) -->
        <div id="verticalFilterBar" class="flex flex-wrap gap-2 mb-8">
          <button type="button" data-vertical="all" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-semibold bg-gold text-ivory transition">All Verticals</button>
          <button type="button" data-vertical="jewellery" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition">Diamond &amp; Jewellery</button>
          <button type="button" data-vertical="restaurant" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition">Restaurants &amp; Cafés</button> <button type="button" data-vertical="realestate" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition">Real Estate</button>
          <button type="button" data-vertical="wellness" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition">Salons &amp; Fitness</button>
          <button type="button" data-vertical="sme" class="vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition">Founders &amp; SMEs</button>
        </div>

        <!-- Use Cases Grid -->
        <div id="useCasesGrid" class="grid md:grid-cols-2 gap-6"></div>
      </div>
    </section>

    <!-- Interactive AI ROI & Value Calculator -->
    <section id="roi-calculator" class="bg-obsidian py-16 border-b border-white/10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-5">
            <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold">Interactive Value Estimator</div>
            <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-ivory">
              Quantify what AI automation unlocks for your team.
            </h2>
            <p class="text-sm text-ivorySoft/80 leading-relaxed">
              Adjust your team size and weekly repetitive tasks (WhatsApp replies, lead follow-ups, scheduling, reporting, or document drafting) to see an indicative monthly capacity and annual value estimate.
            </p>

            <div class="space-y-5 pt-2">
              <div>
                <div class="flex justify-between text-sm mb-1.5">
                  <label for="roiTeamSize" class="text-ivorySoft">Team Members Handling Admin / Leads</label>
                  <span id="roiTeamSizeVal" class="font-semibold text-goldLight">5 people</span>
                </div>
                <input id="roiTeamSize" type="range" min="1" max="50" value="5" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between text-sm mb-1.5">
                  <label for="roiHoursWeek" class="text-ivorySoft">Repetitive Hours per Person / Week</label>
                  <span id="roiHoursWeekVal" class="font-semibold text-goldLight">8 hrs/wk</span>
                </div>
                <input id="roiHoursWeek" type="range" min="2" max="25" value="8" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between text-sm mb-1.5">
                  <label for="roiHourlyRate" class="text-ivorySoft">Blended Hourly Value (Staff + Opportunity Cost)</label>
                  <span id="roiHourlyRateVal" class="font-semibold text-goldLight">US$45 / hr</span>
                </div>
                <input id="roiHourlyRate" type="range" min="15" max="250" step="5" value="45" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between text-sm mb-1.5">
                  <label for="roiCapturePct" class="text-ivorySoft">Conservative Automation Capture Rate</label>
                  <span id="roiCapturePctVal" class="font-semibold text-goldLight">60%</span>
                </div>
                <input id="roiCapturePct" type="range" min="40" max="80" step="5" value="60" class="w-full cursor-pointer" />
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="glass-dark rounded-3xl p-7 sm:p-8 space-y-6">
              <div class="flex items-center justify-between border-b border-white/10 pb-4">
                <span class="text-xs uppercase tracking-[0.18em] text-goldLight font-semibold">Indicative Impact</span>
                <span id="roiCurrencyBadge" class="text-xs text-ivorySoft/80">USD ($)</span>
              </div>
              <div class="grid sm:grid-cols-2 gap-4">
                <div class="bg-obsidian/80 border border-white/10 rounded-2xl p-5">
                  <div class="text-xs text-ivorySoft/80">Hours Reclaimed / Month</div>
                  <div id="roiMonthlyHoursOut" class="font-editorial text-4xl font-semibold text-ivory mt-1">104 hrs</div>
                  <div class="text-[11px] text-ivorySoft/80 mt-1">Redirected to clients &amp; growth</div>
                </div>
                <div class="bg-obsidian/80 border border-gold/30 rounded-2xl p-5">
                  <div class="text-xs text-goldLight">Estimated Annual Value</div>
                  <div id="roiAnnualValueOut" class="font-editorial text-4xl font-semibold text-goldLight mt-1">US$56,160</div>
                  <div class="text-[11px] text-ivorySoft/80 mt-1">Modelled capacity unlocked a year</div>
                </div>
              </div>
              <div class="bg-charcoal border border-white/10 rounded-2xl p-5">
                <div class="text-xs uppercase tracking-wider text-goldLight font-semibold">Recommended Starting Track</div>
                <div id="roiRecommendationOut" class="text-base font-semibold text-ivory mt-1">Core Workflow Sprint (2–3 High-ROI Agents)</div>
                <p id="roiRecDetailOut" class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">
                  Deploy a WhatsApp lead concierge + CRM follow-up agent first, then add automated reporting.
                </p>
              </div>
              <button type="button" data-open-booking="AI Automation Roadmap — Based on ROI Estimate" class="w-full bg-gold hover:bg-goldDark text-ivory font-semibold py-3.5 rounded-full text-sm transition flex items-center justify-center gap-2">
                Scope This Automation on a 20-Min Fit Call
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <p class="text-[11px] text-ivorySoft/80 leading-relaxed border-t border-white/10 pt-3">
                <strong class="text-ivorySoft">Illustrative Estimate Only:</strong> Figures above are mathematical projections from your inputs, not guaranteed cost savings, revenue, or performance. AI workflows are delivered with human-in-the-loop client oversight.
                <button type="button" data-open-legal="ai" class="text-goldLight hover:underline ml-1">Read AI &amp; Liability Terms</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ====================================================================== -->
  <!-- VIEW 3: PERSONAL READINGS & ACTIVATION STACK (HIGH-CONTRAST UNIFIED)   -->
  <!-- ====================================================================== -->
  <main id="view-readings" class="view-panel">
    <section class="bg-obsidian border-b border-gold/20 py-14 lg:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl space-y-5">
          <div class="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-gold/30 text-xs text-goldLight">
            <span>Life &amp; Growth Strategy with Himanshou Mehtta</span>
            <span class="text-white/30">·</span>
            <span>7-Day Refund Policy</span>
            <span class="text-white/30">·</span>
            <span>Not medical advice</span>
          </div>
          <h1 class="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory leading-[1.08]">
            Personal Readings &amp; <span class="gold-gradient-text italic">The NAKSH Activation Framework™</span>
          </h1>
          <p class="text-base text-ivorySoft leading-relaxed">
            Individual readings in Vedic astrology, numerology, tarot and palmistry, with prices shown in your currency (including INR) and a clear plan for after the reading.
          </p>
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="/readings" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3.5 rounded-full text-sm transition shadow-lg shadow-gold/15">
              <span>Begin Featured Reading · <span id="featuredReadingPrice">₹1,499</span></span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <a href="/readings" class="inline-flex items-center gap-2 bg-charcoal hover:bg-white/10 text-ivory border border-gold/40 font-medium px-6 py-3.5 rounded-full text-sm transition">
              Entry Readings from <span id="entryReadingPrice" class="text-goldLight font-semibold ml-1">US$2.49</span>
            </a>
          </div>
        </div>
      </div>
    </section>
    <section id="timing-reports" class="bg-ivory text-ink py-14 border-b border-sand">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold mb-2">New · Timing reports</div>
            <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-ink">Muhurat and car numerology, ₹499 / US$6.99 each.</h2>
            <p class="text-sm text-muted mt-2 max-w-2xl">Every day in your range is checked for weekday, nakshatra, tithi, Rahu Kaal and your own Tara bala. Fill in the form, tick the consent box, pay, and your PDF report arrives on WhatsApp. A muhurat is a traditional aid for choosing a time, not a promise of any result.</p>
          </div>
          <a href="/free-chart" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3 rounded-full text-sm transition self-start lg:self-auto">Order a report <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"><div class="card-ivory rounded-2xl p-5"><div class="text-goldDark mb-2"><i data-lucide="car" class="w-5 h-5"></i></div><h3 class="font-editorial text-xl font-semibold text-ink">Car numerology</h3><p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">Your numbers, a check of the plate numbers you are choosing between, good colours and the best days to take delivery.</p></div><div class="card-ivory rounded-2xl p-5"><div class="text-goldDark mb-2"><i data-lucide="landmark" class="w-5 h-5"></i></div><h3 class="font-editorial text-xl font-semibold text-ink">Property registration muhurat</h3><p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">The best windows in your date range to register or buy property, during office hours.</p></div><div class="card-ivory rounded-2xl p-5"><div class="text-goldDark mb-2"><i data-lucide="heart" class="w-5 h-5"></i></div><h3 class="font-editorial text-xl font-semibold text-ink">Marriage muhurat</h3><p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">Wedding windows checked for both partners’ charts, to take to your family priest.</p></div><div class="card-ivory rounded-2xl p-5"><div class="text-goldDark mb-2"><i data-lucide="briefcase" class="w-5 h-5"></i></div><h3 class="font-editorial text-xl font-semibold text-ink">Interview muhurat</h3><p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">The best hours on your interview day, or the best day in a range.</p></div></div>
      </div>
    </section>

    <!-- Diagnose -> Prescribe -> Activate + Five Levers -->
    <section class="bg-ivory text-ink py-16 border-b border-sand">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold mb-2">The NAKSH Activation Framework™</div>
          <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-ink mb-8">Three deliberate stages — from clarity to daily practice.</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="card-ivory rounded-2xl p-6">
              <div class="text-xs font-bold uppercase tracking-widest text-goldDark">01 · Diagnose</div>
              <h3 class="font-editorial text-2xl font-semibold text-ink mt-2">Chart &amp; Pattern Mapping</h3>
              <p class="text-sm text-muted mt-2 leading-relaxed">Pinpoint active timing cycles, friction points, and high-leverage windows across your natal and transit chart.</p>
            </div>
            <div class="card-ivory rounded-2xl p-6">
              <div class="text-xs font-bold uppercase tracking-widest text-goldDark">02 · Prescribe</div>
              <h3 class="font-editorial text-2xl font-semibold text-ink mt-2">Tailored Activation Stack™</h3>
              <p class="text-sm text-muted mt-2 leading-relaxed">Select practical, non-superstitious practices across the Five Activation Levers matched to your current phase.</p>
            </div>
            <div class="card-ivory rounded-2xl p-6">
              <div class="text-xs font-bold uppercase tracking-widest text-goldDark">03 · Activate</div>
              <h3 class="font-editorial text-2xl font-semibold text-ink mt-2">AI-Assisted Follow-Through</h3>
              <p class="text-sm text-muted mt-2 leading-relaxed">Receive optional WhatsApp timing reminders and practice check-ins so insights turn into consistent habits.</p>
            </div>
          </div>
        </div>

        <!-- Five Activation Levers -->
        <div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div class="text-xs uppercase tracking-[0.2em] text-goldDark font-semibold">Five Activation Levers</div>
            <div class="text-[11px] text-muted">Voluntary cultural &amp; mindfulness practices only — never medical treatments, cures, or supernatural claims. <button type="button" data-open-legal="advisory" class="text-goldDark underline hover:text-ink">Disclaimer</button></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div class="card-ivory rounded-2xl p-4 text-center">
              <div class="font-editorial text-2xl font-semibold text-ink">Mantra</div>
              <div class="text-xs text-muted mt-1">Focused cadence &amp; clarity</div>
            </div>
            <div class="card-ivory rounded-2xl p-4 text-center">
              <div class="font-editorial text-2xl font-semibold text-ink">Yoga</div>
              <div class="text-xs text-muted mt-1">Grounded energy &amp; breath</div>
            </div>
            <div class="card-ivory rounded-2xl p-4 text-center">
              <div class="font-editorial text-2xl font-semibold text-ink">Gemstone</div>
              <div class="text-xs text-muted mt-1">Targeted elemental balance</div>
            </div>
            <div class="card-ivory rounded-2xl p-4 text-center">
              <div class="font-editorial text-2xl font-semibold text-ink">Seva</div>
              <div class="text-xs text-muted mt-1">Intentional service &amp; karma</div>
            </div>
            <div class="card-ivory rounded-2xl p-4 text-center col-span-2 sm:col-span-1">
              <div class="font-editorial text-2xl font-semibold text-ink">Colour</div>
              <div class="text-xs text-muted mt-1">Environmental alignment</div>
            </div>
          </div>
        </div>

        <!-- Interactive Activation Stack Selector -->
        <div class="rounded-3xl bg-obsidian text-ivory p-7 sm:p-10 border border-gold/25">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div class="text-xs uppercase tracking-[0.2em] text-goldLight font-semibold">The Activation Stack™</div>
              <h3 class="font-editorial text-3xl font-semibold text-ivory mt-1">Explore the three focus stacks</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-stack="stabilisation" class="stack-btn px-4 py-2 rounded-full text-xs font-semibold bg-gold text-ivory transition">Stabilisation Stack</button>
              <button type="button" data-stack="acceleration" class="stack-btn px-4 py-2 rounded-full text-xs font-medium bg-charcoal text-ivorySoft border border-white/15 hover:border-gold transition">Acceleration Stack</button>
              <button type="button" data-stack="karmic" class="stack-btn px-4 py-2 rounded-full text-xs font-medium bg-charcoal text-ivorySoft border border-white/15 hover:border-gold transition">Karmic Release Stack</button>
            </div>
          </div>
          <div id="stackDetailBox" class="bg-charcoal/90 border border-white/10 rounded-2xl p-6"></div>
        </div>
      </div>
    </section>
  </main>

  <!-- Unified Footer -->
  <!-- NAKSH369 app (coming soon) -->
  <section id="naksh369-app" class="bg-obsidian text-ivory border-t border-gold/20 py-16 lg:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-gold/30 text-xs text-goldLight font-medium"><i data-lucide="smartphone" class="w-3.5 h-3.5"></i> Coming soon · Android, iPhone and web</div>
          <h2 class="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-ivory leading-tight">The NAKSH369 app: one marketplace for astrology, numerology, palmistry and more.</h2>
          <p class="text-sm sm:text-base text-ivorySoft leading-relaxed">We are building one app for everyone who uses astrology, wherever they live: a free birth chart to start, a short daily practice, your best hour of the day, personal horoscopes, and readings and reports from the NAKSH369 AI engine, with senior astrologers and teachers in one place. Every part of the app will have a free version, in many languages.</p>
          <p class="text-sm text-ivorySoft leading-relaxed">Himanshou uses the same engine in his own sessions, so the timing and transits he talks you through are the ones you can follow in the app between sessions.</p>
          <p class="text-sm text-ivory font-medium leading-relaxed">Your own KP and Vedic chart, timed to the minute, from AED 39 a month. When it matters, 30 minutes with a NAKSH369 astrologer for AED 199.</p>
          <div class="grid sm:grid-cols-2 gap-3">
            <div class="bg-charcoal border border-white/10 rounded-2xl p-4"><div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">Free</div><div class="font-editorial text-2xl font-semibold text-ivory mt-1">AED 0</div><p class="text-xs text-ivorySoft/80 mt-1 leading-relaxed">AI reports for astrology, tarot, Vastu and palmistry, and your birth chart.</p></div>
            <div class="bg-charcoal border border-gold/40 rounded-2xl p-4"><div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">Plus</div><div class="font-editorial text-2xl font-semibold text-ivory mt-1">AED 39 <span class="text-sm font-sans font-normal text-ivorySoft">a month</span></div><p class="text-xs text-ivorySoft/80 mt-1 leading-relaxed">Yearly and India prices to be confirmed at launch. Personal daily, weekly, monthly and yearly horoscopes, and every Plus feature.</p></div>
            <div class="bg-charcoal border border-white/10 rounded-2xl p-4 sm:col-span-2"><div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">Inner Circle</div><div class="font-editorial text-2xl font-semibold text-ivory mt-1">AED 500 <span class="text-sm font-sans font-normal text-ivorySoft">a month</span></div><p class="text-xs text-ivorySoft/80 mt-1 leading-relaxed">Or AED 3,000 a year. Everything in Plus, and a 30-minute session with Himanshou every month.</p></div>
            <div class="bg-charcoal border border-white/10 rounded-2xl p-4 sm:col-span-2"><div class="text-[11px] uppercase tracking-wider text-goldLight font-semibold">AI plus an astrologer</div><div class="font-editorial text-2xl font-semibold text-ivory mt-1">AED 199 <span class="text-sm font-sans font-normal text-ivorySoft">per session</span></div><p class="text-xs text-ivorySoft/80 mt-1 leading-relaxed">Your AI report, then a 30-minute video session with a NAKSH369 astrologer to talk it through.</p></div>
          </div>
          <p class="text-[11px] text-ivorySoft/60 -mt-2">App prices apply when the app launches.</p>
          <div class="flex flex-wrap gap-2.5"><span class="inline-flex items-center gap-2 bg-charcoal border border-white/15 text-ivorySoft px-4 py-2.5 rounded-xl text-xs font-medium" aria-disabled="true"><i data-lucide="smartphone" class="w-4 h-4 text-goldLight"></i>Android app<span class="text-[10px] uppercase tracking-wider text-goldLight ml-1">Coming soon</span></span><span class="inline-flex items-center gap-2 bg-charcoal border border-white/15 text-ivorySoft px-4 py-2.5 rounded-xl text-xs font-medium" aria-disabled="true"><i data-lucide="tablet-smartphone" class="w-4 h-4 text-goldLight"></i>iPhone app<span class="text-[10px] uppercase tracking-wider text-goldLight ml-1">Coming soon</span></span></div>
          <p class="text-xs text-ivorySoft/70 leading-relaxed">The app is in development, and we will share the launch date when it is ready. Guidance for reflection, never a prediction.</p>
          <a href="https://wa.me/918355904017?text=Hello%20NAKSH369%2C%20please%20tell%20me%20when%20the%20NAKSH369%20app%20launches." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-gold hover:bg-goldDark text-ivory font-semibold px-6 py-3.5 rounded-full text-sm transition">Tell me when it launches <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
          <p class="text-[11px] text-ivorySoft/60">This opens WhatsApp with a message for you to send. We will only use your number to tell you about the app launch, and you can ask us to stop at any time.</p>
        </div>
        <div class="lg:col-span-7 grid sm:grid-cols-2 gap-4"><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="sparkles" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Free AI birth chart</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Sign up free for your birth chart: Vedic (KP and Lahiri) and Western, made by the NAKSH369 chart engine.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="moon-star" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Today’s insight</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">A short note each day on the Moon’s nakshatra and what it means for your chart today.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="sunrise" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Daily practice</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">One short practice each morning, chosen for the period your chart is in.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="clock" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Your best hour today</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">The strongest window of your day for the call, meeting or decision that matters most.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="calendar-days" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Personal horoscopes</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Daily, weekly, monthly and yearly horoscopes written for your chart, by subscription.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="orbit" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Transits</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">What the moving planets mean for your chart, as they change.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="heart-handshake" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Compatibility</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">See how your chart matches your wife’s, husband’s or partner’s, and where you differ.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="hash" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Numerology</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Your numbers, name checks, and numbers for a car, a phone or a home.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="hand" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Palm and face scans</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Scan your palm or face for a traditional reading, for reflection.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="layers" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Tarot and prashna</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Draw cards, or ask one question and get a chart for the moment you ask.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="calendar-clock" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Muhurat and timing</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Good windows for registrations, weddings, interviews and new ventures.</p></div><div class="bg-charcoal/90 border border-white/10 rounded-2xl p-5"><div class="text-gold mb-2"><i data-lucide="graduation-cap" class="w-5 h-5"></i></div><div class="font-semibold text-sm text-ivory">Learn astrology</div><p class="text-xs text-ivorySoft/80 mt-1.5 leading-relaxed">Lessons and live workshops with senior teachers.</p></div></div>
      </div>
    </div>
  </section>

  <footer class="bg-obsidian text-ivorySoft/80 border-t border-gold/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
        <div class="md:col-span-5 space-y-3">
          <div class="flex items-center gap-3">
            <div style="width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid #C9A84C; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle, #FBF0D9 0%, #FDF8EF 100%);" class="shrink-0">
              <svg width="20" height="20" viewBox="0 0 60 60" fill="none" aria-hidden="true">
                <circle cx="30" cy="30" r="22" stroke="#C9A84C" stroke-width="1.5" fill="none"></circle>
                <circle cx="30" cy="30" r="13" stroke="#1A6E78" stroke-width="1.1" fill="none"></circle>
                <circle cx="30" cy="18" r="2.7" fill="#E07B2A"></circle>
                <circle cx="30" cy="30" r="1.7" fill="#C9A84C"></circle>
              </svg>
            </div>
            <div>
              <div class="font-brand text-xl tracking-[1.1px] font-semibold text-ivory leading-none">NAKSH<span class="text-goldLight">369</span><sup class="text-[10px] text-sacredGold">®</sup></div>
              <div class="text-[9px] uppercase tracking-[2.2px] text-goldLight/85 mt-1">Know Your Moment.®</div>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-ivorySoft/80">
            Operated by <strong class="text-ivory">Mehtta Nova FZCO</strong> (IFZA — International Free Zone Authority, Dubai). Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE. Trade Licence No. <strong class="text-ivory">92937</strong>.
          </p>
        </div>

        <div class="md:col-span-3 space-y-2 text-xs">
          <div class="uppercase tracking-wider text-goldLight font-semibold mb-2">Direct Contact</div>
          <div>
            WhatsApp (Fastest): <a href="https://wa.me/918355904017" target="_blank" rel="noopener noreferrer" class="text-ivory hover:text-goldLight underline">+91 83559 04017</a>
          </div>
          
        </div>

        <div class="md:col-span-4 space-y-2 text-xs">
          <div class="uppercase tracking-wider text-goldLight font-semibold mb-2">Official Channels</div>
          <div class="flex flex-wrap gap-2">
            <a href="https://instagram.com/naksh3692026" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">IG: @naksh3692026</a>
            <a href="https://instagram.com/hims_mehta" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">IG: @hims_mehta</a>
            <a href="https://www.youtube.com/@HimanshouMehtta-y5r" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">YT: @HimanshouMehtta-y5r</a>
            <a href="https://x.com/himanshouMehtta" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">X: @himanshouMehtta</a>
            <a href="https://www.linkedin.com/in/himanshou-m-165b7a5" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">LI: Himanshou Mehtta</a>
            <a href="https://www.facebook.com/share/1GmnRFiq7t/" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-charcoal border border-white/10 text-ivorySoft hover:text-goldLight">FB: NAKSH369</a>
          </div>
        </div>
      </div>

      <div class="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-ivorySoft/80">
        <div>© 2026 Mehtta Nova FZCO (IFZA Dubai Licence #92937) · NAKSH369®. 18+ Only. Guidance for reflection, never a prediction.</div>
        <div class="flex flex-wrap items-center gap-4">
          <button type="button" data-open-legal="advisory" class="text-goldLight hover:underline transition">Legal Disclaimer</button>
          <button type="button" data-open-legal="ai" class="text-goldLight hover:underline transition">AI &amp; ROI Terms</button>
          <button type="button" data-open-legal="privacy" class="text-goldLight hover:underline transition">Privacy (UAE PDPL / India DPDP)</button>
          <button type="button" data-open-legal="consumer" class="text-goldLight hover:underline transition">Refunds &amp; Governing Law</button>
          <span class="text-white/20">|</span>
          <button type="button" data-open-booking="General Enquiry" class="hover:text-goldLight transition">Contact</button>
          <button type="button" data-view="advisory" class="hover:text-goldLight transition">Advisory</button>
          <button type="button" data-view="automation" class="hover:text-goldLight transition">AI Automation</button>
          <button type="button" data-view="readings" class="hover:text-goldLight transition">Readings</button>
          <a href="/blog" class="hover:text-goldLight transition">Guides</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- ====================================================================== -->
  <!-- INTERACTIVE FIT-CALL & WHATSAPP BOOKING MODAL                          -->
  <!-- ====================================================================== -->
  <div id="bookingModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-obsidian/75 backdrop-blur-sm p-4">
    <div class="bg-charcoal border border-gold/30 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto">
      <button id="closeBookingModal" type="button" aria-label="Close modal" class="absolute top-5 right-5 text-ivorySoft/80 hover:text-ivory p-1">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="text-xs uppercase tracking-[0.18em] text-goldLight font-semibold">Direct Intake &amp; Scheduling</div>
      <h3 class="font-editorial text-3xl font-semibold text-ivory mt-1">Book Your 20-Min Fit Call</h3>
      <p class="text-xs text-ivorySoft/80 mt-1">Choose your track and time zone to generate an instant structured intake brief for WhatsApp (+91 83559 04017).</p>

      <form id="bookingForm" class="mt-5 space-y-4">
        <div>
          <label for="bookTrack" class="block text-xs text-ivorySoft mb-1">Engagement Track</label>
          <input id="bookTrack" type="text" required class="w-full bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold" />
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label for="bookName" class="block text-xs text-ivorySoft mb-1">Your Name</label>
            <input id="bookName" type="text" required placeholder="e.g., Arjun Mehta" class="w-full bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold" />
          </div>
          <div>
            <label for="bookMarket" class="block text-xs text-ivorySoft mb-1">Market / Time zone</label>
            <select id="bookMarket" class="w-full bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold">
              <option value="Dubai (GST / UTC+4)">Dubai (GST / UTC+4)</option>
              <option value="India (IST / UTC+5:30)">India (IST / UTC+5:30)</option>
              <option value="Singapore (SGT / UTC+8)">Singapore (SGT / UTC+8)</option>
              <option value="London (GMT/BST)">London (GMT/BST)</option>
              <option value="Australia (AEST/AEDT)">Australia (AEST/AEDT)</option>
              <option value="USA (EST/PST)">USA (EST/PST)</option>
            </select>
          </div>
        </div>
        <div>
          <label for="bookSlot" class="block text-xs text-ivorySoft mb-1">Preferred Call Window</label>
          <select id="bookSlot" class="w-full bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold">
            <option value="Weekday Morning (9am–12pm local)">Weekday Morning (9am–12pm local)</option>
            <option value="Weekday Afternoon (2pm–5pm local)">Weekday Afternoon (2pm–5pm local)</option>
            <option value="Weekday Evening (6pm–8:30pm local)">Weekday Evening (6pm–8:30pm local)</option>
            <option value="Saturday Morning">Saturday Morning</option>
          </select>
        </div>
        <div>
          <label for="bookContext" class="block text-xs text-ivorySoft mb-1">Brief Decision or Automation Goal</label>
          <textarea id="bookContext" rows="3" required placeholder="e.g., Evaluating a Q2 Dubai launch date + want to automate WhatsApp lead qualification." class="w-full bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold"></textarea>
        </div>
        <div class="bg-obsidian/80 border border-white/10 rounded-xl p-3.5">
          <label class="flex items-start gap-2.5 cursor-pointer text-[11px] text-ivorySoft leading-relaxed">
            <input id="bookLegalConsent" type="checkbox" required class="mt-0.5 rounded border-gold/50 bg-charcoal text-gold focus:ring-gold shrink-0" />
            <span>
              I am 18 or over. I have read, agree to and accept the <a href="/terms" class="text-goldLight underline">Terms and Conditions</a>, <a href="/disclaimer" class="text-goldLight underline">Legal Disclaimer</a> and <a href="/privacy" class="text-goldLight underline">Privacy Policy</a>, and I agree to my data being used as described.
            </span>
          </label>
        </div>
        <button type="submit" class="w-full bg-gold hover:bg-goldDark text-ivory font-semibold py-3 rounded-full text-sm transition">
          Generate Intake Brief &amp; WhatsApp Link
        </button>
      </form>

      <div id="bookingConfirmation" class="hidden mt-5 bg-obsidian border border-gold/30 rounded-2xl p-4 space-y-3">
        <div class="flex items-center gap-2 text-xs font-semibold text-goldLight">
          <i data-lucide="check-circle-2" class="w-4 h-4"></i>
          Intake Brief Ready
        </div>
        <pre id="bookingBriefText" class="text-xs text-ivorySoft whitespace-pre-wrap font-sans bg-charcoal p-3 rounded-xl border border-white/10"></pre>
        <div class="flex flex-wrap gap-2">
          <a id="whatsappSendLink" href="https://wa.me/918355904017" target="_blank" rel="noopener noreferrer" class="flex-1 text-center bg-gold hover:bg-goldDark text-ivory font-semibold py-2.5 px-4 rounded-full text-xs transition">
            Open in WhatsApp (+91 83559 04017)
          </a>
          <button id="copyBriefBtn" type="button" class="px-4 py-2.5 rounded-full text-xs font-medium bg-charcoal border border-white/15 text-ivory hover:border-gold transition">
            Copy Brief
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ====================================================================== -->
  <!-- LEGAL & JURISDICTIONAL COMPLIANCE HUB MODAL                            -->
  <!-- ====================================================================== -->
  <div id="legalModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-obsidian/80 backdrop-blur-sm p-4">
    <div class="bg-charcoal border border-gold/35 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[88vh] flex flex-col">
      <button id="closeLegalModal" type="button" aria-label="Close legal hub" class="absolute top-5 right-5 text-ivorySoft/80 hover:text-ivory p-1">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="pr-8">
        <div class="text-xs uppercase tracking-[0.18em] text-goldLight font-semibold">Mehtta Nova FZCO · Legal &amp; Regulatory Disclosures</div>
        <h3 class="font-editorial text-3xl font-semibold text-ivory mt-1">Legal Disclaimers &amp; Jurisdictional Alignment</h3>
        <p class="text-xs text-ivorySoft/80 mt-1">Aligned with UAE Federal Laws (IFZA Dubai), India DPDP Act 2023 &amp; Consumer Protection, and cross-border standards for UK, US, Singapore &amp; Australia.</p>
      </div>

      <div class="flex flex-wrap gap-2 mt-5 pb-4 border-b border-white/10">
        <button type="button" data-legal-tab="advisory" class="legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gold text-ivory transition">1. Advisory &amp; Non-Prediction</button>
        <button type="button" data-legal-tab="ai" class="legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-obsidian text-ivorySoft border border-white/15 hover:border-gold transition">2. AI Automation &amp; ROI</button>
        <button type="button" data-legal-tab="privacy" class="legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-obsidian text-ivorySoft border border-white/15 hover:border-gold transition">3. Data Privacy (PDPL / DPDP)</button>
        <button type="button" data-legal-tab="consumer" class="legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-obsidian text-ivorySoft border border-white/15 hover:border-gold transition">4. Consumer Rights &amp; Law</button>
      </div>

      <div id="legalModalBody" class="mt-4 overflow-y-auto pr-1 space-y-4 text-xs sm:text-sm text-ivorySoft leading-relaxed flex-1"></div>

      <div class="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span class="text-[11px] text-ivorySoft/80">Mehtta Nova FZCO · IFZA Business Park, Bldg A1, Dubai Silicon Oasis · Trade Licence #92937</span>
        <button id="ackLegalModalBtn" type="button" class="bg-gold hover:bg-goldDark text-ivory font-semibold px-5 py-2 rounded-full text-xs transition shrink-0">
          Close Disclosures
        </button>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="fixed bottom-5 right-5 z-50 hidden bg-charcoal border border-gold/40 text-ivory text-xs px-4 py-2.5 rounded-full shadow-xl"></div>

  

`;
