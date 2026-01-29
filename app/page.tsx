'use client'
import { useState } from 'react'

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', type: 'bedrift' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // TODO: Send to backend
  }

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Nordic Team Solutions</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#tjenester" className="text-gray-600 hover:text-blue-900 transition">Tjenester</a>
              <a href="#bransjer" className="text-gray-600 hover:text-blue-900 transition">Bransjer</a>
              <a href="#om-oss" className="text-gray-600 hover:text-blue-900 transition">Om oss</a>
              <a href="#kontakt" className="text-gray-600 hover:text-blue-900 transition">Kontakt</a>
            </div>
            <a href="#kontakt" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition">
              Kontakt oss
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Vi finner de beste
                <span className="text-orange-400"> medarbeiderne</span> for din bedrift
              </h1>
              <p className="mt-6 text-xl text-blue-100">
                Profesjonell bemanning og rekruttering i Norge, Sverige og Finland. 
                Rask levering, kvalifiserte kandidater.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a href="#kontakt" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition text-center">
                  Jeg trenger medarbeidere
                </a>
                <a href="#jobbsoker" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg transition border border-white/30 text-center">
                  Jeg søker jobb
                </a>
              </div>
              <div className="mt-12 flex items-center space-x-8">
                <div>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-blue-200">Fornøyde kunder</div>
                </div>
                <div className="w-px h-12 bg-blue-700"></div>
                <div>
                  <div className="text-3xl font-bold text-white">2000+</div>
                  <div className="text-blue-200">Formidlede stillinger</div>
                </div>
                <div className="w-px h-12 bg-blue-700"></div>
                <div>
                  <div className="text-3xl font-bold text-white">3</div>
                  <div className="text-blue-200">Land</div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl transform rotate-3"></div>
                <div className="relative bg-white p-8 rounded-2xl shadow-2xl">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Rask respons</h3>
                    <p className="text-gray-600 mt-2">Vi kontakter deg innen 24 timer</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-gray-700">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>Kvalifiserte kandidater</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>Fleksibel bemanning</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>Personlig oppfølging</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="tjenester" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Våre tjenester</h2>
            <p className="mt-4 text-xl text-gray-600">Skreddersydde løsninger for ditt bemanningsbehov</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Bemanning */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Bemanning</h3>
              <p className="text-gray-600 mb-6">
                Fleksibel innleie av kvalifiserte medarbeidere. Kort- eller langsiktig, vi tilpasser oss ditt behov.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Rask levering</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Fleksible avtaler</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Vi tar arbeidsgiveransvaret</li>
              </ul>
            </div>

            {/* Rekruttering */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Rekruttering</h3>
              <p className="text-gray-600 mb-6">
                Vi finner den perfekte kandidaten til faste stillinger. Grundig screening og matching.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Grundig utvelgelse</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Referansesjekk</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Garanti på ansettelse</li>
              </ul>
            </div>

            {/* Outsourcing */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Prosjektteam</h3>
              <p className="text-gray-600 mb-6">
                Komplette team for større prosjekter. Vi leverer arbeidskraft med ledelse inkludert.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Nøkkelferdige løsninger</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Erfarne formenn</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> HMS-fokus</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="bransjer" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Bransjer vi betjener</h2>
            <p className="mt-4 text-xl text-gray-600">Erfaring fra mange sektorer</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: '🏗️', name: 'Bygg og anlegg' },
              { icon: '🚛', name: 'Transport og logistikk' },
              { icon: '🏭', name: 'Industri' },
              { icon: '🔧', name: 'Sveising og mekanikk' },
              { icon: '🏢', name: 'Lager' },
              { icon: '🧹', name: 'Renhold' },
            ].map((industry, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-xl text-center hover:bg-blue-50 hover:shadow-lg transition cursor-pointer">
                <div className="text-4xl mb-3">{industry.icon}</div>
                <div className="font-medium text-gray-900">{industry.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="om-oss" className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Hvorfor velge oss?</h2>
            <p className="mt-4 text-xl text-blue-200">Vi er din partner for vekst</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: 'Erfaring', desc: 'Mange års erfaring i skandinavisk arbeidsmarked', icon: '📊' },
              { title: 'Kvalitet', desc: 'Grundig screening av alle kandidater', icon: '✅' },
              { title: 'Hastighet', desc: 'Rask levering når du trenger det', icon: '⚡' },
              { title: 'Service', desc: 'Personlig oppfølging gjennom hele prosessen', icon: '🤝' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-blue-200">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Seekers Section */}
      <section id="jobbsoker" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Søker du jobb i Skandinavia?</h2>
              <p className="mt-6 text-xl text-gray-600">
                Vi hjelper deg med å finne den perfekte jobben i Norge, Sverige eller Finland. 
                Gode lønnsvilkår, sikker ansettelse og støtte hele veien.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Konkurransedyktig lønn',
                  'Hjelp med bolig og transport',
                  'Norsk/svensk arbeidskontrakt',
                  'Oppfølging på arbeidsplassen',
                  'Mulighet for fast ansettelse',
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <svg className="w-6 h-6 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="mt-8 inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition">
                Send oss din CV
              </a>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Populære stillinger</h3>
              <div className="space-y-4">
                {[
                  { title: 'Tømrer', location: 'Oslo, Norge', salary: '250-350 NOK/t' },
                  { title: 'Sveiser', location: 'Stavanger, Norge', salary: '280-380 NOK/t' },
                  { title: 'Elektriker', location: 'Stockholm, Sverige', salary: '220-320 SEK/t' },
                  { title: 'Lagermedarbeider', location: 'Göteborg, Sverige', salary: '180-220 SEK/t' },
                ].map((job, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition cursor-pointer">
                    <div>
                      <div className="font-semibold text-gray-900">{job.title}</div>
                      <div className="text-sm text-gray-600">{job.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">{job.salary}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Kontakt oss</h2>
              <p className="mt-6 text-xl text-gray-600">
                Har du spørsmål eller vil vite mer? Ta kontakt med oss i dag. 
                Vi svarer innen 24 timer.
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Telefon</div>
                    <div className="text-gray-600">+47 XXX XX XXX</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">E-post</div>
                    <div className="text-gray-600">kontakt@nordicteamsolutions.no</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Adresse</div>
                    <div className="text-gray-600">Oslo, Norge</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Takk for din henvendelse!</h3>
                  <p className="text-gray-600">Vi kontakter deg innen 24 timer.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jeg er</label>
                    <div className="flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setFormData({...formData, type: 'bedrift'})}
                        className={`flex-1 py-3 rounded-lg font-medium transition ${formData.type === 'bedrift' ? 'bg-blue-900 text-white' : 'bg-white text-gray-700 border border-gray-300'}`}
                      >
                        Bedrift
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({...formData, type: 'jobbsoker'})}
                        className={`flex-1 py-3 rounded-lg font-medium transition ${formData.type === 'jobbsoker' ? 'bg-blue-900 text-white' : 'bg-white text-gray-700 border border-gray-300'}`}
                      >
                        Jobbsøker
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Navn *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Ditt navn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-post *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="din@epost.no"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+47 XXX XX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Melding</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Fortell oss om ditt behov..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-semibold text-lg transition"
                  >
                    Send henvendelse
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">N</span>
                </div>
                <span className="text-xl font-bold">Nordic Team Solutions</span>
              </div>
              <p className="text-gray-400">
                Din partner for bemanning og rekruttering i Skandinavia.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Tjenester</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Bemanning</a></li>
                <li><a href="#" className="hover:text-white transition">Rekruttering</a></li>
                <li><a href="#" className="hover:text-white transition">Prosjektteam</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Land</h4>
              <ul className="space-y-2 text-gray-400">
                <li>🇳🇴 Norge</li>
                <li>🇸🇪 Sverige</li>
                <li>🇫🇮 Finland</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kontakt</h4>
              <ul className="space-y-2 text-gray-400">
                <li>+47 XXX XX XXX</li>
                <li>kontakt@nordicteamsolutions.no</li>
                <li>Oslo, Norge</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© 2026 Nordic Team Solutions. Alle rettigheter reservert.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
