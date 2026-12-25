import { FormEvent, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, RefreshCw, Send, Sparkles } from 'lucide-react';
import {
  IS_SHARED_WISHES_CONFIGURED,
  WeddingWish,
  fetchWishes,
  submitWish,
} from '../utils/wishesService';
import {
  ArabesqueDivider,
  ArchBandSeparator,
  CornerArabesque,
} from './IslamicMotifs';
import { ScrollReveal } from './ScrollReveal';

const QUICK_BLESSINGS = [
  'Barakallahu Lakuma! Wishing you a lifetime of barakah and happiness.',
  'May Allah bless your union with love, tranquility, and mercy.',
  'Warmest congratulations to Alfiya, Shereef, and both families!',
];

const COOLDOWN_MS = 8000;
const INITIAL_VISIBLE_COUNT = 6;

function formatWishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function WishesSection() {
  const [wishes, setWishes] = useState<WeddingWish[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const loadWishes = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchWishes();
      setWishes(data);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'Unable to load greetings.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadWishes(false);
  }, [loadWishes]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmittedNotice(false);

    // Silent honeypot skip for automated bots
    if (honeypot.trim().length > 0) {
      setName('');
      setRelation('');
      setMessage('');
      return;
    }

    if (Date.now() - lastSubmitAt < COOLDOWN_MS) {
      setSubmitError('Please wait a few seconds before posting another wish.');
      return;
    }

    if (!name.trim()) {
      setSubmitError('Please enter your name.');
      return;
    }

    if (message.trim().length < 2) {
      setSubmitError('Please write a short blessing or greeting.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitWish({
        name,
        relation,
        message,
      });
      setWishes((prev) => [saved, ...prev.filter((w) => w.id !== saved.id)]);
      setName('');
      setRelation('');
      setMessage('');
      setLastSubmitAt(Date.now());
      setSubmittedNotice(true);
      setVisibleCount((prev) => Math.max(prev, INITIAL_VISIBLE_COUNT));
      window.setTimeout(() => setSubmittedNotice(false), 4500);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Could not post your greeting.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const displayedWishes = wishes.slice(0, visibleCount);
  const hasMore = wishes.length > visibleCount;

  return (
    <section
      id="wishes"
      aria-label="Guestbook and Blessings"
      className="relative overflow-hidden bg-[#132018] text-[#FAF6EE]"
    >
      {/* Top arch transition from parchment gallery (#F4EDE0) */}
      <div className="bg-[#F4EDE0]">
        <ArchBandSeparator direction="down" darkColor="#132018" />
      </div>

      {/* Main full-bleed emerald sanctuary */}
      <div className="relative overflow-hidden bg-[#132018] px-4 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="islamic-lattice-dark pointer-events-none absolute inset-0 opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(40,62,47,0.62) 0%, rgba(19,32,24,0.9) 62%, rgba(12,20,15,0.98) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Heading */}
          <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
            <ScrollReveal delay={0.04} y={14}>
              <p className="font-display text-[10px] tracking-[0.38em] text-[#E2CE9F] uppercase sm:text-[11px]">
                Blessings &amp; Duas
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.12} y={18}>
              <h2 className="font-serif mt-3 text-4xl font-light tracking-[0.03em] text-[#FAF6EE] sm:text-5xl">
                Wishes for the Couple
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.18} y={10} className="my-5">
              <ArabesqueDivider light crescent />
            </ScrollReveal>
            <ScrollReveal delay={0.24} y={14}>
              <p className="font-serif text-base italic text-[#E7DFCD]/85 sm:text-lg">
                Leave your prayers, love, and warm wishes for Alfiya &amp; Shereef
              </p>
            </ScrollReveal>
          </div>

          {/* Two-column layout: Composer + Shared Greetings Wall */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Ivory Greeting Composer Card */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[18px] border border-[#C5A467]/55 bg-[#FFFDF9] p-6 text-[#1A241D] shadow-[0_26px_70px_rgba(0,0,0,0.34)] sm:p-8 lg:col-span-5"
            >
              <CornerArabesque className="pointer-events-none absolute top-2.5 left-2.5 h-9 w-9" />
              <CornerArabesque className="pointer-events-none absolute top-2.5 right-2.5 h-9 w-9 -scale-x-100" />

              <div className="relative z-10">
                <div className="mb-5 text-center">
                  <h3 className="font-display text-sm tracking-[0.26em] text-[#132018] uppercase sm:text-base">
                    Write a Greeting
                  </h3>
                  <p className="font-serif mt-1 text-sm italic text-[#5A6B52]">
                    Your note will appear on the wishes wall below
                  </p>
                </div>

                {/* Quick Dua Suggestion Chips */}
                <div className="mb-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#9E7C41]">
                    <Sparkles className="h-3 w-3 stroke-[1.7]" />
                    <span>Quick Wishes</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_BLESSINGS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMessage(preset)}
                        className="cursor-pointer rounded-full border border-[#C5A467]/45 bg-[#FAF6EE] px-3 py-1 text-left text-[11px] leading-snug text-[#435046] transition-colors hover:border-[#9E7C41] hover:bg-[#F4EDE0] hover:text-[#132018]"
                      >
                        {preset.length > 38 ? `${preset.slice(0, 38)}…` : preset}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field */}
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="wish-website">Website</label>
                    <input
                      id="wish-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wish-name"
                      className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#435046]"
                    >
                      Your Name <span className="text-[#9E7C41]">*</span>
                    </label>
                    <input
                      id="wish-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Ameen & Family"
                      className="w-full rounded-[10px] border border-[#C5A467]/45 bg-[#FAF6EE]/70 px-3.5 py-2.5 text-sm text-[#1A241D] placeholder:text-[#667368]/65 focus:border-[#9E7C41] focus:bg-white focus:ring-2 focus:ring-[#C5A467]/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wish-relation"
                      className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#435046]"
                    >
                      City / Relation{' '}
                      <span className="font-normal tracking-normal text-[#667368] normal-case">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="wish-relation"
                      type="text"
                      maxLength={60}
                      value={relation}
                      onChange={(e) => setRelation(e.target.value)}
                      placeholder="e.g., Thrissur · Friend"
                      className="w-full rounded-[10px] border border-[#C5A467]/45 bg-[#FAF6EE]/70 px-3.5 py-2.5 text-sm text-[#1A241D] placeholder:text-[#667368]/65 focus:border-[#9E7C41] focus:bg-white focus:ring-2 focus:ring-[#C5A467]/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="wish-message"
                        className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#435046]"
                      >
                        Your Blessing / Greeting{' '}
                        <span className="text-[#9E7C41]">*</span>
                      </label>
                      <span className="text-[10px] tabular-nums text-[#667368]">
                        {message.length}/500
                      </span>
                    </div>
                    <textarea
                      id="wish-message"
                      required
                      rows={4}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your prayers and wishes for Alfiya & Shereef..."
                      className="w-full resize-none rounded-[10px] border border-[#C5A467]/45 bg-[#FAF6EE]/70 px-3.5 py-2.5 text-sm leading-relaxed text-[#1A241D] placeholder:text-[#667368]/65 focus:border-[#9E7C41] focus:bg-white focus:ring-2 focus:ring-[#C5A467]/25 focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-800"
                    >
                      {submitError}
                    </p>
                  )}

                  {submittedNotice && (
                    <p
                      role="status"
                      className="flex items-center gap-2 rounded-[8px] border border-[#5A6B52]/35 bg-[#EEF3EB] px-3 py-2 text-xs text-[#1D3024]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 stroke-[2] text-[#43643B]" />
                      <span>
                        JazakAllah Khair — your greeting has been posted!
                      </span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#132018] bg-[#132018] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF6EE] shadow-[0_10px_26px_rgba(19,32,24,0.2)] transition-colors hover:bg-[#1D3024] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A467]"
                  >
                    <Send className="h-3.5 w-3.5 stroke-[1.8] text-[#E2CE9F]" />
                    <span>{submitting ? 'Posting…' : 'Send Greeting'}</span>
                  </button>

                  {!IS_SHARED_WISHES_CONFIGURED && (
                    <p className="rounded-[8px] border border-[#C5A467]/35 bg-[#FAF6EE] px-3 py-2 text-center text-[10px] leading-relaxed text-[#5A6B52]">
                      Preview mode: greetings are saved in this browser only until
                      a shared database is connected in{' '}
                      <code className="font-mono text-[#132018]">.env</code>.
                    </p>
                  )}
                </form>
              </div>
            </motion.div>

            {/* Right: Shared Wishes Wall */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center justify-between border-b border-[#C5A467]/30 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Heart className="h-4 w-4 stroke-[1.6] text-[#E2CE9F]" />
                  <h3 className="font-display text-xs tracking-[0.26em] text-[#E2CE9F] uppercase sm:text-sm">
                    From Our Loved Ones
                  </h3>
                  {!loading && wishes.length > 0 && (
                    <span className="rounded-full border border-[#C5A467]/40 bg-[#0E1712]/70 px-2.5 py-0.5 text-[10px] tabular-nums text-[#E2CE9F]">
                      {wishes.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => void loadWishes(true)}
                  disabled={refreshing}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C5A467]/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E2CE9F]/90 transition-colors hover:border-[#E2CE9F] hover:text-[#FAF6EE] disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3 w-3 stroke-[1.8] ${
                      refreshing ? 'animate-spin' : ''
                    }`}
                  />
                  <span>Refresh</span>
                </button>
              </div>

              {loading ? (
                <div className="rounded-[14px] border border-[#C5A467]/25 bg-[#0E1712]/55 px-6 py-12 text-center">
                  <p className="font-serif text-lg italic text-[#E7DFCD]/75">
                    Loading blessings…
                  </p>
                </div>
              ) : loadError ? (
                <div className="rounded-[14px] border border-[#C5A467]/35 bg-[#0E1712]/65 px-6 py-10 text-center">
                  <p className="font-serif text-base text-[#E2CE9F]">
                    {loadError}
                  </p>
                </div>
              ) : wishes.length === 0 ? (
                <div className="rounded-[16px] border border-dashed border-[#C5A467]/40 bg-[#0E1712]/48 px-6 py-14 text-center sm:py-16">
                  <p className="font-script text-4xl text-[#E2CE9F]">
                    Barakallahu Lakuma
                  </p>
                  <p className="font-serif mx-auto mt-3 max-w-sm text-lg italic text-[#E7DFCD]/85">
                    Be the first to leave a blessing or dua for Alfiya &amp;
                    Shereef.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AnimatePresence initial={false}>
                      {displayedWishes.map((wish) => (
                        <motion.article
                          key={wish.id}
                          layout
                          initial={{ opacity: 0, y: 16, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex flex-col justify-between rounded-[14px] border border-[#C5A467]/32 bg-[#0E1712]/65 p-5 backdrop-blur-xs transition-colors hover:border-[#C5A467]/60"
                        >
                          <div>
                            <span
                              aria-hidden="true"
                              className="font-serif block text-3xl leading-none text-[#C5A467]/70"
                            >
                              &ldquo;
                            </span>
                            <p className="font-serif -mt-2 text-base leading-relaxed whitespace-pre-line text-[#F4EFE3] sm:text-[1.06rem]">
                              {wish.message}
                            </p>
                          </div>

                          <div className="mt-4 border-t border-[#C5A467]/20 pt-3">
                            <p className="font-display text-xs tracking-[0.14em] text-[#E2CE9F] uppercase">
                              {wish.name}
                            </p>
                            <div className="mt-0.5 flex items-center justify-between gap-2 text-[10px] text-[#C5A467]/75">
                              <span className="truncate">
                                {wish.relation ?? ''}
                              </span>
                              <span className="shrink-0">
                                {formatWishDate(wish.created_at)}
                              </span>
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </div>

                  {hasMore && (
                    <div className="mt-7 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 6)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A467]/55 bg-[#0E1712]/70 px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E2CE9F] transition-colors hover:border-[#E2CE9F] hover:bg-[#1D3024]"
                      >
                        Show More Wishes ({wishes.length - visibleCount} more)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom arch transition into Closing silk-ivory (#FAF6EE) */}
      <div className="bg-[#FAF6EE]">
        <ArchBandSeparator direction="up" darkColor="#132018" />
      </div>
    </section>
  );
}
