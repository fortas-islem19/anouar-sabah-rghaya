import { activePages, pageFromPrice } from '../lib/catalog.js';
import { offersOfPage, formatDZD } from '../data/offers.js';
import { Link } from '../lib/router.jsx';
import DrawCard from './DrawCard.jsx';

// بطاقات الصفحات في الرئيسية: بطاقة كبيرة لكل موسم، الضغط عليها يفتح صفحتها (أسعارها + استمارتها)
export default function PageCards() {
  const list = activePages();
  return (
    <section className="section pages" id="pages">
      <div className="container">
        <header className="section-head">
          <span className="eyebrow">اختر عرضك</span>
          <h2>أي عمرة تريد؟</h2>
          <p>اضغط على الموسم المناسب لتفتح صفحته: الأسعار والفنادق واستمارة التسجيل في مكان واحد.</p>
        </header>

        <div className="page-cards">
          {list.map((p, i) => (
            <Link key={p.id} to={p.path} className={`page-card pc-${p.id}`} style={{ '--i': i }}>
              <span className="pc-icon" aria-hidden="true">{p.icon}</span>
              <span className="pc-body">
                <strong>{p.title}</strong>
                <small>{p.lead}</small>
                <span className="pc-meta">{offersOfPage(p.id).length > 1 ? `${offersOfPage(p.id).length} عروض` : 'عرض واحد'} • ابتداءً من <b>{formatDZD(pageFromPrice(p))}</b></span>
              </span>
              <span className="pc-go">سجّل الآن ←</span>
            </Link>
          ))}
        </div>

        <DrawCard className="only-mobile" />
      </div>
    </section>
  );
}
