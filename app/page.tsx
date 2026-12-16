const programs = [
  {
    number: "01",
    title: "Strength Training",
    description: "Build strength, improve endurance and push beyond your limits.",
  },
  {
    number: "02",
    title: "Personal Training",
    description: "Personalized coaching designed around your fitness goals.",
  },
  {
    number: "03",
    title: "Weight Loss",
    description: "Transform your body with expert guidance and consistency.",
  },
];

const plans = [
  { name: "STARTER", price: "5,000", features: ["Gym access", "Locker facility", "Basic fitness assessment"] },
  { name: "PRO", price: "8,000", features: ["Everything in Starter", "Personal workout plan", "Diet consultation", "Group classes"], popular: true },
  { name: "ELITE", price: "12,000", features: ["Everything in Pro", "Personal trainer", "Priority access", "Monthly progress tracking"] },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b09] text-white">
      {/* NAVBAR */}
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="text-2xl font-black tracking-tighter">
          IRON<span className="text-lime-400">CORE.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <a href="#about" className="hover:text-lime-400">About</a>
          <a href="#programs" className="hover:text-lime-400">Programs</a>
          <a href="#membership" className="hover:text-lime-400">Membership</a>
          <a href="#contact" className="hover:text-lime-400">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile menu */}
          <details className="relative md:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-white/20 text-2xl text-lime-400 [&::-webkit-details-marker]:hidden"
            >
              ☰
            </summary>
            <div className="absolute right-0 top-14 z-50 flex w-52 flex-col gap-5 border border-white/10 bg-[#111511] p-5 text-sm text-white shadow-2xl">
              <a href="#about" className="hover:text-lime-400">About</a>
              <a href="#programs" className="hover:text-lime-400">Programs</a>
              <a href="#membership" className="hover:text-lime-400">Membership</a>
              <a href="#contact" className="hover:text-lime-400">Contact</a>
            </div>
          </details>

          <a
            href="#membership"
            className="bg-lime-400 px-4 py-3 text-xs font-bold text-black transition hover:bg-white sm:px-5 sm:text-sm"
          >
            JOIN NOW ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-4 flex min-h-[650px] items-center overflow-hidden bg-cover bg-center md:mx-8"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(0,0,0,.92),rgba(0,0,0,.55),rgba(0,0,0,.2)),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <span className="mb-7 inline-block border border-lime-400/50 px-4 py-2 text-xs font-bold tracking-[3px] text-lime-400">
            NO EXCUSES. JUST RESULTS.
          </span>

          <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-8xl">
            BUILD YOUR
            <br />
            <span className="text-lime-400">STRONGER</span>
            <br />
            SELF.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-gray-300 md:text-lg">
            Your fitness journey starts here. Train harder, become stronger
            and create the version of yourself you always wanted.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#membership"
              className="bg-lime-400 px-6 py-4 text-sm font-bold text-black transition hover:bg-white sm:px-8"
            >
              EXPLORE MEMBERSHIP ↗
            </a>
            <a
              href="#programs"
              className="border border-white/40 px-6 py-4 text-sm font-bold hover:border-lime-400 hover:text-lime-400 sm:px-8"
            >
              OUR PROGRAMS
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-8 sm:gap-12">
            <div>
              <h3 className="text-3xl font-black text-lime-400">500+</h3>
              <p className="mt-1 text-xs tracking-widest text-gray-300">ACTIVE MEMBERS</p>
            </div>
            <div>
              <h3 className="text-3xl font-black text-lime-400">15+</h3>
              <p className="mt-1 text-xs tracking-widest text-gray-300">EXPERT TRAINERS</p>
            </div>
            <div>
              <h3 className="text-3xl font-black text-lime-400">5+</h3>
              <p className="mt-1 text-xs tracking-widest text-gray-300">YEARS EXPERIENCE</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-5 text-sm font-bold tracking-[4px] text-lime-400">WHO WE ARE</p>
          <h2 className="text-4xl font-black uppercase leading-tight md:text-6xl">
            STRONG BODY.
            <br />
            <span className="text-lime-400">STRONG MIND.</span>
          </h2>
          <p className="mt-7 max-w-lg leading-8 text-gray-400">
            At Ironcore Fitness, we believe fitness is more than lifting
            weights. It is about discipline, confidence and becoming
            better every single day.
          </p>
          <a href="#contact" className="mt-8 inline-block font-bold text-lime-400 hover:text-white">
            DISCOVER OUR STORY ↗
          </a>
        </div>

        <div
          className="h-[300px] bg-cover bg-center sm:h-[400px]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=85')",
          }}
        />
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="bg-[#111511] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[4px] text-lime-400">WHAT WE OFFER</p>
          <h2 className="mt-4 text-4xl font-black uppercase md:text-6xl">
            TRAIN WITH PURPOSE.
          </h2>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {programs.map((program) => (
              <div key={program.number} className="border border-white/10 bg-[#090b09] p-8 transition hover:-translate-y-2 hover:border-lime-400">
                <p className="text-sm font-bold text-lime-400">{program.number}</p>
                <h3 className="mt-12 text-2xl font-black">{program.title}</h3>
                <p className="mt-4 leading-7 text-gray-400">{program.description}</p>
                <a href="#contact" className="mt-8 inline-block font-bold text-lime-400">LEARN MORE ↗</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="bg-[#090b09] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[4px] text-lime-400">
              MEMBERSHIP PLANS
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-tight md:text-6xl">
              INVEST IN YOURSELF.
            </h2>
            <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
              Choose a plan that fits your fitness journey and take the next step
              towards a stronger you.
            </p>
          </div>

          <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex h-full flex-col border p-7 transition duration-300 hover:-translate-y-2 sm:p-8 ${
                  plan.popular
                    ? "border-lime-400 bg-[#151d12] shadow-[0_0_35px_rgba(163,230,53,0.10)]"
                    : "border-white/10 bg-[#111511] hover:border-lime-400/60"
                }`}
              >
                {plan.popular && (
                  <span className="absolute right-5 top-5 bg-lime-400 px-3 py-1.5 text-[10px] font-black tracking-widest text-black">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  <p className="text-xs font-bold tracking-[3px] text-gray-400">
                    {plan.name === "STARTER"
                      ? "GET STARTED"
                      : plan.name === "PRO"
                        ? "LEVEL UP"
                        : "PREMIUM EXPERIENCE"}
                  </p>
                  <h3 className="mt-3 text-2xl font-black tracking-wider">
                    {plan.name}
                  </h3>
                </div>

                <div className="mt-9">
                  <p className="text-xs font-semibold tracking-widest text-gray-400">
                    MONTHLY MEMBERSHIP
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-4xl font-black tracking-tight text-lime-400 sm:text-5xl">
                      Rs. {plan.price}
                    </span>
                    <span className="text-sm text-gray-400">/ month</span>
                  </div>
                </div>

                <div className="my-8 h-px bg-white/10" />

                <p className="mb-5 text-xs font-bold tracking-widest text-gray-300">
                  WHAT'S INCLUDED
                </p>
                <ul className="flex-1 space-y-4 text-sm leading-6 text-gray-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/15 text-xs font-black text-lime-400"
                      >
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-10 block w-full px-5 py-4 text-center text-sm font-black tracking-wider transition ${
                    plan.popular
                      ? "bg-lime-400 text-black hover:bg-white"
                      : "border border-white/20 text-white hover:border-lime-400 hover:bg-lime-400 hover:text-black"
                  }`}
                >
                  CHOOSE PLAN <span aria-hidden="true">↗</span>
                </a>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            Demo membership prices. Final pricing can be customized for the gym.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative mx-4 mb-10 overflow-hidden bg-[#111511] px-6 py-20 md:mx-8 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=85')",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[4px] text-lime-400">LET'S GET STARTED</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-tight md:text-6xl">
              YOUR FITNESS JOURNEY <span className="text-lime-400">STARTS HERE.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
              Have questions about memberships or training? Get in touch with our team
              and take the first step towards your goals.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <div className="border border-white/10 bg-[#090b09]/90 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime-400/10 text-xl text-lime-400">⌖</div>
              <h3 className="mt-5 font-black tracking-wider">OUR LOCATION</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">Add your gym address here</p>
            </div>
            <div className="border border-white/10 bg-[#090b09]/90 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime-400/10 text-xl text-lime-400">☎</div>
              <h3 className="mt-5 font-black tracking-wider">CALL / WHATSAPP</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">Add your contact number here</p>
            </div>
            <div className="border border-white/10 bg-[#090b09]/90 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime-400/10 text-xl text-lime-400">◷</div>
              <h3 className="mt-5 font-black tracking-wider">OPENING HOURS</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">Add your gym timings here</p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-lime-400 px-8 py-4 text-sm font-black tracking-wider text-black transition hover:bg-white"
            >
              CHAT WITH US ON WHATSAPP ↗
            </a>
            <p className="mt-3 text-xs text-gray-500">Demo contact details — replace with the gym's real information before delivery.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#080b08] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-3xl font-black tracking-wider">
              IRON<span className="text-lime-400">CORE</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Build strength. Stay disciplined. Become the strongest version of yourself.
            </p>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <a href="#home" className="hover:text-lime-400">Home</a>
              <a href="#about" className="hover:text-lime-400">About Us</a>
              <a href="#programs" className="hover:text-lime-400">Programs</a>
              <a href="#membership" className="hover:text-lime-400">Membership</a>
              <a href="#contact" className="hover:text-lime-400">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider text-white">
              Follow Us
            </h3>
            <div className="mt-5 flex gap-5 text-sm text-gray-400">
              <a href="#" className="hover:text-lime-400">Instagram</a>
              <a href="#" className="hover:text-lime-400">Facebook</a>
            </div>
            <a
              href="#contact"
              className="mt-7 inline-block border border-lime-400 px-5 py-3 text-xs font-bold tracking-wider text-lime-400 transition hover:bg-lime-400 hover:text-black"
            >
              JOIN IRONCORE ↗
            </a>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          IRONCORE FITNESS. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* BACK TO TOP */}
      <a
        href="#"
        aria-label="Back to top"
        title="Back to top"
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-2xl font-bold text-black shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white"
      >
        ↑
      </a>
    </main>
  );
}
