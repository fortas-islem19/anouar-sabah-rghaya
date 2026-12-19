import { useEffect, useMemo, useState } from 'react';
import { agency } from '../data/agency.js';
import { ROOM_LABELS, ROOM_CAPACITY, childPrices, formatDZD, minPrice } from '../data/offers.js';
import { WhatsApp } from './Icons.jsx';
import { track, browserIds } from '../lib/pixel.js';

const ROOM_ORDER = ['quint', 'quad', 'triple', 'double'];

const WILAYAS = [
  'أدرار', 'الشلف', 'الأغواط', 'أم البواقي', 'باتنة', 'بجاية', 'بسكرة', 'بشار', 'البليدة', 'البويرة',
  'تمنراست', 'تبسة', 'تلمسان', 'تيارت', 'تيزي وزو', 'الجزائر', 'الجلفة', 'جيجل', 'سطيف', 'سعيدة',
  'سكيكدة', 'سيدي بلعباس', 'عنابة', 'قالمة', 'قسنطينة', 'المدية', 'مستغانم', 'المسيلة', 'معسكر', 'ورقلة',
  'وهران', 'البيض', 'إليزي', 'برج بوعريريج', 'بومرداس', 'الطارف', 'تندوف', 'تيسمسيلت', 'الوادي', 'خنشلة',
  'سوق أهراس', 'تيبازة', 'ميلة', 'عين الدفلى', 'النعامة', 'عين تموشنت', 'غرداية', 'غليزان', 'تيميمون',
  'برج باجي مختار', 'أولاد جلال', 'بني عباس', 'عين صالح', 'عين قزام', 'تقرت', 'جانت', 'المغير', 'المنيعة',
];

const initial = {
  offerId: '',
  hotelId: '',
  room: '',
  departure: '',
  airport: '',
  fullName: '',
  phone: '',
  whatsappSame: true,
  whatsapp: '',
  wilaya: 'الجزائر',
  commune: '',
  adults: 1,
  baby: 0,
  kid: 0,
  withBed: 0,
  meals: {},
  passport: 'yes',
  firstUmrah: 'yes',
  payment: 'cash',
  contactTime: 'any',
  notes: '',
  consent: false,
};

const phoneOk = (v) => /^0[567]\d{8}$/.test(v.replace(/\s|-/g, ''));

