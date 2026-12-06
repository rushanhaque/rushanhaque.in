import { useState } from 'react'
import { send, isEmail } from '../lib/forms'
import Btn from '../components/Btn'
import { CheckCircle } from '../components/glyphs'

const WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

// A page for clients only: it is not in the menu, the footer or the sitemap, and search is told to leave it out.
// Reviews go to the same Formspree inbox as the contact form, marked form: review.
export default function Review() {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [f, setF] = useState({ name: '', company: '', email: '', project: '', review: '' })
  const [trap, setTrap] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!rating) return setError('Please choose a rating.')
    if (f.review.trim().length < 10) return setError('Please write a few words about your experience.')
    if (!f.name.trim()) return setError('Please add your name.')
    if (f.email.trim() && !isEmail(f.email.trim())) return setError('That email address does not look right.')
    setBusy(true)
    try {
      await send({
        _subject: `New review (${rating}/5) from ${f.name.trim()}`,
        ...(f.email.trim() ? { _replyto: f.email.trim(), email: f.email.trim() } : {}),
        _gotcha: trap, form: 'review', rating: `${rating} / 5`, name: f.name.trim(), company: f.company.trim() || '-', project: f.project.trim() || '-', review: f.review.trim(),
      })
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const shown = hover || rating
  return (
    <section className="rv wrap" data-tone="ivory" aria-labelledby="rv-title">
      <div className="rv__card panel">
        {done ? (
          <div className="form form--done" role="status">
            <CheckCircle size={36} aria-hidden="true" />
            <h1 className="h3" id="rv-title">Thank you.</h1>
            <p className="small">Your review has been sent. It means a great deal.</p>
          </div>
        ) : (
          <>
            <span className="cn-kicker">Review</span>
            <h1 className="h2" id="rv-title">How was working <em>together?</em></h1>
            <p className="lede">A few honest words about the project help the next client decide. It takes a minute.</p>
            <form className="form" onSubmit={submit} noValidate>
              <fieldset className="rv__stars" onMouseLeave={() => setHover(0)}>
                <legend>Your rating</legend>
                <div>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className={n <= shown ? 'is-on' : ''} onMouseEnter={() => setHover(n)}>
                      <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} of 5, ${WORDS[n]}`} />
                      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" /></svg>
                    </label>
                  ))}
                  <span className="note" aria-live="polite">{WORDS[shown]}</span>
                </div>
              </fieldset>
              <label className="field"><span>Your review</span>
                <textarea value={f.review} onChange={set('review')} rows={5} maxLength={2000} required />
              </label>
              <div className="form__row">
                <label className="field"><span>Your name</span><input value={f.name} onChange={set('name')} autoComplete="name" maxLength={80} required /></label>
                <label className="field"><span>Company <small>Optional</small></span><input value={f.company} onChange={set('company')} autoComplete="organization" maxLength={80} /></label>
              </div>
              <div className="form__row">
                <label className="field"><span>Project <small>Optional</small></span><input value={f.project} onChange={set('project')} maxLength={80} /></label>
                <label className="field"><span>Email <small>Optional, never shown</small></span><input value={f.email} onChange={set('email')} type="email" autoComplete="email" maxLength={120} /></label>
              </div>
              <input className="trap" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} aria-hidden="true" />
              {error && <p className="form__err" role="alert">{error}</p>}
              <Btn type="submit" variant="solid" disabled={busy}>{busy ? 'Sending' : 'Send review'}</Btn>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
