'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'
import type { Opportunity } from '@/content/opportunities'

const schema = z.object({
  name:         z.string().min(2),
  organisation: z.string().min(2),
  role:         z.string().min(2),
  email:        z.string().email(),
  message:      z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function RequestDetailsModal({ opp, onClose }: { opp: Opportunity; onClose: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormData) {
    await fetch('/api/opportunity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, opportunityTitle: opp.title }),
    })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-dark/40 hover:text-dark">
          <X size={20} />
        </button>

        {isSubmitSuccessful ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-teal text-2xl">✓</span>
            </div>
            <h3 className="font-gilroy font-700 text-navy text-xl mb-2">Request Received</h3>
            <p className="text-dark/60 text-sm">We'll review your enquiry and respond within 2 business days.</p>
          </div>
        ) : (
          <>
            <h3 className="font-gilroy font-700 text-navy text-xl mb-1">Request Details</h3>
            <p className="text-dark/60 text-sm mb-6">{opp.title}</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {(['name','organisation','role','email'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-gilroy font-700 text-dark/60 uppercase tracking-wider mb-1 capitalize">
                    {field === 'organisation' ? 'Organisation' : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  <input
                    {...register(field)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-gilroy focus:outline-none focus:border-blue"
                  />
                  {errors[field] && <p className="text-red text-xs mt-1">{errors[field]?.message}</p>}
                </div>
              ))}
              <div>
                <label className="block text-xs font-gilroy font-700 text-dark/60 uppercase tracking-wider mb-1">Message (optional)</label>
                <textarea
                  {...register('message')}
                  rows={3}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-gilroy focus:outline-none focus:border-blue resize-none"
                />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
                {isSubmitting ? 'Sending…' : 'Submit Request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
