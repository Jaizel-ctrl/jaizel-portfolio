import React from 'react';

function WindowChrome({ label, badge }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.06] bg-[#0B120D]/90">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#5CE65C]/80" />
        <span className="w-2 h-2 rounded-full bg-white/20" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="ml-1.5 text-[9px] font-semibold tracking-wider uppercase text-white/60 truncate">
          {label}
        </span>
      </div>
      {badge && (
        <span className="px-2 py-0.5 rounded-full bg-[#5CE65C]/15 border border-[#5CE65C]/30 text-[8px] font-semibold text-[#5CE65C] tracking-wide uppercase group-hover:opacity-0 group-focus-within:opacity-0 transition-opacity duration-200">
          {badge}
        </span>
      )}
    </div>
  );
}

function PayrollSchematic() {
  return (
    <div className="w-full h-full flex flex-col bg-[#080D09] select-none" aria-hidden="true">
      <WindowChrome label="URS Payroll • Biometric" badge="Synced" />
      <div className="flex-1 p-3 grid grid-cols-12 gap-2.5 items-stretch">
        {/* Biometric Scanner Card */}
        <div className="col-span-5 rounded-xl border border-[#5CE65C]/25 bg-[#0E1811] p-2.5 flex flex-col items-center justify-between">
          <span className="text-[8px] uppercase tracking-wider text-white/55 font-medium">
            Biometric ID
          </span>
          <div className="relative w-12 h-12 rounded-xl border border-[#5CE65C]/40 bg-[#070B08] flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
              <path
                d="M12 20c0-4.4 3.6-8 8-8s8 3.6 8 8"
                stroke="#5CE65C"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M15.5 20c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5v5"
                stroke="#5CE65C"
                strokeOpacity="0.8"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M12 24.5v-4.5M28 20v3.5M20 20v7.5"
                stroke="#5CE65C"
                strokeOpacity="0.55"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-x-1.5 top-1/2 h-[1.5px] bg-[#5CE65C] shadow-[0_0_8px_#5CE65C]" />
          </div>
          <div className="w-full rounded-md bg-[#5CE65C]/12 border border-[#5CE65C]/25 py-0.5 text-center text-[8px] font-semibold text-[#5CE65C]">
            TIME LOG OK
          </div>
        </div>

        {/* HR & Accounting Payroll Matrix */}
        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg border border-white/[0.06] bg-[#111813] p-2">
              <p className="text-[7px] uppercase tracking-wider text-white/45">HR Queue</p>
              <div className="mt-1 h-1.5 w-10 rounded-full bg-[#5CE65C]" />
              <div className="mt-1 h-1 w-7 rounded-full bg-white/15" />
            </div>
            <div className="rounded-lg border border-white/[0.06] bg-[#111813] p-2">
              <p className="text-[7px] uppercase tracking-wider text-white/45">Accounting</p>
              <div className="mt-1 h-1.5 w-9 rounded-full bg-[#5CE65C]/75" />
              <div className="mt-1 h-1 w-8 rounded-full bg-white/15" />
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#111813] p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] text-white/60">
              <span>Payroll Ledger</span>
              <span className="text-[#5CE65C] font-semibold">PostgreSQL</span>
            </div>
            <div className="space-y-1.5 my-auto pt-1">
              {[78, 92, 64].map((w, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-[#5CE65C]/40 border border-[#5CE65C]/60" />
                  <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#166534] to-[#5CE65C]"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UrsaChatSchematic() {
  return (
    <div className="w-full h-full flex flex-col bg-[#080D09] select-none" aria-hidden="true">
      <WindowChrome label="URSAChat • Campus Match" badge="Live" />
      <div className="flex-1 p-3 flex flex-col justify-between gap-2">
        {/* Student Matching Nodes */}
        <div className="rounded-xl border border-white/[0.06] bg-[#101812] px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#166534]/70 border border-[#5CE65C]/60 flex items-center justify-center text-[8px] font-bold text-white">
              S1
            </span>
            <span className="text-[8px] text-white/65">Student A</span>
          </div>

          <div className="flex items-center gap-1 flex-1 mx-2">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#5CE65C]/30 via-[#5CE65C] to-[#5CE65C]/30" />
            <span className="px-1.5 py-0.5 rounded-full bg-[#5CE65C]/15 border border-[#5CE65C]/40 text-[7px] font-semibold text-[#5CE65C]">
              MATCHED
            </span>
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#5CE65C]/30 via-[#5CE65C] to-[#5CE65C]/30" />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[8px] text-white/65">Student B</span>
            <span className="w-6 h-6 rounded-full bg-[#5CE65C]/20 border border-[#5CE65C] flex items-center justify-center text-[8px] font-bold text-[#5CE65C]">
              S2
            </span>
          </div>
        </div>

        {/* Real-time Chat Bubbles */}
        <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#0D140F] p-2.5 flex flex-col justify-between">
          <div className="space-y-1.5 my-auto">
            <div className="max-w-[72%] rounded-xl rounded-tl-sm bg-[#162119] border border-white/[0.06] px-2.5 py-1.5">
              <div className="h-1.5 w-24 rounded-full bg-white/45" />
            </div>
            <div className="ml-auto max-w-[68%] rounded-xl rounded-tr-sm bg-[#5CE65C] px-2.5 py-1.5">
              <div className="h-1.5 w-20 rounded-full bg-[#070B08]/75" />
            </div>
            <div className="max-w-[54%] rounded-xl rounded-tl-sm bg-[#162119] border border-white/[0.06] px-2.5 py-1.5 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#5CE65C]" />
              <span className="w-1 h-1 rounded-full bg-[#5CE65C]/70" />
              <span className="w-1 h-1 rounded-full bg-[#5CE65C]/40" />
            </div>
          </div>

          <div className="mt-1.5 pt-1.5 border-t border-white/[0.05] flex items-center justify-between text-[7.5px] text-white/50">
            <span>Node.js + Firebase Realtime</span>
            <span className="text-[#5CE65C]">● Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DcFiberSchematic() {
  return (
    <div className="w-full h-full flex flex-col bg-[#080D09] select-none" aria-hidden="true">
      <WindowChrome label="DC Fiber • ISP Console" badge="MySQL" />
      <div className="flex-1 p-3 flex flex-col justify-between gap-2">
        {/* Top Metrics */}
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'Accounts', width: 'w-8' },
            { label: 'Plans', width: 'w-6' },
            { label: 'Billing', width: 'w-9' },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-lg border border-white/[0.06] bg-[#111813] p-2"
            >
              <p className="text-[7px] uppercase tracking-wider text-white/45">
                {tile.label}
              </p>
              <div className={`mt-1.5 h-1.5 ${tile.width} rounded-full bg-[#5CE65C]`} />
            </div>
          ))}
        </div>

        {/* Subscriber & Billing Rows */}
        <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#101712] p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8px] text-white/55 pb-1 border-b border-white/[0.05]">
            <span>Subscriber Records</span>
            <span className="text-[#5CE65C] font-medium">PHP / MySQL</span>
          </div>

          <div className="space-y-1.5 my-auto pt-1">
            {[
              { plan: 'Fiber 100', status: 'PAID' },
              { plan: 'Fiber 200', status: 'ACTIVE' },
              { plan: 'Fiber 150', status: 'PAID' },
            ].map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-md bg-[#080D09] border border-white/[0.05] px-2 py-1"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5CE65C]" />
                  <span className="text-[8px] text-white/75 font-medium">{row.plan}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-[#5CE65C]/15 text-[7px] font-semibold text-[#5CE65C]">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AmbagPaySchematic() {
  return (
    <div className="w-full h-full flex flex-col bg-[#080D09] select-none" aria-hidden="true">
      <WindowChrome label="AmbagPay • BNB Chain" badge="AI Verified" />
      <div className="flex-1 p-3 grid grid-cols-12 gap-2.5 items-stretch">
        {/* AI Receipt Verification */}
        <div className="col-span-5 rounded-xl border border-[#5CE65C]/30 bg-[#0E1811] p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[7.5px] font-semibold uppercase tracking-wider text-[#5CE65C]">
              Gemini AI
            </span>
            <span className="w-3.5 h-3.5 rounded-full bg-[#5CE65C] text-[#070B08] flex items-center justify-center text-[8px] font-black">
              ✓
            </span>
          </div>

          <div className="rounded-lg border border-white/[0.05] bg-[#080D09]/70 p-2 space-y-1.5 my-auto">
            <div className="flex items-center justify-between text-[7px] text-white/55">
              <span>Receipt Scan</span>
              <span className="text-[#5CE65C] font-semibold">99%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/20" />
            <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-[#5CE65C]/70" />
          </div>

          <div className="rounded-md bg-[#5CE65C]/15 border border-[#5CE65C]/30 py-0.5 px-1.5 text-center text-[7px] font-semibold text-[#5CE65C]">
            NO DUPLICATE
          </div>
        </div>

        {/* Smart Contract & Public Ledger */}
        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="rounded-xl border border-white/[0.06] bg-[#111813] p-2">
            <div className="flex items-center justify-between text-[7.5px] text-white/60">
              <span>Approval Workflow</span>
              <span className="text-[#5CE65C]">Solidity</span>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {['Submit', 'Verify', 'Ledger'].map((step, i) => (
                <React.Fragment key={step}>
                  <span className="px-1.5 py-0.5 rounded bg-[#5CE65C]/15 border border-[#5CE65C]/30 text-[7px] text-[#5CE65C] font-medium">
                    {step}
                  </span>
                  {i < 2 && <span className="h-[1px] flex-1 bg-[#5CE65C]/40" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#111813] p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[7.5px] text-white/55">
              <span>Public Ledger</span>
              <span className="text-[#5CE65C] font-mono">0x7A...4E</span>
            </div>
            <div className="space-y-1 my-auto pt-1">
              <div className="flex items-center justify-between text-[7px] text-white/65 bg-[#080D09] rounded px-1.5 py-1 border border-white/[0.05]">
                <span>Budget Guard</span>
                <span className="text-[#5CE65C] font-semibold">ENFORCED</span>
              </div>
              <div className="flex items-center justify-between text-[7px] text-white/65 bg-[#080D09] rounded px-1.5 py-1 border border-white/[0.05]">
                <span>Embedded Wallet</span>
                <span className="text-[#5CE65C] font-semibold">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ number }) {
  switch (number) {
    case '01':
      return <PayrollSchematic />;
    case '02':
      return <UrsaChatSchematic />;
    case '03':
      return <DcFiberSchematic />;
    case '04':
      return <AmbagPaySchematic />;
    default:
      return <PayrollSchematic />;
  }
}
