// فنادقنا — الصور في public/images/hotels/<id>/ (01.jpg و 01-thumb.jpg ...)
// لتغيير صورة: استبدل الملف بنفس الاسم، أو أضف سطراً جديداً في photos.

const photo = (hotel, n, caption) => ({
  src: `/images/hotels/${hotel}/${String(n).padStart(2, '0')}.jpg`,
  thumb: `/images/hotels/${hotel}/${String(n).padStart(2, '0')}-thumb.jpg`,
  caption,
});

export const hotels = [
  {
    id: 'sulaiman',
    name: 'فندق سليمان موسى العليان',
    street: 'شارع ربيع ذاخر – مكة المكرمة',
    photos: [photo('sulaiman', 1, 'واجهة فندق سليمان موسى العليان')],
  },
  {
    id: 'infinity',
    name: 'فندق إنفينيتي',
    street: 'شارع أجياد – مكة المكرمة',
    stars: 5,
    photos: [
      photo('infinity', 1, 'فندق إنفينيتي – 5 نجوم'),
      photo('infinity', 2, 'غرف أنيقة بطابع كلاسيكي'),
      photo('infinity', 3, 'غرف مريحة بمفروشات فاخرة'),
      photo('infinity', 4, 'غرف عائلية متعددة الأسرّة'),
      photo('infinity', 5, 'أجواء هادئة للراحة بعد العبادة'),
      photo('infinity', 6, 'مصلى داخل الفندق'),
      photo('infinity', 7, 'ركن ألعاب للأطفال'),
      photo('infinity', 8, 'مصاعد وممرات أنيقة'),
      photo('infinity', 9, 'حمّام خاص بتجهيزات كاملة'),
    ],
  },
  {
    id: 'rayan',
    name: 'فندق ريان الجوار',
    street: 'شارع غزة – مكة المكرمة',
    photos: [
      photo('rayan', 1, 'واجهة الفندق – شارع غزة'),
      photo('rayan', 2, 'بهو الاستقبال وصالة الجلوس'),
      photo('rayan', 3, 'غرف عائلية واسعة'),
      photo('rayan', 4, 'غرفة ثلاثية بتصميم عصري'),
      photo('rayan', 5, 'أسرّة مريحة ومفروشات نظيفة'),
      photo('rayan', 6, 'تلفاز، خزانة وخزنة في كل غرفة'),
      photo('rayan', 7, 'حمّام خاص عصري'),
      photo('rayan', 8, 'ممرات ومصاعد حديثة'),
      photo('rayan', 9, 'إطلالة على محيط الفندق'),
    ],
  },
  {
    id: 'salah',
    name: 'فندق الصلاح أجياد',
    street: 'شارع أجياد – مكة المكرمة',
    photos: [
      photo('salah', 1, 'غرف عائلية واسعة'),
      photo('salah', 2, 'أسرّة مريحة ومفروشات نظيفة'),
      photo('salah', 3, 'غرفة متعددة الأسرّة مع تلفاز ومكيف'),
      photo('salah', 4, 'قاعة الطعام'),
      photo('salah', 5, 'بهو المصاعد'),
      photo('salah', 6, 'ممرات نظيفة ومضيئة'),
      photo('salah', 7, 'حمّام خاص'),
    ],
  },
  {
    id: 'jada',
    name: 'فندق جادة أجياد',
    street: 'شارع أجياد – مكة المكرمة',
    photos: [
      photo('jada', 1, 'واجهة فندق جادة أجياد'),
      photo('jada', 2, 'بهو الاستقبال وصالة الجلوس'),
      photo('jada', 3, 'صالة واسعة بتصميم عصري'),
      photo('jada', 4, 'مكتب الاستقبال'),
      photo('jada', 5, 'غرفة ثلاثية بمفروشات أنيقة'),
      photo('jada', 6, 'غرفة ثنائية مريحة'),
      photo('jada', 7, 'أسرّة مريحة ومفروشات نظيفة'),
    ],
  },
  {
    id: 'address',
    name: 'فندق العنوان أجياد',
    street: 'شارع أجياد – مكة المكرمة',
    photos: [
      photo('address', 1, 'واجهة فندق العنوان أجياد'),
    ],
  },
  {
    id: 'moein',
    name: 'فندق معين طيبة',
    street: 'المدينة المنورة',
    stars: 3,
    photos: [
      photo('moein', 1, 'فندق معين طيبة – المدينة المنورة'),
      photo('moein', 2, 'واجهة الفندق ومدخله'),
      photo('moein', 3, 'مكتب الاستقبال'),
      photo('moein', 4, 'بهو واسع وصالة جلوس'),
      photo('moein', 5, 'ممرات ومصاعد أنيقة'),
      photo('moein', 6, 'غرف عائلية متعددة الأسرّة'),
      photo('moein', 7, 'أسرّة مريحة بتصميم عصري'),
      photo('moein', 8, 'مكتب وتلفاز وإطلالة على المدينة'),
      photo('moein', 9, 'حمّام خاص بتجهيزات حديثة'),
    ],
  },
];
