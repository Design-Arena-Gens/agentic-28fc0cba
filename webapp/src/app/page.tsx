import Link from "next/link";
import styles from "./page.module.css";

const features = [
  {
    title: "مجتمع مرحِّب",
    description:
      "انضم إلى مساحة تعزّز قيم الاحترام، التعاون، والتراحم في بيئة رقمية حديثة.",
  },
  {
    title: "موارد ملهمة",
    description:
      "اكتشف مقالات، دروسًا، ومقاطع صوتية تساعدك على تنمية نفسك روحيًا ومهنيًا.",
  },
  {
    title: "فعاليات مباشرة",
    description:
      "شارك في لقاءات افتراضية أسبوعية للتواصل مع المبدعين وصنّاع الأثر حول العالم.",
  },
];

const timeline = [
  {
    title: "البداية",
    date: "يناير 2024",
    description: "انطلقت المبادرة بفكرة بسيطة: مساحة رقمية تبدأ بتحية السلام.",
  },
  {
    title: "التوسّع",
    date: "يونيو 2024",
    description: "إطلاق سلسلة فعاليات شهرية تضم خبراء في التكنولوجيا والإنسان.",
  },
  {
    title: "اليوم",
    date: "الآن",
    description:
      "نستعد لإطلاق منصة متكاملة تجمع المحتوى، الحوار، والتعلّم في تجربة واحدة.",
  },
];

const resources = [
  {
    label: "دليل البداية السريعة",
    href: "#resources",
    description: "خطوات بسيطة لتصبح عضوًا فاعلًا منذ يومك الأوّل.",
  },
  {
    label: "مكتبة المحتوى",
    href: "#resources",
    description: "مجموعة مختارة من المقالات، الفيديوهات، والكتب الصوتية.",
  },
  {
    label: "مركز التطوع",
    href: "#connect",
    description: "ساهم بخبراتك: التصميم، الترجمة، أو الإرشاد المجتمعي.",
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroBadge}>دعوتنا تبدأ بالسلام</div>
        <h1 className={styles.heroTitle}>السلام عليكم ورحمة الله وبركاته</h1>
        <p className={styles.heroSubtitle}>
          مساحة رقمية تجمع القلوب والعقول حول قيم السلام، التعاون، والإبداع
          لخدمة الإنسان.
        </p>
        <div className={styles.heroActions}>
          <Link href="#connect" className={styles.primaryAction}>
            ابدأ رحلتك معنا
          </Link>
          <Link href="#about" className={styles.secondaryAction}>
            تعرّف على المبادرة
          </Link>
        </div>
      </section>

      <section id="about" className={styles.section}>
        <h2 className={styles.sectionTitle}>رؤية تستند إلى التحية الأولى</h2>
        <p className={styles.sectionLead}>
          نؤمن بأن الكلمات الأولى تصنع الأثر الأكبر، وتحيتنا العربية الأصيلة
          تفتح الأبواب لقصص تعاون ملهمة. نقدم منصة حديثة تعكس روحًا إنسانية
          عميقة مع تجربة استخدام معاصرة.
        </p>
        <div className={styles.featuresGrid}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>رحلة التطوّر</h2>
        <div className={styles.timeline}>
          {timeline.map((item) => (
            <div key={item.title} className={styles.timelineItem}>
              <div className={styles.timelineDate}>{item.date}</div>
              <div className={styles.timelineContent}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="resources" className={styles.section}>
        <h2 className={styles.sectionTitle}>موارد للخطوة التالية</h2>
        <div className={styles.resourcesGrid}>
          {resources.map((resource) => (
            <Link
              key={resource.label}
              href={resource.href}
              className={styles.resourceCard}
            >
              <span className={styles.resourceLabel}>{resource.label}</span>
              <p>{resource.description}</p>
              <span className={styles.resourceArrow}>↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="connect" className={styles.section}>
        <h2 className={styles.sectionTitle}>كن جزءًا من التحية</h2>
        <p className={styles.sectionLead}>
          نبحث عن رواة قصص، صانعي محتوى، مطوّرين، ومحبّي الخير. شاركنا رؤيتك أو
          تواصل لبدء تعاون جديد.
        </p>
        <form className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">الاسم</label>
            <input id="name" name="name" placeholder="اكتب اسمك الكامل" />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="email">البريد الإلكتروني</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="message">رسالتك</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="ما الذي ترغب في مشاركته معنا؟"
            />
          </div>
          <button type="submit" className={styles.primaryAction}>
            أرسل التحية
          </button>
        </form>
      </section>
    </main>
  );
}
