import { useState } from 'react';
import { agency } from '../data/agency.js';
import { Link } from '../lib/router.jsx';
import { trackCustom } from '../lib/pixel.js';
import { Check, Gift, WhatsApp } from './Icons.jsx';

const phoneOk = (v) => /^0[567]\d{8}$/.test(v.replace(/\s|-/g, ''));

// صفحة القرعة: 1) الشروط بوضوح 2) سؤال «هل اعتمرت معنا هذا الموسم؟» 3) استمارة تسجيل قصيرة لمن أجاب نعم.
// التسجيل طلب يتحقق منه الفريق، وليس دخولاً مباشراً في السحب.
export default function DrawPage() {
  const d = agency.draw;
  const [answer, setAnswer] = useState(null); // 'yes' | 'no'
  const [form, setForm] = useState({ fullName: '', phone: '', whatsappSame: true, whatsapp: '', trip: '', notes: '', consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error | done
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (form.fullName.trim().split(/\s+/).length < 2) e.fullName = 'أدخل الاسم واللقب';
    if (!phoneOk(form.phone)) e.phone = 'رقم هاتف غير صحيح (مثال: 0770707501)';
    if (!form.whatsappSame && !phoneOk(form.whatsapp)) e.whatsapp = 'رقم واتساب غير صحيح';
    if (form.trip.trim().length < 3) e.trip = 'اكتب متى اعتمرت معنا (الشهر أو تاريخ الرحلة، مثال: ديسمبر 2026)';
    if (!form.consent) e.consent = 'يرجى التأكيد للمتابعة';
    setErrors(e);
    if (Object.keys(e).length) document.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus();
    return !Object.keys(e).length;
  };

  const waText = () => [
    '*طلب تسجيل في قرعة العمرة المجانية*',
    `الاسم: ${form.fullName.trim()}`,
    `الهاتف: ${form.phone}`,
    `اعتمرت معكم هذا الموسم: ${form.trip.trim()}`,
    form.notes.trim() && `ملاحظات: ${form.notes.trim()}`,
  ].filter(Boolean).join('\n');
  const waUrl = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(waText())}`;

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    if (!agency.bookingEndpoint) {
      window.open(waUrl, '_blank', 'noopener');
      trackCustom('DrawRegistration');
      setStatus('done');
      return;
    }
    try {
      const request = fetch(agency.bookingEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          _kind: 'draw', // يحفظه Apps Script في ورقة «القرعة» (وليس «الحجوزات»)
          'التاريخ': new Date().toLocaleString('fr-DZ', { timeZone: 'Africa/Algiers' }),
          'الاسم واللقب': form.fullName.trim(),
          'الهاتف': `'${form.phone}`,
          'واتساب': form.whatsappSame ? 'نفس الرقم' : `'${form.whatsapp}`,
          'اعتمر معنا هذا الموسم (متى؟)': form.trip.trim(),
          'ملاحظات': form.notes.trim(),
          'الحالة': 'بانتظار التحقق',
        }),
      });
      request.catch(() => {});
      await Promise.race([request, new Promise((r) => setTimeout(r, 3000))]);
      trackCustom('DrawRegistration');
      setStatus('done');
      window.scrollTo(0, 0);
    } catch {
      setStatus('error');
    }
  };

  const Err = ({ k }) => (errors[k] ? <span className="field-error">{errors[k]}</span> : null);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Link to="/" className="back-link">← الصفحة الرئيسية</Link>
          <h1><span className="page-head-icon" aria-hidden="true">🎁</span> قرعة العمرة المجانية</h1>
          <p>{d?.badge || 'لمن اعتمر معنا هذا الموسم فقط'}</p>
        </div>
      </section>

      <section className="section draw-page">
        <div className="container draw-wrap">
          {status === 'done' ? (
            <div className="draw-done">
              <span className="done-icon"><Check width="44" height="44" /></span>
              <h2>تم استلام طلب تسجيلك</h2>
              <p><b>تسجيلك لا يعني دخولك السحب مباشرة.</b> سيتصل بك فريق {agency.name} – {agency.branch} للتحقق من أنك اعتمرت معنا هذا الموسم، وبعدها نؤكد لك مشاركتك في القرعة.</p>
              <p className="muted">{d?.note || 'موعد السحب يُعلن قريباً'}.</p>
              <div className="done-actions">
                <Link to="/" className="btn btn-yellow">العودة إلى الصفحة الرئيسية</Link>
                <a className="btn btn-whatsapp" href={`https://wa.me/${agency.whatsapp}`} target="_blank" rel="noopener noreferrer"><WhatsApp width="18" height="18" /> راسلنا على واتساب</a>
              </div>
            </div>
          ) : (
            <>
              <div className="draw-rules">
                <h2><Gift width="24" height="24" /> اقرأ الشروط أولاً</h2>
                <ol>
                  <li>القرعة <b>مخصصة فقط لمن اعتمر معنا هذا الموسم</b> مع أنوار الصباح – فرع الرغاية.</li>
                  <li><b>التسجيل لا يعني الدخول المباشر في السحب:</b> نتحقق أولاً من أنك اعتمرت معنا هذا الموسم، ثم نؤكد لك مشاركتك.</li>
                  <li>الجائزة <b>عمرة مجانية</b>: يمكن للفائز أن يعتمر بنفسه، أو يُهديها لشخص آخر، أو يأخذ مقابلها نقداً.</li>
                  {d?.autoEntry && <li><b>المعتمرون الجدد:</b> {d.autoEntry.replace(' 🎁', '')}.</li>}
                  <li>{d?.note || 'موعد السحب يُعلن قريباً'}.</li>
                </ol>
              </div>

              <div className="draw-gate">
                <h2>هل اعتمرت معنا هذا الموسم (أنوار الصباح – فرع الرغاية)؟</h2>
                <div className="gate-buttons">
                  <button type="button" className={`btn btn-lg ${answer === 'yes' ? 'btn-yellow' : 'btn-blue'}`} onClick={() => setAnswer('yes')}>نعم، اعتمرت معكم هذا الموسم</button>
                  <button type="button" className={`btn btn-lg ${answer === 'no' ? 'btn-yellow' : 'btn-ghost-dark'}`} onClick={() => setAnswer('no')}>لا، لم أعتمر معكم هذا الموسم</button>
                </div>
              </div>

              {answer === 'no' && (
                <div className="draw-no" role="status">
                  <p>القرعة خاصة بمن اعتمر مع فرع الرغاية هذا الموسم، لذلك لا يمكنك التسجيل فيها الآن.</p>
                  <p>يمكنك حجز عمرتك مع أنوار الصباح، وللاستفسار عن القرعة تواصل معنا.</p>
                  <div className="done-actions">
                    <Link to="/#pages" className="btn btn-yellow">اختر عمرتك</Link>
                    <a className="btn btn-whatsapp" href={`https://wa.me/${agency.whatsapp}`} target="_blank" rel="noopener noreferrer"><WhatsApp width="18" height="18" /> اسألنا عن القرعة</a>
                  </div>
                </div>
              )}

              {answer === 'yes' && (
                <form className="booking-form draw-form" onSubmit={submit} noValidate>
                  <h2>طلب التسجيل في القرعة</h2>
                  <div className="field">
                    <label htmlFor="fullName">الاسم واللقب *</label>
                    <input id="fullName" name="fullName" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="كما سجّلت معنا" />
                    <Err k="fullName" />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">رقم الهاتف *</label>
                    <input id="phone" name="phone" inputMode="tel" dir="ltr" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="07 XX XX XX XX" />
                    <Err k="phone" />
                  </div>
                  <label className="check">
                    <input type="checkbox" checked={form.whatsappSame} onChange={(e) => set('whatsappSame', e.target.checked)} />
                    <span>نفس الرقم على واتساب</span>
                  </label>
                  {!form.whatsappSame && (
                    <div className="field">
                      <label htmlFor="whatsapp">رقم واتساب *</label>
                      <input id="whatsapp" name="whatsapp" inputMode="tel" dir="ltr" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
                      <Err k="whatsapp" />
                    </div>
                  )}
                  <div className="field">
                    <label htmlFor="trip">متى اعتمرت معنا؟ *</label>
                    <input id="trip" name="trip" value={form.trip} onChange={(e) => set('trip', e.target.value)} placeholder="الشهر أو تاريخ الرحلة، مثال: ديسمبر 2026" />
                    <Err k="trip" />
                  </div>
                  <div className="field">
                    <label htmlFor="notes">ملاحظات</label>
                    <input id="notes" name="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="اختياري" />
                  </div>
                  <label className="check boxed">
                    <input type="checkbox" name="consent" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
                    <span>أؤكد أنني اعتمرت هذا الموسم مع أنوار الصباح – فرع الرغاية، وأعلم أن التسجيل لا يعني دخول السحب إلا بعد تحقق الفريق.</span>
                  </label>
                  <Err k="consent" />

                  {status === 'error' && (
                    <div className="send-error" role="alert">
                      <p>تعذّر إرسال الطلب، تحقق من اتصالك بالإنترنت وأعد المحاولة، أو أرسله عبر واتساب.</p>
                      <a className="btn btn-whatsapp btn-sm" href={waUrl} target="_blank" rel="noopener noreferrer"><WhatsApp width="18" height="18" /> إرسال عبر واتساب</a>
                    </div>
                  )}
                  <button type="submit" className="btn btn-yellow btn-lg btn-block" disabled={status === 'sending'}>
                    {status === 'sending' ? 'جارٍ الإرسال...' : 'إرسال طلب التسجيل'}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
