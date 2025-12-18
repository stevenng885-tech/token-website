const stats = [
  { label: "Soft cap", value: "$1.5M" },
  { label: "Cung bán", value: "120,000,000 LUCK" },
  { label: "Giá pre-sale", value: "$0.012 / LUCK" },
  { label: "Thưởng xổ số", value: "2% mỗi kỳ quay" },
];

const steps = [
  {
    title: "Mua vé sớm",
    detail: "Gắn ví, chọn số lượng token và nhận mã vé dự thưởng tức thì.",
  },
  {
    title: "Tham gia quay",
    detail: "Mỗi 6 giờ, hợp đồng quay số on-chain để chọn ví thắng thưởng.",
  },
  {
    title: "Nhận thưởng",
    detail: "Ví trúng nhận airdrop và boost APY staking, công khai minh bạch.",
  },
];

const roadmap = [
  {
    phase: "Q1",
    title: "Khởi động & Audit",
    detail: "Audit hợp đồng, ra mắt landing, kênh cộng đồng và campaign whitelist.",
  },
  {
    phase: "Q2",
    title: "Pre-sale & Quay thử",
    detail: "Pre-sale nhiều vòng, demo quay số on-chain và bảng công khai vé.",
  },
  {
    phase: "Q3",
    title: "Niêm yết & Staking",
    detail: "List CEX/DEX, mở staking chia thưởng jackpot theo số lượng LUCK nắm giữ.",
  },
  {
    phase: "Q4",
    title: "Mở rộng hệ sinh thái",
    detail: "Ra mắt vé NFT, đối tác xổ số truyền thống, tích hợp mobile wallet.",
  },
];

const faqs = [
  {
    question: "Tiền pre-sale dùng để làm gì?",
    answer:
      "70% cung thanh khoản, 20% marketing và phần thưởng, 10% vận hành và audit bảo mật.",
  },
  {
    question: "Quay số minh bạch ra sao?",
    answer:
      "Hợp đồng sử dụng VRF để lấy số ngẫu nhiên, kết quả hiển thị công khai kèm hash giao dịch.",
  },
  {
    question: "Khi nào claim token?",
    answer:
      "Claim mở ngay sau khi hoàn tất pre-sale và khóa thanh khoản. Lịch vesting hiển thị trước khi mua.",
  },
];

export default function Home() {
  const progress = 68;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-amber-500/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-orange-500/25 blur-3xl" />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-14 px-6 py-10">
        <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 shadow-lg shadow-black/40 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 font-bold">
              LD
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber-200">LuckyDraw</p>
              <p className="text-lg font-semibold text-white">Token Lottery Pre-sale</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge-sheen rounded-full px-3 py-1 text-xs uppercase tracking-wide text-amber-100">
              Trực tiếp on-chain
            </span>
            <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-100">
              Mở ví ngay
            </button>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="inline-flex max-w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-wide text-amber-200 shadow">
              Ve so blockchain \u2022 Jackpots hàng giờ
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Bán pre-sale LUCK <span className="text-amber-300">mở khóa vé xổ số</span> với thưởng tự động
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              Sở hữu LUCK sớm để nhận vé quay số định kỳ, thưởng tích lũy và airdrop. Minh bạch, công khai, mọi kỳ quay đều truy vết được.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-xl shadow-orange-500/30 transition hover:-translate-y-1">
                Mua token ngay
              </button>
              <button className="rounded-full border border-white/15 px-5 py-3 text-base font-semibold text-white transition hover:-translate-y-1 hover:border-amber-300">
                Xem whitepaper
              </button>
              <span className="text-sm text-amber-100">Kết thúc vòng 1 sau 02d 11h 08m</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((item) => (
                <div key={item.label} className="glass rounded-xl p-4">
                  <p className="text-sm uppercase tracking-wide text-amber-200">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass relative overflow-hidden rounded-2xl p-6">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Pre-sale đang mở</p>
                  <p className="mt-2 text-3xl font-semibold text-white">Vòng 1 \u2022 Vé vàng</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-100">BNB Chain</span>
              </div>

              <div className="mt-6 grid gap-3 rounded-xl bg-white/5 p-4 text-sm text-slate-100">
                <div className="flex items-center justify-between">
                  <span>Giá hiện tại</span>
                  <strong className="text-lg text-amber-200">$0.012</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Giá vòng kế tiếp</span>
                  <span className="text-amber-100">$0.014</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Hạn mức mua</span>
                  <span>Min 50 USDT \u2022 Max 5,000 USDT</span>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm text-slate-100">
                  <span>Tiến độ bán</span>
                  <span>{progress}%</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-red-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 flex justify-between text-xs text-amber-100">
                  <span>82,000,000 LUCK đã bán</span>
                  <span>38,000,000 LUCK còn lại</span>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5">
                  Mua bằng USDT
                </button>
                <button className="rounded-xl border border-white/15 px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-amber-200">
                  Mua bằng BNB
                </button>
              </div>

              <div className="mt-5 flex items-center gap-3 text-sm text-amber-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Hợp đồng đã audit \u2022 Quay số thử nghiệm thành công 1,200+ ví
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <div key={step.title} className="glass flex h-full flex-col gap-3 rounded-2xl p-6">
              <div className="flex items-center gap-3 text-amber-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-base font-semibold">
                  {idx + 1}
                </span>
                <p className="text-sm uppercase tracking-[0.18em]">Quy trình</p>
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="text-sm text-slate-200">{step.detail}</p>
            </div>
          ))}
        </section>

        <section className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Lộ trình</p>
              <h2 className="text-2xl font-semibold text-white">Roadmap LuckyDraw 2025</h2>
            </div>
            <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-amber-200">
              Tải deck chi tiết
            </button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {roadmap.map((item) => (
              <div key={item.phase} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-inner shadow-black/30">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-200">{item.phase}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-200">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1 glass rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Lợi ích nắm giữ</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Tokenomics chuẩn cho xổ số</h2>
            <p className="mt-3 text-sm text-slate-200">
              2% phí giao dịch chảy vào jackpot, 3% vào quỹ thưởng staking. Anti-rug: khóa thanh khoản, audit code, dashboard minh bạch.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-amber-100">
              <li>\u2022 45% Pre-sale \u2022 25% thanh khoản</li>
              <li>\u2022 20% thưởng cộng đồng \u2022 10% vận hành</li>
            </ul>
          </div>
          <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">{faq.question}</p>
                <p className="mt-2 text-sm text-slate-200">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-orange-400/5 to-red-500/10" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Sẵn sàng mua?</p>
              <h3 className="text-2xl font-semibold text-white">Giao dịch an toàn, thưởng quay tự động</h3>
              <p className="text-sm text-slate-200">Kết nối ví, mua LUCK, nhận vé. Mỗi giao dịch đều hiển thị hash và kiểm tra tức thì.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5">
                Mua LUCK ngay
              </button>
              <button className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-200">
                Xem hợp đồng
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
