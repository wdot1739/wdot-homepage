export default function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-12" style={{ background: "#070b16" }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-white">
              <span className="text-blue-400">W</span>DOT
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              디지털 혁신을 이끄는 파트너
              <br />
              웹 앱 솔루션 전문 개발사
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-300 uppercase tracking-wider">
              솔루션
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>ERP 시스템</li>
              <li>이커머스 플랫폼</li>
              <li>CRM 솔루션</li>
              <li>AI/ML 솔루션</li>
              <li>클라우드 마이그레이션</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-300 uppercase tracking-wider">
              회사
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>회사 소개</li>
              <li>개발 프로세스</li>
              <li>기술 스택</li>
              <li>채용</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-300 uppercase tracking-wider">
              연락처
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>contact@wdot.co.kr</li>
              <li>02-1234-5678</li>
              <li>서울특별시 강남구 테헤란로 123</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} WDOT (더블유닷). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
