import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PILLARS, WARDS } from '../data/agendaData';
import { SocialLinks } from './SocialLinks';

export const JoinTab: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState(WARDS[0].name);
  const [pillarInterest, setPillarInterest] = useState(PILLARS[0].title);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{7,18}$/.test(trimmedPhone)) {
      setError('Please enter a valid Kenyan or international phone number.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
            Grassroots Mobilisation · Nandi Hills Constituency
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141A16]">
            Join the Tano Tano Movement
          </h1>
          <p className="mt-3 text-base text-[#4B554E] leading-relaxed">
            Register as a ward volunteer, community mobiliser, or grassroots coordinator for Alfred Kibiwott Maiyo in your ward.
          </p>
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4B554E]">
              Connect:
            </span>
            <SocialLinks variant="light" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#14532D] mx-auto" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-[#141A16]">
                Asante, {name}!
              </h2>
              <p className="text-sm text-[#4B554E] max-w-md mx-auto">
                Your volunteer pledge for <strong>{ward}</strong> ({pillarInterest}) has been recorded. Our ward coordination team will reach out on <strong>{phone}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-4 inline-flex items-center px-4 py-2 rounded-lg border border-[#E4E2DC] text-xs font-semibold text-[#14532D] hover:border-[#14532D]"
              >
                Register another supporter
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="volunteer-name" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="volunteer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kiprop Cheruiyot"
                    className="w-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#14532D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="volunteer-phone" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="volunteer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0712 345 678"
                    className="w-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#14532D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="volunteer-ward" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Your Ward
                  </label>
                  <select
                    id="volunteer-ward"
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#14532D] focus:bg-white focus:outline-none"
                  >
                    {WARDS.map((w) => (
                      <option key={w.name} value={w.name}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="volunteer-pillar" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Priority Pillar
                  </label>
                  <select
                    id="volunteer-pillar"
                    value={pillarInterest}
                    onChange={(e) => setPillarInterest(e.target.value)}
                    className="w-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#14532D] focus:bg-white focus:outline-none"
                  >
                    {PILLARS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.number}. {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="volunteer-message" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                  Community Priorities or Feedback (Optional)
                </label>
                <textarea
                  id="volunteer-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share roads, schools, women's groups, or farmer needs in your locality..."
                  className="w-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141A16] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3D24] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Submit Volunteer Pledge
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
