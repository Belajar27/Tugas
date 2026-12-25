import { GOVERNANCE_COMMITTEES, TRANSPARENCY_POLICIES } from '../lib/placeholderData';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

const GCG_PRINCIPLES = [
  { code: '01', name: 'Transparansi', desc: 'Keterbukaan dalam penyampaian informasi yang material dan relevan kepada pemangku kepentingan.' },
  { code: '02', name: 'Akuntabilitas', desc: 'Kejelasan fungsi, pelaksanaan, dan pertanggungjawaban organ perusahaan.' },
  { code: '03', name: 'Tanggung Jawab', desc: 'Kepatuhan terhadap peraturan perundang-undangan serta tanggung jawab sosial dan lingkungan.' },
  { code: '04', name: 'Independensi', desc: 'Pengelolaan perusahaan secara profesional tanpa benturan kepentingan.' },
  { code: '05', name: 'Kewajaran', desc: 'Perlakuan yang adil dan setara dalam memenuhi hak pemangku kepentingan.' },
] as const;

export function GovernancePage() {
  return (
    <div>
      <PageHeader
        breadcrumbLabel="Tata Kelola"
        title="Tata Kelola Perusahaan"
        description="Kerangka penerapan Good Corporate Governance (GCG), susunan organ pengawasan dan pengelolaan, serta kebijakan transparansi."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-20">
        <PlaceholderNotice message="Nama pengurus, susunan komite, serta status kebijakan di bawah ini merupakan templat placeholder dan belum mencerminkan data resmi perusahaan." />

        {/* GCG Principles */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46] mb-8">
            Prinsip Tata Kelola Perusahaan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {GCG_PRINCIPLES.map((item) => (
              <div key={item.code} className="pt-5 border-t border-slate-200">
                <p className="text-xs font-mono text-[#0866D9] tabular-nums mb-2">{item.code}</p>
                <h3 className="text-base font-bold text-[#0B1F46]">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Board of Commissioners & Directors */}
        <section className="space-y-14">
          {GOVERNANCE_COMMITTEES.map((group) => (
            <div key={group.title}>
              <div className="mb-8">
                <p className="text-xs font-semibold text-[#0866D9] mb-1">{group.subtitle}</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">{group.title}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.members.map((member) => (
                  <div
                    key={member.role}
                    className="p-6 rounded-xl bg-[#F3F7FC] border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#0866D9]">{member.role}</p>
                      <h3 className="mt-2 text-lg font-bold text-[#0B1F46]">{member.name}</h3>
                    </div>
                    <p className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-slate-500">
                      {member.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Transparency & Policies */}
        <section>
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
              Transparansi & Kebijakan Perusahaan
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Daftar kerangka dokumen kebijakan yang dapat ditautkan ke berkas PDF resmi setelah
              proses pengesahan dan verifikasi selesai.
            </p>
          </div>

          <div className="border-t border-slate-200">
            {TRANSPARENCY_POLICIES.map((policy) => (
              <div
                key={policy.code}
                className="py-6 border-b border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
              >
                <div className="lg:col-span-1 text-xs font-mono text-[#0866D9] tabular-nums pt-1">
                  {policy.code}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-base font-bold text-[#0B1F46]">{policy.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{policy.status}</p>
                </div>
                <div className="lg:col-span-7 text-sm text-slate-600 leading-relaxed">
                  {policy.description}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
