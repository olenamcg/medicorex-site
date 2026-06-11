'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, MapPin, Linkedin, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const schema = z.object({
  name:         z.string().min(2, 'Required'),
  organisation: z.string().min(2, 'Required'),
  country:      z.string().min(2, 'Required'),
  email:        z.string().email('Valid email required'),
  subject:      z.string().min(1, 'Please select a subject'),
  message:      z.string().min(10, 'Please describe your enquiry'),
})

type FormData = z.infer<typeof schema>

const subjects = [
  'MedTech / HealthTech advisory',
  'Public & market access consulting',
  'Medical business consulting',
  'Institutional / donor project',
  'Ukraine — MedCapitalGroup',
  'Investment opportunity',
  'Partnership enquiry',
  'Other',
]

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormData) {
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  }

  return (
    <>
      <Navbar />

      <section className="hero-dark pt-32 pb-20">
        <div className="section-wrapper">
          <div className="eyebrow-light mb-4">Contact</div>
          <h1 className="text-h1 font-gilroy font-700 text-white mb-4 max-w-xl">
            Start a conversation
          </h1>
          <p className="text-lead text-white/60 max-w-lg">
            Describe your challenge or enquiry. We respond within 24 hours on business days.
          </p>
        </div>
      </section>

      <section className="bg-white section-py">
        <div className="section-wrapper">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              {isSubmitSuccessful ? (
                <div className="card p-10 text-center">
                  <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-teal" />
                  </div>
                  <h2 className="font-gilroy font-700 text-navy text-xl mb-2">Message received</h2>
                  <p className="text-dark/60 max-w-sm mx-auto">
                    Thank you for reaching out. We will review your message and respond within 24 hours on business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {(['name', 'organisation', 'country', 'email'] as const).map((field) => (
                      <div key={field}>
                        <label className="block text-xs font-gilroy font-700 text-dark/50 uppercase tracking-wider mb-1.5 capitalize">
                          {field === 'organisation' ? 'Organisation' : field.charAt(0).toUpperCase() + field.slice(1)}
                          {' '}*
                        </label>
                        <input
                          {...register(field)}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-gilroy focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue/20 transition-all"
                        />
                        {errors[field] && (
                          <p className="text-red text-xs mt-1">{errors[field]?.message}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-gilroy font-700 text-dark/50 uppercase tracking-wider mb-1.5">
                      Subject *
                    </label>
                    <select
                      {...register('subject')}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-gilroy focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue/20 transition-all bg-white"
                    >
                      <option value="">Select a subject…</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.subject && <p className="text-red text-xs mt-1">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-gilroy font-700 text-dark/50 uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Describe your challenge, project, or question…"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-gilroy focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue/20 transition-all resize-none"
                    />
                    {errors.message && <p className="text-red text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center py-4 text-base"
                  >
                    {isSubmitting ? 'Sending…' : 'Send message'}
                  </button>

                  <p className="text-dark/30 text-xs text-center">
                    Your message is sent directly to the Medicorex team. No spam, no auto-responders.
                  </p>
                </form>
              )}
            </div>

            {/* Contact details */}
            <aside className="space-y-6">
              <div className="card p-6">
                <h3 className="font-gilroy font-700 text-navy text-base mb-4">Contact details</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail size={16} className="text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-dark/40 text-xs mb-0.5">Email</p>
                      <a href="mailto:contact@medicorex.com" className="text-navy hover:text-blue transition-colors font-gilroy font-600">
                        contact@medicorex.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-dark/40 text-xs mb-0.5">Locations</p>
                      <p className="text-navy font-gilroy font-600">Cyprus · Ukraine · Global</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Linkedin size={16} className="text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-dark/40 text-xs mb-0.5">LinkedIn</p>
                      <a
                        href="https://linkedin.com/company/medicorex"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-navy hover:text-blue transition-colors font-gilroy font-600"
                      >
                        Medicorex
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-navy rounded-2xl p-6 text-white">
                <h3 className="font-gilroy font-700 text-white text-base mb-2">Response time</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  We respond to all enquiries within 24 hours on business days. For urgent matters, note "Urgent" in your subject line.
                </p>
              </div>

              <div className="card p-6">
                <h3 className="font-gilroy font-700 text-navy text-base mb-3">Ukraine enquiries</h3>
                <p className="text-dark/60 text-sm leading-relaxed mb-3">
                  For MedCapitalGroup Ukraine-specific enquiries, please select "Ukraine — MedCapitalGroup" in the subject dropdown.
                </p>
                <span className="tag bg-blue/10 text-blue">MedCapitalGroup</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
