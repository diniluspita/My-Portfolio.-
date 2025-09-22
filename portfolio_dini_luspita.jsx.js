import React from "react";

// Portfolio - Dini Luspita
// Single-file React component using Tailwind CSS classes.
// To preview quickly: drop into a React + Tailwind project (Vite or CRA with Tailwind configured),
// or use CodeSandbox and enable Tailwind.

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Dini Luspita, S.E.</h1>
            <p className="text-sm text-gray-500">Development Economics Graduate — Finance · Administration · Research</p>
          </div>
          <nav className="space-x-4 text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#experience" className="hover:underline">Experience</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* HERO */}
        <section className="grid md:grid-cols-3 gap-8 items-center mb-12">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-bold mb-3">Hi — I'm Dini</h2>
            <p className="text-lg text-gray-600 mb-6">
              Development Economics graduate from the University of Bengkulu passionate about finance, public
              administration, and research. Experienced with internships at regional planning agency, tax volunteering,
              and event liaison roles with Bank Indonesia.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:opacity-95"
              >
                Contact me
              </a>
              <a
                href="/resume.pdf"
                className="inline-block border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-48 h-48 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center shadow">
              {/* Placeholder avatar */}
              <span className="uppercase font-medium text-indigo-700">D L</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mb-10 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-semibold mb-4">About</h3>
          <p className="text-gray-700 leading-relaxed">
            Development Economics graduate (University of Bengkulu, 2021–2025) with a GPA of 3.75. Experienced in
            regional development data management, tax education and assistance, event coordination for VIP guests, and
            student organization financial management. Skilled with Microsoft Office, Google Workspace, Canva, Stata,
            SPSS, and SmartPLS.
          </p>

          <div className="mt-4 grid sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Education</p>
              <p className="font-medium">University of Bengkulu — S1 Development Economics</p>
              <p className="text-sm text-gray-500">2021–2025 · GPA: 3.75/4.00</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium">Bengkulu, Indonesia</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Core tools</p>
              <p className="font-medium">Microsoft Office · Stata · SPSS · SmartPLS · Canva</p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mb-10">
          <h3 className="text-2xl font-semibold mb-4">Experience</h3>

          <div className="space-y-4">
            <article className="bg-white p-5 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">Liaison Officer — Universitas Bengkulu x Bank Indonesia</h4>
                  <p className="text-sm text-gray-500">September 2024</p>
                </div>
                <p className="text-sm text-gray-500">Event coordination, VIP assistance, registration management</p>
              </div>
            </article>

            <article className="bg-white p-5 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">Tax Volunteer — KPP Pratama Bengkulu 1</h4>
                  <p className="text-sm text-gray-500">January 2024 – March 2024</p>
                </div>
                <p className="text-sm text-gray-500">Tax education, assisting taxpayers with Annual Tax Returns (SPT)</p>
              </div>
            </article>

            <article className="bg-white p-5 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">Intern — Bappeda Provinsi Bengkulu</h4>
                  <p className="text-sm text-gray-500">October 2024 – December 2024</p>
                </div>
                <p className="text-sm text-gray-500">Organized regional development data and supported timely reporting</p>
              </div>
            </article>
          </div>
        </section>

        {/* ORGANIZATIONS */}
        <section id="organizations" className="mb-10 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-semibold mb-4">Organizations & Volunteer</h3>
          <ul className="grid sm:grid-cols-2 gap-3 list-none">
            <li>Himpunan Mahasiswa Ekonomi Pembangunan — various roles</li>
            <li>UKM Kerohanian — Staff, 2021–2022</li>
            <li>Forum Komunikasi Studi Islam — Staff Kaderisasi</li>
            <li>UKM P3M — Treasury & secretariat roles</li>
            <li>Ilook Pedia — Copywriter / Kominfo</li>
            <li>Voluntary social work (BSM)</li>
          </ul>
        </section>

        {/* PROJECTS & ACHIEVEMENTS */}
        <section id="projects" className="mb-10">
          <h3 className="text-2xl font-semibold mb-4">Projects & Achievements</h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-lg shadow-sm">
              <h5 className="font-semibold">PPK Ormawa — Community Service Project</h5>
              <p className="text-sm text-gray-500">Managed IDR 36.2M funding, prepared proposals and financial reports.</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
              <h5 className="font-semibold">Study Program Accreditation Team</h5>
              <p className="text-sm text-gray-500">Prepared documents and supported external evaluation for program accreditation.</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
              <h5 className="font-semibold">Debate Competition — Project Coordinator</h5>
              <p className="text-sm text-gray-500">Led event planning and coordinated participants, judges, and logistics.</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm">
              <h5 className="font-semibold">Presented at international conferences</h5>
              <p className="text-sm text-gray-500">ICFBB, ICEBMR, ICOISSEE, BICEMBA — seminar presentations.</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mb-10 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-semibold mb-4">Skills & Tools</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <ul className="list-disc pl-5">
              <li>Microsoft Office & Google Workspace</li>
              <li>Canva (design & editing)</li>
              <li>Stata · SPSS · SmartPLS (data analysis)</li>
            </ul>
            <ul className="list-disc pl-5">
              <li>Public speaking & event coordination</li>
              <li>Financial reporting & budgeting</li>
              <li>Social media & outreach</li>
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mb-16 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-semibold mb-4">Contact</h3>
          <p className="text-gray-700 mb-3">Prefer to connect? Here are ways to reach me.</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">+62 857 6493 5155</p>

              <p className="text-sm text-gray-500 mt-3">Email</p>
              <p className="font-medium">diniluspita0101@gmail.com</p>

              <p className="text-sm text-gray-500 mt-3">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/dini-luspita"
                className="font-medium underline"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/dini-luspita
              </a>
            </div>

            <div>
              <p className="text-sm text-gray-500">Social</p>
              <ul className="list-disc pl-5">
                <li>
                  <a href="https://www.instagram.com/dini_lusvita" target="_blank" rel="noreferrer" className="underline">
                    instagram.com/dini_lusvita
                  </a>
                </li>
                <li>
                  <a href="https://www.tiktok.com/@diniluspita" target="_blank" rel="noreferrer" className="underline">
                    tiktok.com/@diniluspita
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <a href="mailto:diniluspita0101@gmail.com" className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg">
                  Email me
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-6">
        <div className="container mx-auto px-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Dini Luspita</div>
      </footer>
    </div>
  );
}
