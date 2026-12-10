import Image from "next/image";
import Link from "next/link";

export function LoginForm() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0B1C30] antialiased">
      <header className="w-full border-b border-[#E2E8F0] bg-white py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 md:px-10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl text-[#2563EB]">school</span>
            <span className="text-lg font-bold text-[#2563EB] md:text-2xl">Việc học của tôi</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#64748B]">
            <span className="material-symbols-outlined text-base">lock</span>
            <span>Môi trường học tập cá nhân</span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-4 md:p-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm md:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-[#E2E8F0] bg-[#EEF4FF] p-6 md:col-span-5 md:border-b-0 md:border-r md:p-10">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-[#2563EB]">
                <span className="material-symbols-outlined text-sm">menu_book</span>
                <span>Không gian tĩnh tâm &amp; tự học</span>
              </div>

              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-[#0F172A] md:text-[28px]">
                Việc học của tôi
              </h1>

              <p className="text-base leading-relaxed text-[#475569]">
                Nơi ghi chép bài vở, chuẩn bị tài liệu và đồng hành cùng bạn trên từng bước tiến bộ học tập mỗi ngày.
              </p>
            </div>

            <div className="my-8 flex justify-center">
              <div className="w-full max-w-[280px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
                <Image
                  src="/images/study-scene.svg"
                  alt="Minh họa không gian học tập tĩnh tâm"
                  width={400}
                  height={320}
                  className="h-[220px] w-full object-cover"
                  priority
                />
              </div>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white/80 p-4">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-[#2563EB]">format_quote</span>
                <div>
                  <p className="text-sm font-medium italic text-[#0F172A]">
                    “Mỗi ngày tích lũy một chút kiến thức.”
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Kiên trì từng bước nhỏ tạo nên kết quả lớn.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center bg-white p-6 md:col-span-7 md:p-12">
            <div className="w-full max-w-md">
              <div className="mb-6">
                <h2 className="text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Đăng nhập tài khoản
                </h2>
                <p className="mt-2 text-base text-[#475569]">
                  Nhập thông tin xác thực để bắt đầu phiên học tập của bạn.
                </p>
              </div>

              <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2]/60 p-4" role="alert">
                <span className="material-symbols-outlined mt-0.5 text-[#DC2626]">error</span>
                <div className="flex-1">
                  <p className="font-semibold text-[#B91C1C]">Đăng nhập không thành công</p>
                  <p className="mt-1 text-sm text-[#7F1D1D]">
                    Thông tin đăng nhập không hợp lệ, vui lòng kiểm tra lại Email và Mật khẩu.
                  </p>
                </div>
                <button type="button" className="text-[#64748B] hover:text-[#0F172A]" aria-label="Đóng cảnh báo">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form className="space-y-4">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#0F172A]">
                    Email học tập
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]">
                      mail
                    </span>
                    <input
                      id="email"
                      type="email"
                      defaultValue="hocsinh.nguyenvana@truonghoc.edu.vn"
                      required
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-3 pl-10 pr-4 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-4 focus:ring-[#DBEAFE]"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm font-semibold text-[#0F172A]">
                      Mật khẩu
                    </label>
                    <a href="#" className="text-sm font-medium text-[#2563EB] hover:underline">
                      Quên mật khẩu?
                    </a>
                  </div>

                  <div className="relative">
                    <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]">
                      key
                    </span>
                    <input
                      id="password"
                      type="password"
                      defaultValue="123456"
                      required
                      className="w-full rounded-lg border border-[#FCA5A5] bg-[#F8FAFC] py-3 pl-10 pr-10 text-base text-[#0F172A] focus:border-[#DC2626] focus:outline-none focus:ring-4 focus:ring-[#FECACA]"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#64748B] hover:text-[#0F172A]"
                      aria-label="Hiện mật khẩu"
                    >
                      <span className="material-symbols-outlined text-lg">visibility</span>
                    </button>
                  </div>

                  <p className="mt-2 flex items-center gap-1 text-sm text-[#DC2626]">
                    <span className="material-symbols-outlined text-sm">warning</span>
                    <span>Mật khẩu vừa nhập chưa chính xác.</span>
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex cursor-pointer items-center gap-2 select-none text-sm text-[#475569]">
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]" />
                    <span>Ghi nhớ đăng nhập trên thiết bị này</span>
                  </label>
                </div>

                <div className="pt-2">
                  <Link href="/tasks">
                    <button
                      type="button"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.99]"
                    >
                      <span>Đăng nhập</span>
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                  </Link>
                </div>

                <div className="pt-1 text-center">
                  <Link href="/tasks" className="text-sm font-medium text-[#2563EB] hover:underline">
                    Xem giao diện công việc
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