// offers: عروض هذه الصفحة فقط (لكل صفحة استمارتها). page: بيانات الصفحة (pages.js).
export default function BookingForm({ offers, page, selectedOfferId, prefill, onOfferChange, onSuccess }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const [ref, setRef] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  // مزامنة العرض المختار من بطاقات العروض
  useEffect(() => {
    if (selectedOfferId && selectedOfferId !== form.offerId) {
      setForm((f) => ({ ...f, offerId: selectedOfferId, hotelId: '', room: '', departure: '', airport: '', meals: {} }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOfferId]);

  // صفحة فيها عرض واحد فقط: يُختار تلقائياً
  useEffect(() => {
    if (offers.length === 1 && !form.offerId) {
      setForm((f) => ({ ...f, offerId: offers[0].id }));
      onOfferChange?.(offers[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offers]);

  // ملاحظة جاهزة من زر (رحلة محددة، القرعة...): تُكتب في خانة الملاحظات
  useEffect(() => {
    if (prefill?.text) setForm((f) => ({ ...f, notes: prefill.text }));
  }, [prefill]);

  const offer = offers.find((o) => o.id === form.offerId);
  const hotel = offer?.hotels.find((h) => h.id === form.hotelId) || (offer?.hotels.length === 1 ? offer.hotels[0] : null);
  const availableRooms = hotel ? ROOM_ORDER.filter((r) => hotel.rooms[r]) : [];

  // كل طفل مع سرير يضيف سريراً فوق الغرفة المختارة، فتتحول الغرفة إلى الأكبر ويتغير السعر:
  // ثنائية + طفل مع سرير = ثلاثية، ثلاثية + طفل = رباعية، رباعية + طفل = خماسية...
  // (إذا كان عدد البالغين أكبر من سعة الغرفة المختارة يُحتسب عدد البالغين).
  const adultsN = Number(form.adults) || 0;
  const withBedN = offer?.children ? Number(form.withBed) || 0 : 0;
  const beds = adultsN + withBedN; // الأشخاص الذين لهم سرير
  const fitsBeds = (r) => ROOM_CAPACITY[r] >= beds;
  const neededBeds = form.room ? Math.max(ROOM_CAPACITY[form.room], adultsN) + withBedN : beds;
  const smallestFit = [...availableRooms].reverse().find((r) => ROOM_CAPACITY[r] >= neededBeds);
  // لا توجد غرفة أكبر: يُحتسب سعر أكبر غرفة (الخماسية) ويتواصل الفريق للتوزيع
  const room = !form.room ? '' : smallestFit || availableRooms[0] || form.room;
  const roomUpgraded = Boolean(form.room) && room !== form.room;
  const tooManyBeds = Boolean(form.room) && !smallestFit;
  const roomPrice = hotel?.rooms?.[room] ?? null;

  // اختيار تلقائي للفندق إن وُجد فندق واحد فقط
  useEffect(() => {
    if (offer && offer.hotels.length === 1 && form.hotelId !== offer.hotels[0].id) set('hotelId', offer.hotels[0].id);
    if (offer && offer.departures.length === 1 && !form.departure) set('departure', offer.departures[0]);
    if (offer && offer.airports?.length === 1 && !form.airport) set('airport', offer.airports[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.offerId]);

  const estimate = useMemo(() => {
    if (!roomPrice) return null;
    const adults = Number(form.adults) || 0;
    const lines = [{ label: `${adults} × بالغ (غرفة ${ROOM_LABELS[room]})`, value: adults * roomPrice }];
    if (offer?.children) {
      childPrices(offer).forEach((c) => {
        const n = Number(form[c.id]) || 0;
        if (!n) return;
        // الطفل مع سرير يدفع سعر الغرفة (ناقص خصم العرض إن وُجد)
        const unit = c.withBed ? roomPrice - (offer.childBedDiscount || 0) : c.price;
        lines.push({ label: `${n} × ${c.label}`, value: n * unit });
      });
    }
    const people = adults + (Number(form.kid) || 0) + (Number(form.withBed) || 0);
    (hotel?.meals || []).filter((m) => form.meals[m.id]).forEach((m) => {
      lines.push({ label: `${m.label} × ${people}`, value: people * m.price });
    });
    return { lines, total: lines.reduce((s, l) => s + l.value, 0) };
  }, [roomPrice, room, form, offer, hotel]);

  const chosenMeals = (hotel?.meals || []).filter((m) => form.meals[m.id]);
  const mealsText = chosenMeals.length ? chosenMeals.map((m) => (m.label === 'الإطعام' ? 'نعم' : m.label)).join(' + ') : 'لا';

  const totalTravelers = (Number(form.adults) || 0) + (Number(form.baby) || 0) + (Number(form.kid) || 0) + (Number(form.withBed) || 0);
  const roomCapacityHint = room ? ROOM_CAPACITY[room] : null;

  const validate = () => {
    const e = {};
    if (!form.offerId) e.offerId = 'اختر العرض';
    if (offer && offer.hotels.length > 1 && !form.hotelId) e.hotelId = 'اختر الفندق';
    if (availableRooms.length && !form.room) e.room = 'اختر نوع الغرفة';
    if (!form.fullName.trim() || form.fullName.trim().split(/\s+/).length < 2) e.fullName = 'أدخل الاسم واللقب';
    if (!phoneOk(form.phone)) e.phone = 'رقم هاتف غير صحيح (مثال: 0770707501)';
    if (!form.whatsappSame && !phoneOk(form.whatsapp)) e.whatsapp = 'رقم واتساب غير صحيح';
    if (!form.commune.trim()) e.commune = 'أدخل البلدية';
    if ((Number(form.adults) || 0) < 1) e.adults = 'معتمر واحد على الأقل';
    if (!form.consent) e.consent = 'يرجى الموافقة للمتابعة';
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.querySelector(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
    }
    return !Object.keys(e).length;
  };

  const buildMessage = (reference) => {
    const L = [];
    L.push(`*طلب حجز عمرة – ${agency.branch}*`);
    L.push(`رقم الطلب: ${reference}`);
    L.push('');
    L.push(`العرض: ${offer?.title}`);
    if (hotel && hotel.id !== 'tbd') L.push(`الفندق: ${hotel.name}`);
    if (room) L.push(`الغرفة: ${ROOM_LABELS[room]} (${formatDZD(roomPrice)} للشخص)`);
    if (roomUpgraded) L.push(`(اختار غرفة ${ROOM_LABELS[form.room]} وتحولت إلى ${ROOM_LABELS[room]}${withBedN ? ` بسبب ${withBedN} طفل مع سرير` : ' بسبب عدد البالغين'})`);
    if (form.departure) L.push(`تاريخ الانطلاق: ${form.departure}`);
    if (form.airport) L.push(`مطار الانطلاق: ${form.airport}`);
    L.push('');
    L.push(`الاسم: ${form.fullName}`);
    L.push(`الهاتف: ${form.phone}`);
    if (!form.whatsappSame) L.push(`واتساب: ${form.whatsapp}`);
    L.push(`الولاية/البلدية: ${form.wilaya} – ${form.commune}`);
    L.push('');
    L.push(`عدد البالغين: ${form.adults}`);
    if (offer?.children) {
      if (+form.baby) L.push(`أطفال 0-2 سنة: ${form.baby}`);
      if (+form.kid) L.push(`أطفال 2-12 سنة بدون سرير: ${form.kid}`);
      if (+form.withBed) L.push(`أطفال مع سرير: ${form.withBed}`);
    }
    if (hotel?.meals) L.push(`الإطعام: ${mealsText}`);
    L.push(`جواز سفر ساري: ${form.passport === 'yes' ? 'نعم' : form.passport === 'expiring' ? 'ينتهي قريباً' : 'لا'}`);
    L.push(`أول عمرة: ${form.firstUmrah === 'yes' ? 'نعم' : 'لا'}`);
    L.push(`طريقة الدفع: ${form.payment === 'cash' ? 'دفعة واحدة' : 'بالتقسيط'}`);
    L.push(`وقت الاتصال المفضل: ${{ any: 'أي وقت', morning: 'صباحاً', evening: 'مساءً' }[form.contactTime]}`);
    if (estimate) L.push(`المبلغ التقديري: ${formatDZD(estimate.total)}`);
    if (form.notes.trim()) { L.push(''); L.push(`ملاحظات: ${form.notes.trim()}`); }
    return L.join('\n');
  };

  // صف واحد في Google Sheets: المفاتيح هي عناوين الأعمدة
  const buildSheetRow = (reference) => ({
    'التاريخ': new Date().toLocaleString('fr-DZ', { timeZone: 'Africa/Algiers' }),
    'رقم الطلب': reference,
    'الصفحة': page?.short || '',
    'العرض': offer?.title || '',
    'الفندق': hotel && hotel.id !== 'tbd' ? hotel.name : '',
    'الغرفة': room ? ROOM_LABELS[room] : '',
    'سعر الغرفة': roomPrice ?? '',
    'عدد الأسرّة': beds,
    'تاريخ الانطلاق': form.departure,
    'مطار الانطلاق': form.airport,
    'الاسم واللقب': form.fullName.trim(),
    'الهاتف': `'${form.phone}`,
    'واتساب': form.whatsappSame ? 'نفس الرقم' : `'${form.whatsapp}`,
    'الولاية': form.wilaya,
    'البلدية': form.commune.trim(),
    'البالغون': Number(form.adults) || 0,
    'أطفال 0-2': Number(form.baby) || 0,
    'أطفال 2-12': Number(form.kid) || 0,
    'أطفال مع سرير': Number(form.withBed) || 0,
    'الإطعام': hotel?.meals ? mealsText : '',
    'جواز السفر': { yes: 'ساري', expiring: 'ينتهي قريباً', no: 'لا يملك' }[form.passport],
    'أول عمرة': form.firstUmrah === 'yes' ? 'نعم' : 'لا',
    'الدفع': form.payment === 'cash' ? 'دفعة واحدة' : 'بالتقسيط',
    'وقت الاتصال': { any: 'أي وقت', morning: 'صباحاً', evening: 'مساءً' }[form.contactTime],
    'المبلغ التقديري': estimate?.total ?? '',
    'ملاحظات': form.notes.trim(),
  });

  // وصل الحجز: نفس المحتوى للزبون (صفحة الشكر، PDF) وللوكالة (PDF في Google Drive عبر Apps Script)
  const buildReceipt = (reference) => {
    const keep = (rows) => rows.filter(([, v]) => v !== '' && v != null && v !== 0);
    const kids = offer?.children
      ? [['أطفال 0–2 سنة', Number(form.baby) || 0], ['أطفال 2–12 سنة (بدون سرير)', Number(form.kid) || 0], ['أطفال مع سرير', Number(form.withBed) || 0]]
      : [];
    return {
      reference,
      agency: { name: agency.name, branch: agency.branch, address: agency.address, phones: agency.phones },
      date: new Date().toLocaleString('fr-DZ', { timeZone: 'Africa/Algiers', dateStyle: 'short', timeStyle: 'short' }),
      sections: [
        { title: 'معلومات الزبون', rows: keep([
          ['الاسم واللقب', form.fullName.trim()],
          ['الهاتف', form.phone],
          ['واتساب', form.whatsappSame ? form.phone : form.whatsapp],
          ['الولاية / البلدية', `${form.wilaya} – ${form.commune.trim()}`],
          ['جواز السفر', { yes: 'ساري المفعول', expiring: 'ينتهي قريباً', no: 'لا يملك' }[form.passport]],
          ['أول عمرة', form.firstUmrah === 'yes' ? 'نعم' : 'لا'],
        ]) },
        { title: 'تفاصيل الرحلة', rows: keep([
          ['العرض', offer?.title],
          ['الفندق', hotel && hotel.id !== 'tbd' ? hotel.name : ''],
          ['الغرفة', room ? `${ROOM_LABELS[room]}${roomUpgraded ? ` (اختار ${ROOM_LABELS[form.room]}${withBedN ? ` + ${withBedN} طفل مع سرير` : ''})` : ''}` : ''],
          ['تاريخ الانطلاق', form.departure],
          ['مطار الانطلاق', form.airport],
          ['الإطعام', hotel?.meals ? mealsText : ''],
        ]) },
        { title: 'المسافرون والدفع', rows: keep([
          ['البالغون', adultsN],
          ...kids,
          ['مجموع المسافرين', totalTravelers],
          ['طريقة الدفع', form.payment === 'cash' ? 'دفعة واحدة' : 'بالتقسيط'],
          ['ملاحظات', form.notes.trim()],
        ]) },
      ],
      lines: estimate?.lines.map((l) => [l.label, formatDZD(l.value)]) || [],
      total: estimate ? formatDZD(estimate.total) : '',
    };
  };

  const waUrl = (reference) => `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(buildMessage(reference))}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    const reference = `AS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setRef(reference);

    // حدث الحجز في ميتا: Lead (يُرسل أيضاً من Apps Script بنفس الاسم). القيمة = المبلغ التقديري،
    // أو سعر «ابتداءً من» للعرض إن لم يُحسب مبلغ (العروض بالسعر عند الاتصال = 0).
    const META_EVENT = 'Lead';
    const leadParams = {
      content_name: offer?.title,
      content_ids: offer ? [offer.id] : [],
      content_type: 'product',
      num_items: totalTravelers,
      value: estimate?.total || (offer && minPrice(offer)) || 0,
      currency: 'DZD',
    };
    const receipt = buildReceipt(reference);
    const done = () => { track(META_EVENT, leadParams, reference); onSuccess({
      reference,
      receipt,
      name: form.fullName.trim(),
      offer: offer?.title,
      hotel: hotel && hotel.id !== 'tbd' ? hotel.name : '',
      room: room ? ROOM_LABELS[room] : '',
      departure: form.departure,
      airport: form.airport,
      travelers: totalTravelers,
      total: estimate?.total ?? null,
    }); };

    // بدون رابط Google Sheets: الإرسال عبر واتساب فقط
    if (!agency.bookingEndpoint) {
      window.open(waUrl(reference), '_blank', 'noopener');
      done();
      return;
    }

    try {
      // no-cors + text/plain: الطريقة الموثوقة لإرسال البيانات إلى Google Apps Script من المتصفح
      // (Google لا يسمح بقراءة الرد، لذا نعتبر الإرسال ناجحاً ما لم يحدث خطأ في الشبكة)
      const request = fetch(agency.bookingEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        // _meta: لا يُكتب في الجدول، يستعمله Apps Script لـ Conversions API ولإنشاء وصل PDF
        body: JSON.stringify({
          ...buildSheetRow(reference),
          _meta: {
            eventName: META_EVENT, eventId: reference, phone: form.phone, fullName: form.fullName.trim(), wilaya: form.wilaya,
            ...leadParams, ...browserIds(),
            receipt,
            logoUrl: new URL('/images/logo.png', window.location.origin).href,
          },
        }),
      });
      // إنشاء الوصل في Apps Script يأخذ بضع ثوانٍ: لا ننتظره أكثر من 3 ثوانٍ (يكتمل الإرسال في الخلفية)
      request.catch(() => {});
      await Promise.race([request, new Promise((r) => setTimeout(r, 3000))]);
      done();
    } catch {
      setStatus('error');
    }
  };

  const Err = ({ k }) => (errors[k] ? <span className="field-error">{errors[k]}</span> : null);

  const RoomNotice = () => {
    if (tooManyBeds) {
      return <p className="hint hint-room">الغرفة المطلوبة ({neededBeds} أسرّة) أكبر من أكبر غرفة متوفرة، سيتواصل معك فريق الوكالة لتوزيعكم على أكثر من غرفة.</p>;
    }
    if (roomUpgraded) {
      return (
        <p className="hint hint-room">
          اخترت غرفة <b>{ROOM_LABELS[form.room]}</b>
          {withBedN ? <> + {withBedN} {withBedN > 1 ? 'أطفال' : 'طفل'} مع سرير</> : <> مع {adultsN} بالغين</>}
          {' '}= غرفة <b>{ROOM_LABELS[room]}</b>، ويُحتسب سعر الغرفة ال{ROOM_LABELS[room]} ({formatDZD(roomPrice)}) لكل فرد وللطفل مع سرير.
        </p>
      );
    }
    return null;
  };

  return (
    <section className="section booking" id="booking">
      <div className="container">
        <header className="booking-quick">
          {page && <span className="eyebrow">{page.title}</span>}
          <h2>سجّل في 3 خطوات</h2>
          <ol>
            <li><b>1</b> اختر العرض</li>
            <li><b>2</b> أدخل بياناتك</li>
            <li><b>3</b> اضغط إرسال</li>
          </ol>
        </header>
      </div>
      <div className="container booking-grid">
        <aside className="booking-side reveal">
          <span className="eyebrow">استمارة الحجز</span>
          <h2>احجز عمرتك الآن</h2>
          <p>املأ الاستمارة وسيتواصل معك فريق أنوار الصباح – {agency.branch} لتأكيد الحجز وشرح الوثائق المطلوبة.</p>

          <div className="summary-card">
            <h3>ملخص الحجز</h3>
            {offer ? (
              <>
                <p className="sum-offer">{offer.title}</p>
                {hotel && hotel.id !== 'tbd' && <p className="sum-line">{hotel.name}</p>}
                {room && <p className="sum-line">غرفة {ROOM_LABELS[room]} — {formatDZD(roomPrice)} / للشخص</p>}
                {form.departure && <p className="sum-line">الانطلاق: {form.departure}</p>}
                {form.airport && <p className="sum-line">من: {form.airport}</p>}
                <p className="sum-line">عدد المسافرين: {totalTravelers}</p>
                {estimate ? (
                  <div className="sum-estimate">
                    {estimate.lines.map((l) => (
                      <div key={l.label}><span>{l.label}</span><b>{formatDZD(l.value)}</b></div>
                    ))}
                    <div className="sum-total"><span>المبلغ التقديري</span><b>{formatDZD(estimate.total)}</b></div>
                    <small>المبلغ تقديري ويُؤكَّد من طرف الوكالة.</small>
                  </div>
                ) : (
                  <small className="muted">{hotel?.fromPrice || offer.fromPrice ? `ابتداءً من ${formatDZD(hotel?.fromPrice || offer.fromPrice)} للشخص، ويُؤكَّد السعر النهائي عند الاتصال.` : hotel?.id === 'tbd' ? 'سيتم إعلامك بالسعر عند الاتصال.' : 'اختر نوع الغرفة لحساب المبلغ.'}</small>
                )}
              </>
            ) : (
              <small className="muted">اختر عرضاً لعرض الملخص.</small>
            )}
          </div>

          <ul className="docs-list">
            <li>جواز سفر ساري المفعول (6 أشهر على الأقل)</li>
            <li>صورة شمسية بخلفية بيضاء</li>
            <li>نسخة من بطاقة التعريف</li>
          </ul>
        </aside>

        <form className="booking-form" onSubmit={submit} noValidate>
          <fieldset>
            <legend><span>1</span> اختيار العرض</legend>
            {agency.draw?.autoEntry && <p className="draw-auto-note">{agency.draw.autoEntry}</p>}

            <div className="offer-picker" role="radiogroup" aria-label="العروض">
              {offers.map((o) => (
                <label key={o.id} className={`offer-option ${form.offerId === o.id ? 'checked' : ''}`}>
                  <input
                    type="radio"
                    name="offerId"
                    value={o.id}
                    checked={form.offerId === o.id}
                    onChange={() => { setForm((f) => ({ ...f, offerId: o.id, hotelId: '', room: '', departure: '', airport: '', meals: {} })); onOfferChange(o.id); }}
                  />
                  <span className="opt-badge">{o.badge}</span>
                  <strong>{o.title}</strong>
                  <small>{o.subtitle}</small>
                  {minPrice(o) && <b className="opt-price">ابتداءً من {formatDZD(minPrice(o))}</b>}
                </label>
              ))}
            </div>
            <Err k="offerId" />

            {offer && offer.hotels.length > 1 && (
              <div className="field">
                <label>الفندق</label>
                <div className="chips">
                  {offer.hotels.map((h) => (
                    <label key={h.id} className={`chip ${form.hotelId === h.id ? 'checked' : ''}`}>
                      <input type="radio" name="hotelId" checked={form.hotelId === h.id} onChange={() => setForm((f) => ({ ...f, hotelId: h.id, room: '' }))} />
                      {h.name}
                    </label>
                  ))}
                </div>
                <Err k="hotelId" />
              </div>
            )}

            {availableRooms.length > 0 && (
              <div className="field">
                <label>نوع الغرفة</label>
                <div className="room-grid">
                  {availableRooms.map((r) => (
                    <label key={r} className={`room-option ${room === r ? 'checked' : ''} ${fitsBeds(r) ? '' : 'too-small'}`} title={fitsBeds(r) ? undefined : `لا تتسع لـ ${beds} أسرّة`}>
                      <input type="radio" name="room" checked={room === r} onChange={() => set('room', r)} />
                      <span className="room-people" aria-hidden="true">{'●'.repeat(ROOM_CAPACITY[r])}</span>
                      <strong>{ROOM_LABELS[r]}</strong>
                      <b>{formatDZD(hotel.rooms[r])}</b>
                    </label>
                  ))}
                </div>
                <Err k="room" />
                <RoomNotice />
              </div>
            )}

            {offer && (
              <div className="field">
                <label htmlFor="departure">تاريخ الانطلاق</label>
                <select id="departure" name="departure" value={form.departure} onChange={(e) => set('departure', e.target.value)}>
                  <option value="">— اختر —</option>
                  {offer.departures.map((d) => <option key={d} value={d}>{d}</option>)}
                  <option value="أريد الاستفسار عن التواريخ">أريد الاستفسار عن التواريخ</option>
                </select>
              </div>
            )}

            {offer?.airports && (
              <div className="field">
                <label>مطار الانطلاق</label>
                <div className="chips">
                  {offer.airports.map((a) => (
                    <label key={a} className={`chip ${form.airport === a ? 'checked' : ''}`}>
                      <input type="radio" name="airport" checked={form.airport === a} onChange={() => set('airport', a)} />
                      {a}
                    </label>
                  ))}
                </div>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend><span>2</span> معلومات المعتمر</legend>
            <div className="row-2">
              <div className="field">
                <label htmlFor="fullName">الاسم واللقب *</label>
                <input id="fullName" name="fullName" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="كما هو في جواز السفر" autoComplete="name" />
                <Err k="fullName" />
              </div>
              <div className="field">
                <label htmlFor="phone">رقم الهاتف *</label>
                <input id="phone" name="phone" type="tel" inputMode="tel" dir="ltr" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="07 XX XX XX XX" autoComplete="tel" />
                <Err k="phone" />
              </div>
            </div>

            <label className="check">
              <input type="checkbox" checked={form.whatsappSame} onChange={(e) => set('whatsappSame', e.target.checked)} />
              نفس الرقم على واتساب
            </label>
            {!form.whatsappSame && (
              <div className="field">
                <label htmlFor="whatsapp">رقم واتساب</label>
                <input id="whatsapp" name="whatsapp" type="tel" dir="ltr" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} placeholder="07 XX XX XX XX" />
                <Err k="whatsapp" />
              </div>
            )}

            <div className="row-2">
              <div className="field">
                <label htmlFor="wilaya">الولاية</label>
                <select id="wilaya" name="wilaya" value={form.wilaya} onChange={(e) => set('wilaya', e.target.value)}>
                  {WILAYAS.map((w, i) => <option key={w} value={w}>{String(i + 1).padStart(2, '0')} – {w}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="commune">البلدية *</label>
                <input id="commune" name="commune" value={form.commune} onChange={(e) => set('commune', e.target.value)} placeholder="مثال: الرغاية" />
                <Err k="commune" />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend><span>3</span> المسافرون والخيارات</legend>
            <div className="counters">
              <Counter label="البالغون" name="adults" min={1} value={form.adults} onChange={(v) => set('adults', v)} />
              {offer?.children && (
                <>
                  <Counter label="أطفال 0–2 سنة" hint={formatDZD(offer.children.baby)} name="baby" value={form.baby} onChange={(v) => set('baby', v)} />
                  <Counter label="أطفال 2–12 سنة" hint={`بدون سرير • ${formatDZD(offer.children.kid)}`} name="kid" value={form.kid} onChange={(v) => set('kid', v)} />
                  <Counter label="طفل مع سرير" hint={offer.childBedDiscount ? `سعر الغرفة – خصم ${formatDZD(offer.childBedDiscount)}` : 'بسعر الغرفة • يُحتسب سريراً'} name="withBed" value={form.withBed} onChange={(v) => set('withBed', v)} />
                </>
              )}
            </div>
            <Err k="adults" />
            <RoomNotice />
            {roomCapacityHint && beds > 1 && beds < roomCapacityHint && (
              <p className="hint">الغرفة {ROOM_LABELS[room]} تتسع لـ {roomCapacityHint} أشخاص، وقد تُشارك مع معتمرين آخرين من نفس الجنس.</p>
            )}

            {hotel?.meals?.map((m) => (
              <label className="check boxed" key={m.id}>
                <input type="checkbox" checked={Boolean(form.meals[m.id])} onChange={(e) => set('meals', { ...form.meals, [m.id]: e.target.checked })} />
                <span>أريد {m.label} <b>(+{formatDZD(m.price)} للشخص)</b></span>
              </label>
            ))}

            <div className="row-3">
              <RadioGroup label="جواز السفر" name="passport" value={form.passport} onChange={(v) => set('passport', v)}
                options={[['yes', 'ساري المفعول'], ['expiring', 'ينتهي قريباً'], ['no', 'لا أملك']]} />
              <RadioGroup label="أول عمرة؟" name="firstUmrah" value={form.firstUmrah} onChange={(v) => set('firstUmrah', v)}
                options={[['yes', 'نعم'], ['no', 'لا']]} />
              <RadioGroup label="طريقة الدفع" name="payment" value={form.payment} onChange={(v) => set('payment', v)}
                options={[['cash', 'دفعة واحدة'], ['installments', 'بالتقسيط']]} />
            </div>

            <div className="row-2">
              <div className="field">
                <label htmlFor="contactTime">الوقت المفضل للاتصال</label>
                <select id="contactTime" value={form.contactTime} onChange={(e) => set('contactTime', e.target.value)}>
                  <option value="any">أي وقت</option>
                  <option value="morning">صباحاً</option>
                  <option value="evening">مساءً</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="notes">ملاحظات</label>
                <input id="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="مرافق، كرسي متحرك، طلب خاص..." />
              </div>
            </div>
          </fieldset>

          <label className="check consent">
            <input type="checkbox" name="consent" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
            أوافق على أن تتواصل معي الوكالة لتأكيد الحجز، وأعلم أن المبلغ المعروض تقديري.
          </label>
          <Err k="consent" />

          {status === 'error' && (
            <div className="send-error" role="alert">
              <p>تعذّر إرسال الطلب، تحقق من اتصالك بالإنترنت وأعد المحاولة، أو أرسله مباشرة عبر واتساب.</p>
              <a className="btn btn-whatsapp btn-sm" href={waUrl(ref)} target="_blank" rel="noopener noreferrer">
                <WhatsApp width="18" height="18" /> إرسال عبر واتساب
              </a>
            </div>
          )}

          {estimate && (
            <div className="inline-estimate" aria-live="polite">
              <span>المبلغ التقديري</span>
              <b>{formatDZD(estimate.total)}</b>
            </div>
          )}

          <button type="submit" className="btn btn-yellow btn-lg btn-block" disabled={status === 'sending'}>
            {status === 'sending' ? 'جارٍ الإرسال...' : 'تأكيد طلب الحجز'}
          </button>
          <p className="form-foot">أو اتصل مباشرة: {agency.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} dir="ltr">{p}</a>)}</p>
        </form>
      </div>
    </section>
  );
}

function Counter({ label, hint, name, value, onChange, min = 0, max = 10 }) {
  const v = Number(value) || 0;
  return (
    <div className="counter">
      <div>
        <strong>{label}</strong>
        {hint && <small>{hint}</small>}
      </div>
      <div className="counter-ctrl">
        <button type="button" onClick={() => onChange(Math.min(max, v + 1))} aria-label={`زيادة ${label}`}>+</button>
        <output name={name} aria-live="polite">{v}</output>
        <button type="button" onClick={() => onChange(Math.max(min, v - 1))} aria-label={`إنقاص ${label}`} disabled={v <= min}>−</button>
      </div>
    </div>
  );
}

function RadioGroup({ label, name, value, onChange, options }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="seg">
        {options.map(([val, text]) => (
          <label key={val} className={value === val ? 'checked' : ''}>
            <input type="radio" name={name} value={val} checked={value === val} onChange={() => onChange(val)} />
            {text}
          </label>
        ))}
      </div>
    </div>
  );
}
