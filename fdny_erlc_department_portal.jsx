export default function FDNYPortal() {
  const commandStaff = [
    { rank: 'Commissioner', name: 'Army_dude223' },
    { rank: 'Deputy Commissioner', name: 'Xboxbob' },
    { rank: 'Fire Chief', name: 'Luna Jackson' },
    { rank: 'Deputy Fire Chief', name: 'Idkpty' },
  ];

  const battalions = [
    {
      title: 'Engine Battalion',
      bay: 'Bay 3 / 4',
      apparatus: 'Engine-10 • Engine-26',
    },
    {
      title: 'Ladder Battalion',
      bay: 'Bay 2',
      apparatus: 'Ladder-10 • Tower-Ladder-1',
    },
    {
      title: 'Special Operations Battalion',
      bay: 'Bay 5',
      apparatus: 'Rescue-1 • Collapse Rescue-1 • Hazmat-1 • Brush-2',
    },
    {
      title: 'EMS Battalion',
      bay: 'Bay 6',
      apparatus: 'Ambulance-1 • Ambulance-2 • Ambulance-3 • Ambulance-4',
    },
    {
      title: 'Command Battalion',
      bay: 'Bay 1',
      apparatus: 'Command-1 • Command-2 • Commissioner Unit-1 • Commissioner Unit-2',
    },
    {
      title: 'Support Battalion',
      bay: 'Support Operations',
      apparatus: 'Tanker-1 • Fire Marshal-1 • Fire Marshal-2 • Fire Marshal-3',
    },
  ];

  const calls = [
    'Battalion 1 establishing Command',
    'Engine-10 to Dispatch',
    'Command-1 en route to active structure fire',
    'Rescue-1 requesting additional EMS',
    'Tower-Ladder-1 beginning roof operations',
  ];

  const unitStatuses = [
    ['Engine-10', 'Available'],
    ['Engine-26', 'Responding'],
    ['Ladder-10', 'Available'],
    ['Tower-Ladder-1', 'On Scene'],
    ['Brush-2', 'Available'],
    ['Rescue-1', 'Training'],
    ['Collapse Rescue-1', 'Available'],
    ['Ambulance-1', 'Available'],
    ['Ambulance-2', 'Responding'],
    ['Ambulance-3', 'Available'],
    ['Ambulance-4', 'Standby'],
    ['Hazmat-1', 'Standby'],
    ['Command-1', 'Active Command'],
    ['Command-2', 'Available'],
    ['Fire Marshal-1', 'Investigating'],
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <header className="relative border-b border-red-900 bg-gradient-to-b from-zinc-950 to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,red,transparent_60%)]" />

        <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-red-950">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/FDNY.svg/2048px-FDNY.svg.png"
                alt="FDNY Logo"
                className="w-14 h-14 object-contain"
              />

              <div>
                <h1 className="text-3xl font-black tracking-widest text-red-500">
                  Fire Department New York
                </h1>
                <p className="text-sm text-zinc-400 tracking-[0.3em]">
                  ER:LC ROLEPLAY DIVISION
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-zinc-300">
            <a href="#home" className="hover:text-red-400 transition">Home</a>
            <a href="#staff" className="hover:text-red-400 transition">Command</a>
            <a href="#battalions" className="hover:text-red-400 transition">Battalions</a>
            <a href="#radio" className="hover:text-red-400 transition">Radio SOP</a>
            <a href="#ems" className="hover:text-red-400 transition">EMS</a>
            <a href="#sops" className="hover:text-red-400 transition">SOP Library</a>
            <a href="#status" className="hover:text-red-400 transition">Unit Status</a>
          </div>
        </nav>

        <section
          id="home"
          className="relative px-8 py-24 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="inline-flex items-center gap-2 border border-red-700 bg-red-950/40 px-4 py-2 rounded-full text-sm text-red-300 mb-6">
              🔥 ACTIVE OPERATIONS PORTAL
            </div>

            <h2 className="text-6xl font-black leading-tight tracking-tight">
              New York Style Fire Command
              <span className="block text-red-500">
                Emergency Response: Liberty County
              </span>
            </h2>

            <p className="mt-6 text-zinc-400 text-lg leading-8 max-w-xl">
              Professional fireground operations, EMS coordination, incident command,
              radio discipline, and battalion structure built for immersive ER:LC roleplay.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <a
                href="#sops"
                className="bg-red-700 hover:bg-red-600 transition px-6 py-4 rounded-xl font-bold shadow-[0_0_25px_rgba(255,0,0,0.35)] inline-block"
              >
                View SOP Library
              </a>

              <a
                href="#status"
                className="border border-zinc-700 hover:border-red-500 px-6 py-4 rounded-xl font-bold transition inline-block"
              >
                Unit Status Board
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-red-600 blur-3xl opacity-20 rounded-full" />

            <div className="relative rounded-3xl border border-red-900 overflow-hidden shadow-[0_0_60px_rgba(255,0,0,0.15)] bg-zinc-950">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
                alt="FDNY"
                className="h-[500px] w-full object-cover opacity-80"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/70 border border-red-900 rounded-2xl p-5 backdrop-blur">
                    <div className="text-red-400 text-sm uppercase tracking-widest">
                      Dispatch Status
                    </div>
                    <div className="text-2xl font-black mt-2">ACTIVE</div>
                  </div>

                  <div className="bg-black/70 border border-red-900 rounded-2xl p-5 backdrop-blur">
                    <div className="text-red-400 text-sm uppercase tracking-widest">
                      Units Available
                    </div>
                    <div className="text-2xl font-black mt-2">15</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-20 space-y-24">
        <section id="staff">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-red-500 tracking-[0.3em] uppercase text-sm">
                Executive Command
              </div>
              <h3 className="text-4xl font-black mt-2">Department Leadership</h3>
            </div>

            <div className="text-zinc-500 text-sm">FDNY Command Staff</div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commandStaff.map((staff, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-zinc-900 to-black border border-zinc-800 rounded-3xl p-6 hover:border-red-700 transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-700/20 border border-red-700 flex items-center justify-center text-3xl mb-5">
                  🛡️
                </div>

                <div className="text-red-400 uppercase text-xs tracking-[0.3em]">
                  {staff.rank}
                </div>

                <div className="text-2xl font-bold mt-3">{staff.name}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="battalions">
          <div className="mb-10">
            <div className="text-red-500 tracking-[0.3em] uppercase text-sm">
              Operational Divisions
            </div>
            <h3 className="text-4xl font-black mt-2">Battalion Structure</h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {battalions.map((battalion, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-700 blur-3xl opacity-10" />

                <div className="relative z-10">
                  <div className="text-red-400 uppercase tracking-[0.25em] text-sm">
                    FDNY Battalion
                  </div>

                  <h4 className="text-3xl font-black mt-3">{battalion.title}</h4>

                  <div className="mt-8 space-y-3 text-zinc-300">
                    <div>🚒 Apparatus: {battalion.apparatus}</div>
                    <div>🏢 Assigned Location: {battalion.bay}</div>
                    <div>📻 Operational Status: Available</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <div id="radio" className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
            <div className="text-red-500 uppercase tracking-[0.3em] text-sm">
              Communications
            </div>

            <h3 className="text-3xl font-black mt-3">Radio Usage Rules</h3>

            <div className="mt-8 space-y-5 text-zinc-300 leading-7">
              <div className="border-l-2 border-red-700 pl-4">
                When operating a vehicle, use apparatus callsigns.
              </div>

              <div className="border-l-2 border-red-700 pl-4">
                Off apparatus communications use rank callsigns.
              </div>

              <div className="border-l-2 border-red-700 pl-4">
                Battalion Chiefs and above maintain command priority.
              </div>

              <div className="border-l-2 border-red-700 pl-4">
                Do not mix apparatus and personnel identifiers.
              </div>
            </div>

            <div className="mt-10 bg-black rounded-2xl border border-red-900 p-5 font-mono text-sm space-y-3">
              {calls.map((call, index) => (
                <div key={index} className="text-green-400">
                  ▶ {call}
                </div>
              ))}
            </div>
          </div>

          <div id="ems" className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
            <div className="text-red-500 uppercase tracking-[0.3em] text-sm">
              Emergency Medical Services
            </div>

            <h3 className="text-3xl font-black mt-3">BLS Quick Reference</h3>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-black rounded-2xl border border-zinc-800 p-5">
                <div className="text-zinc-500 text-sm">Pulse</div>
                <div className="text-3xl font-black mt-2">60–100 BPM</div>
              </div>

              <div className="bg-black rounded-2xl border border-zinc-800 p-5">
                <div className="text-zinc-500 text-sm">Respiratory Rate</div>
                <div className="text-3xl font-black mt-2">12–20</div>
              </div>

              <div className="bg-black rounded-2xl border border-zinc-800 p-5">
                <div className="text-zinc-500 text-sm">SpO₂</div>
                <div className="text-3xl font-black mt-2">94–99%</div>
              </div>

              <div className="bg-black rounded-2xl border border-zinc-800 p-5">
                <div className="text-zinc-500 text-sm">Blood Pressure</div>
                <div className="text-3xl font-black mt-2">120/80</div>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-2xl border border-red-900 bg-red-950/20 text-zinc-300 leading-7">
              Scene safety is the first operational priority. Personnel must fully assess hazards before exiting apparatus.
            </div>
          </div>
        </section>

        <section id="sops">
  <div className="mb-10">
    <div className="text-red-500 tracking-[0.3em] uppercase text-sm">
      Operational Manuals
    </div>

    <h3 className="text-4xl font-black mt-2">Interactive SOP Library</h3>
  </div>

  <div className="space-y-8">

    <details className="group rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden">
      <summary className="cursor-pointer list-none p-6 flex items-center justify-between hover:bg-zinc-900 transition">
        <div>
          <div className="text-2xl font-black text-white">🚒 Helmet Policy</div>
          <div className="text-zinc-500 mt-2">FDNY helmet color assignments and authority structure.</div>
        </div>

        <div className="text-red-400 font-bold">OPEN</div>
      </summary>

      <div className="border-t border-zinc-800 p-8 text-zinc-300 leading-8 whitespace-pre-wrap">
🚒 FDNY HELMET POLICY 🚒
Emergency Response: Liberty County

🎯 Purpose
This policy establishes helmet color assignments for all Fire Department personnel to ensure clear identification of rank, division, and authority during operations.

🪖 Helmet Assignments

🧑‍🚒 Probationary Firefighter / Engineering
Helmet Color: Black

🚑 EMS Personnel
Helmet Color: Blue / No Helmet Authorized

🧪 Special Response Units (Fire Marshal / Hazmat)
Helmet Color: Green

👨‍🚒 Command Staff
Lieutenant → Yellow
Captain → Red

🏛️ Chief Officers
Battalion Chief → White
Assistant Chief → White
Deputy Chief → White
Chief → White

🏢 Executive Command
Deputy Commissioner → None
Commissioner → None

⚠️ Policy Notes
• Personnel must wear assigned helmet colors.
• Unauthorized helmet usage is prohibited.
• Special units maintain assigned colors unless directed by command.
• Violations may result in disciplinary action.
      </div>
    </details>

    <details className="group rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden">
      <summary className="cursor-pointer list-none p-6 flex items-center justify-between hover:bg-zinc-900 transition">
        <div>
          <div className="text-2xl font-black text-white">📻 Radio Usage SOP</div>
          <div className="text-zinc-500 mt-2">Official callsign structure and radio communications procedures.</div>
        </div>

        <div className="text-red-400 font-bold">OPEN</div>
      </summary>

      <div className="border-t border-zinc-800 p-8 text-zinc-300 leading-8 whitespace-pre-wrap">
🚒 FDNY CALLSIGN & RADIO POLICY 🚒
Emergency Response: Liberty County

🎯 Callsign Structure Format
All personnel use the following format:
[RANK PREFIX]-[NUMBER]

Examples:
FF-03
LT-02
BC-01

🧑‍🚒 FIRE SUPPRESSION CALLSIGNS
PB-01 to PB-10 → Probationary Firefighter
RK-01 to RK-10 → Rookie Firefighter
FF-01 to FF-20 → Firefighter
SF-01 to SF-10 → Senior Firefighter
EN-01 to EN-10 → Engineer
VF-01 to VF-10 → Volunteer Firefighter

🚑 EMS CALLSIGNS
PE-01 to PE-10 → Probationary EMS
EMT-01 to EMT-15 → EMT
PM-01 to PM-10 → Paramedic

👨‍🚒 OFFICERS
LT-01 to LT-10 → Lieutenant
CPT-01 to CPT-10 → Captain
BC-01 to BC-05 → Battalion Chief

🏛️ CHIEF & COMMAND
AC-01 to AC-03 → Assistant Chief
DC-01 to DC-03 → Deputy Chief
CH-01 → Chief

🏢 EXECUTIVE
DCOM-01 → Deputy Commissioner
COM-01 → Commissioner

🚒 APPARATUS CALLSIGNS
Engine → E1 / E2
Ladder → L1 / L2
Rescue → R1 / R2
Tanker → T1 / T2
Ambulance → A1-A4
Supervisor Vehicle → C1
      </div>
    </details>

    <details className="group rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden">
      <summary className="cursor-pointer list-none p-6 flex items-center justify-between hover:bg-zinc-900 transition">
        <div>
          <div className="text-2xl font-black text-white">🚑 EMS Guidelines</div>
          <div className="text-zinc-500 mt-2">BLS references, vitals, scene safety, and EMS benchmarks.</div>
        </div>

        <div className="text-red-400 font-bold">OPEN</div>
      </summary>

      <div className="border-t border-zinc-800 p-8 text-zinc-300 leading-8 whitespace-pre-wrap">
Basic Life Support (BLS)

Pulse: 60–100 BPM
Respiratory Rate: 12–20
SpO₂: 94%–99%
Blood Pressure: 120/80

Scene ABCs:
A → Airway
B → Breathing
C → Circulation

EMS Time Benchmarks:
• Patient contact ≤ 60 seconds
• Primary assessment ≤ 2 minutes
• Initial treatment ≤ 5 minutes
• Transport decision ≤ 10 minutes

Cardiac Arrest:
• CPR initiated ≤ 30 seconds
• AED applied ≤ 2 minutes
• First shock ≤ 3 minutes

Stroke / Chest Pain / Trauma:
Rapid transport and continuous reassessment required.

Unsafe scenes require law enforcement clearance before entry.
      </div>
    </details>

    <details className="group rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden">
      <summary className="cursor-pointer list-none p-6 flex items-center justify-between hover:bg-zinc-900 transition">
        <div>
          <div className="text-2xl font-black text-white">🔥 Fireground Benchmarks</div>
          <div className="text-zinc-500 mt-2">Operational timing standards and fireground procedures.</div>
        </div>

        <div className="text-red-400 font-bold">OPEN</div>
      </summary>

      <div className="border-t border-zinc-800 p-8 text-zinc-300 leading-8 whitespace-pre-wrap">
🚒 Fire Department Operational Benchmarks

⏱️ General Benchmarks
• Apparatus positioning ≤ 1 minute
• Establish command ≤ 1 minute
• Initial size-up ≤ 2 minutes
• Water supply secured ≤ 5 minutes

🔥 Structure Fires
• First attack line ≤ 3–5 minutes
• Primary search ≤ 4 minutes
• Ventilation ≤ 5–8 minutes
• Knockdown target ≤ 10–15 minutes

🚗 Vehicle Fires
• Hoseline deployed ≤ 2–3 minutes
• Fire knockdown ≤ 5 minutes

🚧 MVC Operations
• Vehicle stabilization ≤ 3 minutes
• Patient access ≤ 5 minutes
• Extrication target ≤ 10–20 minutes

☣️ Hazmat Incidents
• Isolation zones ≤ 3 minutes
• Hazard identification ≤ 5 minutes

🌲 Brush Fires
• Anchor point ≤ 5 minutes
• Forward progress stopped ≤ 20–30 minutes

📋 Post Incident
• Accountability check ≤ 5 minutes
• Equipment rehab ≤ 30–60 minutes
      </div>
    </details>

  </div>
</section>

        <section id="status">
          <div className="mb-10">
            <div className="text-red-500 tracking-[0.3em] uppercase text-sm">
              Live Operations
            </div>

            <h3 className="text-4xl font-black mt-2">Unit Status System</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {unitStatuses.map((unit, index) => (
              <div
                key={index}
                className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 hover:border-red-700 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-zinc-500 uppercase tracking-[0.2em] text-xs">
                      FDNY Unit
                    </div>

                    <div className="text-2xl font-black mt-2">{unit[0]}</div>
                  </div>

                  <div className="px-4 py-2 rounded-full bg-red-950 border border-red-700 text-red-300 text-sm whitespace-nowrap">
                    {unit[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="rounded-[2rem] border border-red-900 bg-gradient-to-r from-red-950 to-black p-10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,red,transparent_70%)]" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <div className="text-red-400 uppercase tracking-[0.3em] text-sm">
                  FDNY Operations
                </div>

                <h3 className="text-5xl font-black mt-4 leading-tight">
                  Prepared for the next alarm.
                </h3>
              </div>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="#status"
                  className="bg-red-700 hover:bg-red-600 px-6 py-4 rounded-2xl font-bold transition shadow-[0_0_25px_rgba(255,0,0,0.35)]"
                >
                  Open Unit Status
                </a>

                <a
                  href="#sops"
                  className="border border-zinc-600 hover:border-red-500 px-6 py-4 rounded-2xl font-bold transition"
                >
                  View SOPs
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-10 px-8 text-zinc-500 text-sm flex flex-col md:flex-row justify-between gap-4">
        <div>FDNY ER:LC Roleplay Division • Operational Department Portal</div>
        <div>Built for immersive fire command operations 🚨</div>
      </footer>
    </div>
  );
}
