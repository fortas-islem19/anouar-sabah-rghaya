import { pages } from '../data/pages.js';
import { offersOfPage, lowestPrice } from '../data/offers.js';

// الصفحات التي ما زال فيها عروض سارية (الصفحة تختفي من القوائم تلقائياً عند انتهاء كل عروضها)
export const activePages = () => pages.filter((p) => offersOfPage(p.id).length > 0);
export const pageFromPrice = (p) => lowestPrice(offersOfPage(p.id));
