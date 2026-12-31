"""Builds the blog: /blog (index) and /blog/<slug> (articles) from tools/blog/posts.py.
Run from the repo root:  python3 tools/blog/build.py
"""
import html, json, os, re, sys
from urllib.parse import quote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.insert(0, os.path.dirname(__file__))
from posts import POSTS  # noqa: E402
from posts_en import POSTS_EN  # noqa: E402
AR_BY = {p["slug"]: p for p in POSTS}
for q in POSTS_EN:  # English twins reuse category, date and image size
    a = AR_BY[q["slug"]]; q.update(cat=a["cat"], date=a["date"], cw=a["cw"], ch=a["ch"], cover=f"/assets/blog/en/{q['slug']}.webp")
EN_SLUGS = {q["slug"] for q in POSTS_EN}

SITE = "https://ziademad.co"
WA = "201225699265"
CATS = {"owners": "لأصحاب المتاجر", "learn": "اتعلم Shopify", "freelance": "فريلانس", "ai": "AI"}
CATS_EN = {"owners": "For store owners", "learn": "Learn Shopify", "freelance": "Freelancing", "ai": "AI"}
MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
def en_date(d):
    y, m, dd = d.split("-"); return f"{MONTHS_EN[int(m) - 1]} {int(dd)}, {y}"
MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]

def esc(s): return html.escape(s, quote=True)
def ar_date(d):
    y, m, dd = d.split("-"); return f"{int(dd)} {MONTHS[int(m) - 1]} {y}"
def wa(t): return f"https://wa.me/{WA}?text={quote(t)}"

ARROW = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="bl-arr"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'

def cta(kind, post):
    if kind == "shop":
        return f'''<aside class="bl-cta bl-cta--shop">
  <span class="bl-cta__ic"><i class="fa-brands fa-shopify" aria-hidden="true"></i></span>
  <div class="bl-cta__tx"><b>عايز حد يراجع متجرك؟</b><span>ابعتلي لينك متجرك على واتساب وأقولك فين اللي مخليه ميبيعش.</span></div>
  <div class="bl-cta__btns"><a class="bl-btn bl-btn--p" href="{wa('أهلاً زياد، قريت مقال «' + post['title'] + '» وعايزك تراجع متجري: ')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ابعت لينك متجرك</a><a class="bl-btn bl-btn--g" href="/pages/shopify">شوف المتاجر اللي عملتها</a></div>
</aside>'''
    if post["cat"] == "ai":
        return f'''<aside class="bl-cta bl-cta--course">
  <span class="bl-cta__img"><img src="/assets/course/velis-d.webp" alt="" width="1173" height="685" loading="lazy" decoding="async"></span>
  <div class="bl-cta__tx"><b>ابني ستورك بالـ AI</b><span>كورس بتبني فيه ستور حقيقي كامل بالـ AI من البريف لحد النشر، وتطبّق نفس الطريقة على أي براند.</span></div>
  <div class="bl-cta__btns"><a class="bl-btn bl-btn--p" href="/pages/course?course=ai">شوف كورس الـ AI {ARROW}</a></div>
</aside>'''
    return f'''<aside class="bl-cta bl-cta--course">
  <span class="bl-cta__img"><img src="/assets/course/course.webp" alt="" width="1400" height="592" loading="lazy" decoding="async"></span>
  <div class="bl-cta__tx"><b>عايز تتعلم تبني متاجر بتبيع؟</b><span>كورس Shopify مسجّل بالعربي: هتبني 3 متاجر حقيقية من الصفر لحد أول عميل، ومعاه كورس الـ AI.</span></div>
  <div class="bl-cta__btns"><a class="bl-btn bl-btn--p" href="/pages/course">شوف تفاصيل الكورس {ARROW}</a></div>
</aside>'''

ARROW_R = ARROW

def cta_en(kind, post):
    if kind == "shop" or post["cat"] == "owners":
        return f'''<aside class="bl-cta bl-cta--shop">
  <span class="bl-cta__ic"><i class="fa-brands fa-shopify" aria-hidden="true"></i></span>
  <div class="bl-cta__tx"><b>Want someone to review your store?</b><span>Send me your store link on WhatsApp and I'll tell you what's stopping it from selling.</span></div>
  <div class="bl-cta__btns"><a class="bl-btn bl-btn--p" href="{wa('Hi Ziad, I read "' + post['title'] + '" and I would like you to review my store: ')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Send your store link</a><a class="bl-btn bl-btn--g" href="/pages/shopify">See stores I've built</a></div>
</aside>'''
    return f'''<aside class="bl-cta bl-cta--course">
  <span class="bl-cta__img"><img src="/assets/nav/work.webp" alt="" width="640" height="368" loading="lazy" decoding="async"></span>
  <div class="bl-cta__tx"><b>Need a Shopify store that sells?</b><span>I build and redesign Shopify stores for brands in 13+ countries, mobile first and built to convert.</span></div>
  <div class="bl-cta__btns"><a class="bl-btn bl-btn--p" href="/pages/shopify">See my work {ARROW}</a></div>
</aside>'''

HEAD = '''<!DOCTYPE html>
<html lang="{lang}" dir="{dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>window.__FIXED_LANG="{lang}";window.__ALT_URL={alt_js};try{{if(!localStorage.getItem("lang")){{localStorage.setItem("lang","{lang}");sessionStorage.setItem("langAuto","1")}}}}catch(e){{}}</script>
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <meta name="keywords" content="{kw}" />
  <meta name="author" content="Ziad Emad" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#02031a" />
  <link rel="canonical" href="{url}" />{hreflang}
  <meta property="og:type" content="{ogtype}" />
  <meta property="og:locale" content="{locale}" />
  <meta property="og:site_name" content="Ziad Emad" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{desc}" />
  <meta property="og:url" content="{url}" />
  <meta property="og:image" content="{img}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{title}" />
  <meta name="twitter:description" content="{desc}" />
  <meta name="twitter:image" content="{img}" />{extra}
  <link rel="icon" href="/assets/me.jpg" type="image/x-icon" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" media="print" onload="this.media='all'" />
  <noscript><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" /><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" /></noscript>
  <link rel="stylesheet" href="/css/base/variables.css" />
  <link rel="stylesheet" href="/css/base/global.css" />
  <link rel="stylesheet" href="/css/layout/header.css" />
  <link rel="stylesheet" href="/css/layout/footer.css" />
  <link rel="stylesheet" href="/css/components/loader.css" />
  <link rel="stylesheet" href="/css/pages/blog.css" />
  <script type="application/ld+json">{ld}</script>
</head>
<body class="{bodycls}bl-page">
  <div class="ze-loader" id="zeLoader" aria-hidden="true">
    <div class="ze-loader__logo"><span>Z</span><span>I</span><span>A</span><span>D</span></div>
    <div class="ze-loader__bar"><i></i></div>
    <div class="ze-loader__tag">Online Store Developer · Content Creator</div>
  </div>
  <script src="/js/components/loader.js"></script>
  <div id="navbar-container"></div>
'''

FOOT = '''  <footer id="footer-container"></footer>
  <script src="/js/i18n/translations.js" defer></script>
  <script src="/js/i18n/i18n.js" defer></script>
  <script src="/js/components/navbar.js" defer></script>
  <script src="/js/components/footer.js" defer></script>
  <script src="/js/components/langSuggest.js" defer></script>
  <script src="/js/components/reveal.js" defer></script>
  <script src="/js/blog.js" defer></script>
</body>
</html>
'''

AUTHOR = {"@type": "Person", "name": "Ziad Emad", "url": SITE, "image": SITE + "/assets/me.jpg",
          "sameAs": ["https://www.youtube.com/@ziademad2023", "https://www.tiktok.com/@ziademad2023", "https://www.instagram.com/ziiademad_/", "https://www.facebook.com/ZiadEmad2004", "https://www.linkedin.com/in/ziad-emad2004/"]}

def hreflang(ar, en):
    if not en: return ""
    return (f'\n  <link rel="alternate" hreflang="ar" href="{SITE}{ar}" />\n  <link rel="alternate" hreflang="en" href="{SITE}{en}" />'
            f'\n  <link rel="alternate" hreflang="x-default" href="{SITE}{en}" />')

def langp(lang, alt, ar, en):
    return dict(lang=lang, dir="rtl" if lang == "ar" else "ltr", locale="ar_EG" if lang == "ar" else "en_US",
                bodycls="rtl " if lang == "ar" else "", alt_js=json.dumps(alt), hreflang=hreflang(ar, en))

# Blog hero: who each tab is for (the highlighted words and the line under the title change with the tab)
WHO_AR = [
    ("all", "الكل", "لكل اللي شغله أونلاين", "من شغلي على أكتر من 45 متجر و75 عميل في 13 دولة: لأصحاب المتاجر على أي منصة، واللي بيتعلم يبني متاجر، والفريلانسرز في أي مجال، وأي حد عايز يستخدم الـ AI في شغله."),
    ("owners", "لأصحاب المتاجر", "لأصحاب المتاجر", "عندك براند أو متجر على Shopify أو سلة أو زد أو أي منصة؟ إزاي تزوّد مبيعاتك، وتظبط صفحة المنتج والسلة، وتختار مين يبنيلك متجرك."),
    ("learn", "اتعلم Shopify", "للي بيتعلم يبني متاجر", "عايز تتعلم بناء المتاجر وتشتغل بيه؟ تبدأ منين، وتتعلم إيه بالترتيب، وإزاي توصل لأول عميل."),
    ("freelance", "فريلانس", "للفريلانسرز", "لأي فريلانسر في أي مجال: تصميم، برمجة، مونتاج، كتابة أو متاجر. أول عميل، والتسعير، والتعامل مع العملاء الصعبين."),
    ("ai", "AI", "لشغلك بالـ AI", "لصاحب متجر أو فريلانسر أو أي حد: أنهي أداة تستخدمها في إيه، وبرومبتس جاهزة، وإزاي تبني متجر بالـ AI صح."),
]
WHO_EN = [
    ("all", "All", "for anyone working online", "From my work on 45+ stores with 75+ clients in 13+ countries: for store owners on any platform, freelancers in any field, and anyone who wants to use AI at work."),
    ("owners", "For store owners", "for store owners", "Running a brand on Shopify, WooCommerce or any other platform? How to grow your sales, fix your product page and cart, and choose who builds your store."),
    ("learn", "Learn Shopify", "for future store builders", "Want to learn store building and work with it? Where to start, what to learn in order, and how to land your first client."),
    ("freelance", "Freelancing", "for freelancers", "For freelancers in any field: design, development, video, writing or stores. Your first client, pricing, and handling difficult clients."),
    ("ai", "AI", "for working with AI", "For store owners, freelancers and everyone else: which AI tool to use for what, ready-made prompts, and building a store with AI the right way."),
]

def card(p, big=False):
    return f'''<a class="bl-card" href="/blog/{p['slug']}" data-cat="{p['cat']}">
  <span class="bl-card__img"><img src="{p['cover']}" alt="" width="{p['cw']}" height="{p['ch']}" {'fetchpriority="high"' if big else 'loading="lazy"'} decoding="async"></span>
  <span class="bl-card__body">
    <span class="bl-meta"><span class="bl-cat bl-cat--{p['cat']}">{CATS[p['cat']]}</span><i>·</i><span>{p['read']} دقايق</span></span>
    <strong>{esc(p['title'])}</strong>
    <span class="bl-card__desc">{esc(p['desc'])}</span>
  </span>
</a>'''

def build_index():
    title = "مدونة زياد عماد | نصايح عملية للمتاجر الإلكترونية والفريلانس والـ AI"
    desc = "مقالات عملية بالعربي لأصحاب المتاجر على Shopify وسلة وزد وأي منصة، واللي بيتعلم يبني متاجر، والفريلانسرز في أي مجال، واللي عايز يستخدم الـ AI في شغله."
    url = SITE + "/blog"
    ld = [{"@context": "https://schema.org", "@type": "Blog", "name": "مدونة زياد عماد", "url": url, "inLanguage": "ar", "author": AUTHOR,
           "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "url": f"{url}/{p['slug']}", "datePublished": p["date"]} for p in POSTS]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": SITE + "/"},
              {"@type": "ListItem", "position": 2, "name": "المدونة", "item": url}]}]
    head = HEAD.format(title=esc(title), desc=esc(desc), kw="مدونة متاجر إلكترونية, زيادة مبيعات المتجر, شوبيفاي, سلة, زد, تعلم Shopify, فريلانس, الذكاء الاصطناعي",
                       url=url, ogtype="website", img=SITE + POSTS[0]["cover"], extra="", ld=json.dumps(ld, ensure_ascii=False), **langp("ar", "/en/blog", "/blog", "/en/blog"))
    tabs = "".join(f'<button class="bl-tab{" is-on" if k == "all" else ""}" type="button" role="tab" aria-selected="{"true" if k == "all" else "false"}" data-f="{k}" data-who="{esc(w)}" data-say="{esc(s)}">{lab}</button>' for k, lab, w, s in WHO_AR)
    body = f'''  <main class="bl" lang="ar" dir="rtl">
    <section class="bl-wrap bl-hero">
      <div class="bl-hero__copy">
        <h1>مقالات عملية <span class="bl-who">{WHO_AR[0][2]}</span></h1>
        <p class="bl-say">{WHO_AR[0][3]}</p>
      </div>
      <div class="bl-tabs" role="tablist">{tabs}</div>
    </section>
    <section class="bl-wrap">
      <div class="bl-grid">
        {''.join(card(p, i == 0) for i, p in enumerate(POSTS))}
      </div>
    </section>
    <section class="bl-wrap bl-duo">
      <a class="bl-duo__c" href="/pages/shopify"><i class="fa-brands fa-shopify" aria-hidden="true"></i><b>عندك براند؟</b><span>متجر جديد أو ريديزاين لمتجرك الحالي، بيتبني عشان يبيع.</span><em>شوف المتاجر اللي عملتها {ARROW}</em></a>
      <a class="bl-duo__c bl-duo__c--g" href="/pages/course"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i><b>عايز تتعلم؟</b><span>كورس Shopify بالعربي، 3 متاجر حقيقية من الصفر لحد أول عميل.</span><em>شوف الكورس {ARROW}</em></a>
    </section>
  </main>
'''
    os.makedirs(os.path.join(ROOT, "blog"), exist_ok=True)
    open(os.path.join(ROOT, "blog", "index.html"), "w").write(head + body + FOOT)

def build_post(p):
    url = f"{SITE}/blog/{p['slug']}"
    bodyhtml = p["body"].strip()
    toc = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', bodyhtml)
    bodyhtml = re.sub(r"\{\{cta:(\w+)\}\}", lambda m: cta(m.group(1), p), bodyhtml)
    words = len(re.sub(r"<[^>]+>", " ", bodyhtml).split())
    ld = [{"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
           "image": [SITE + p["cover"]], "datePublished": p["date"], "dateModified": p.get("updated", p["date"]),
           "inLanguage": "ar", "wordCount": words, "mainEntityOfPage": url, "author": AUTHOR,
           "publisher": {"@type": "Person", "name": "Ziad Emad", "url": SITE}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": SITE + "/"},
              {"@type": "ListItem", "position": 2, "name": "المدونة", "item": SITE + "/blog"},
              {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]}]
    extra = f'\n  <meta property="article:published_time" content="{p["date"]}" />\n  <meta property="article:author" content="Ziad Emad" />\n  <link rel="preload" as="image" href="{p["cover"]}" />'
    head = HEAD.format(title=esc(p["title"] + " | زياد عماد"), desc=esc(p["desc"]), kw=esc(p["kw"]), url=url, ogtype="article",
                       img=SITE + p["cover"], extra=extra, ld=json.dumps(ld, ensure_ascii=False),
                       **langp("ar", f"/en/blog/{p['slug']}" if p["slug"] in EN_SLUGS else "/en/blog", f"/blog/{p['slug']}", f"/en/blog/{p['slug']}" if p["slug"] in EN_SLUGS else None))
    tocl = "".join(f'<li><a href="#{i}">{re.sub(r"<[^>]+>", "", t)}</a></li>' for i, t in toc)
    related = [q for q in POSTS if q["slug"] != p["slug"]]
    related.sort(key=lambda q: q["cat"] != p["cat"])
    share = wa(p["title"] + " " + url)
    side_cta = ('<a class="bl-side__cta" href="/pages/course"><b>كورس Shopify بالعربي</b><span>3 متاجر حقيقية لحد أول عميل</span><em>شوف الكورس ' + ARROW + '</em></a>') if p["cat"] in ("learn", "freelance") else \
               ('<a class="bl-side__cta" href="/pages/course?course=ai"><b>ابني ستورك بالـ AI</b><span>ستور حقيقي كامل بالـ AI خطوة بخطوة</span><em>شوف كورس الـ AI ' + ARROW + '</em></a>') if p["cat"] == "ai" else \
               ('<a class="bl-side__cta" href="' + wa("أهلاً زياد، عايزك تراجع متجري: ") + '" target="_blank" rel="noopener"><b>متجرك مش بيبيع؟</b><span>ابعتلي اللينك وأقولك فين المشكلة</span><em><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> كلمني واتساب</em></a>')
    body = f'''  <div class="bl-progress" aria-hidden="true"><i></i></div>
  <main class="bl bl--post" lang="ar" dir="rtl">
    <header class="bl-wrap bl-phead">
      <nav class="bl-crumbs" aria-label="breadcrumb"><a href="/">الرئيسية</a><span>/</span><a href="/blog">المدونة</a><span>/</span><span class="bl-cat bl-cat--{p['cat']}">{CATS[p['cat']]}</span></nav>
      <h1>{esc(p['title'])}</h1>
      <p class="bl-lead">{esc(p['desc'])}</p>
      <div class="bl-by">
        <img src="/assets/course/ziad.webp" alt="زياد عماد" width="44" height="44">
        <span><b>زياد عماد</b><small>مطوّر Shopify · 45+ متجر</small></span>
        <span class="bl-by__m"><span><i class="fa-regular fa-calendar" aria-hidden="true"></i> <time datetime="{p['date']}">{ar_date(p['date'])}</time></span><span><i class="fa-regular fa-clock" aria-hidden="true"></i> {p['read']} دقايق قراءة</span></span>
      </div>
      <figure class="bl-cover"><img src="{p['cover']}" alt="{esc(p['title'])}" width="{p['cw']}" height="{p['ch']}" fetchpriority="high" decoding="async"></figure>
    </header>
    <div class="bl-wrap bl-body">
      <aside class="bl-side">
        <details class="bl-toc" open><summary>في المقال ده</summary><ol>{tocl}</ol></details>
        {side_cta}
        <div class="bl-share"><span>شارك المقال</span><a href="{share}" target="_blank" rel="noopener" aria-label="شارك على واتساب"><i class="fa-brands fa-whatsapp"></i></a><a href="https://www.facebook.com/sharer/sharer.php?u={quote(url)}" target="_blank" rel="noopener" aria-label="شارك على فيسبوك"><i class="fa-brands fa-facebook-f"></i></a><button type="button" class="bl-copy" data-url="{url}" aria-label="انسخ اللينك"><i class="fa-solid fa-link"></i></button></div>
      </aside>
      <article class="bl-art">
{bodyhtml}
        <div class="bl-author" data-reveal>
          <img src="/assets/course/ziad.webp" alt="" width="72" height="72" loading="lazy">
          <div><b>زياد عماد</b><p>مطوّر Shopify وصانع محتوى. اشتغلت مع أكتر من 75 عميل في 13+ دولة على أكتر من 45 متجر، وبعلّم بناء المتاجر في ZE Academy.</p>
          <span class="bl-author__l"><a href="/pages/shopify">أعمالي</a><a href="/pages/course">الكورس</a><a href="https://www.youtube.com/@ziademad2023" target="_blank" rel="noopener">يوتيوب</a></span></div>
        </div>
      </article>
    </div>
    <section class="bl-wrap bl-rel">
      <h2 class="bl-h2">مقالات تانية ممكن تفيدك</h2>
      <div class="bl-grid">{''.join(card(q) for q in related[:3])}</div>
    </section>
  </main>
'''
    open(os.path.join(ROOT, "blog", p["slug"] + ".html"), "w").write(head + body + FOOT)

def card_en(p, big=False):
    return f'''<a class="bl-card" href="/en/blog/{p['slug']}" data-cat="{p['cat']}">
  <span class="bl-card__img"><img src="{p['cover']}" alt="" width="{p['cw']}" height="{p['ch']}" {'fetchpriority="high"' if big else 'loading="lazy"'} decoding="async"></span>
  <span class="bl-card__body">
    <span class="bl-meta"><span class="bl-cat bl-cat--{p['cat']}">{CATS_EN[p['cat']]}</span><i>·</i><span>{p['read']} min read</span></span>
    <strong>{esc(p['title'])}</strong>
    <span class="bl-card__desc">{esc(p['desc'])}</span>
  </span>
</a>'''

def build_index_en():
    title = "Ziad Emad's Blog | Practical Tips for Online Stores, Freelancing and AI"
    desc = "Practical articles for store owners on Shopify, WooCommerce or any platform, freelancers in any field, and anyone who wants to use AI at work."
    url = SITE + "/en/blog"
    ld = [{"@context": "https://schema.org", "@type": "Blog", "name": "Ziad Emad's Blog", "url": url, "inLanguage": "en", "author": AUTHOR,
           "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "url": f"{url}/{p['slug']}", "datePublished": p["date"]} for p in POSTS_EN]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Blog", "item": url}]}]
    head = HEAD.format(title=esc(title), desc=esc(desc), kw="Shopify blog, Shopify tips, increase store sales, ecommerce, freelancing, AI for ecommerce",
                       url=url, ogtype="website", img=SITE + POSTS_EN[0]["cover"], extra="", ld=json.dumps(ld, ensure_ascii=False), **langp("en", "/blog", "/blog", "/en/blog"))
    cats = [k for k in CATS_EN if any(p["cat"] == k for p in POSTS_EN)]
    tabs = "".join(f'<button class="bl-tab{" is-on" if k == "all" else ""}" type="button" role="tab" aria-selected="{"true" if k == "all" else "false"}" data-f="{k}" data-who="{esc(w)}" data-say="{esc(s)}">{lab}</button>' for k, lab, w, s in WHO_EN if k == "all" or k in cats)
    body = f'''  <main class="bl" lang="en" dir="ltr">
    <section class="bl-wrap bl-hero">
      <div class="bl-hero__copy">
        <h1>Practical articles <span class="bl-who">{WHO_EN[0][2]}</span></h1>
        <p class="bl-say">{WHO_EN[0][3]}</p>
      </div>
      <div class="bl-tabs" role="tablist">{tabs}</div>
    </section>
    <section class="bl-wrap">
      <div class="bl-grid">
        {''.join(card_en(p, i == 0) for i, p in enumerate(POSTS_EN))}
      </div>
    </section>
    <section class="bl-wrap bl-duo">
      <a class="bl-duo__c" href="/pages/shopify"><i class="fa-brands fa-shopify" aria-hidden="true"></i><b>Have a brand?</b><span>A new store or a redesign of your current one, built to sell.</span><em>See stores I've built {ARROW}</em></a>
      <a class="bl-duo__c bl-duo__c--g" href="/pages/contact"><i class="fa-regular fa-comments" aria-hidden="true"></i><b>Let's talk</b><span>Tell me about your project and I'll reply with a clear plan.</span><em>Contact me {ARROW}</em></a>
    </section>
  </main>
'''
    os.makedirs(os.path.join(ROOT, "en", "blog"), exist_ok=True)
    open(os.path.join(ROOT, "en", "blog", "index.html"), "w").write(head + body + FOOT)

def build_post_en(p):
    url = f"{SITE}/en/blog/{p['slug']}"
    bodyhtml = p["body"].strip()
    toc = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', bodyhtml)
    bodyhtml = re.sub(r"\{\{cta:(\w+)\}\}", lambda m: cta_en(m.group(1), p), bodyhtml)
    words = len(re.sub(r"<[^>]+>", " ", bodyhtml).split())
    ld = [{"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
           "image": [SITE + p["cover"]], "datePublished": p["date"], "dateModified": p.get("updated", p["date"]),
           "inLanguage": "en", "wordCount": words, "mainEntityOfPage": url, "author": AUTHOR,
           "publisher": {"@type": "Person", "name": "Ziad Emad", "url": SITE}},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/en/blog"},
              {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]}]
    extra = f'\n  <meta property="article:published_time" content="{p["date"]}" />\n  <meta property="article:author" content="Ziad Emad" />\n  <link rel="preload" as="image" href="{p["cover"]}" />'
    head = HEAD.format(title=esc(p["title"] + " | Ziad Emad"), desc=esc(p["desc"]), kw=esc(p["kw"]), url=url, ogtype="article",
                       img=SITE + p["cover"], extra=extra, ld=json.dumps(ld, ensure_ascii=False),
                       **langp("en", f"/blog/{p['slug']}", f"/blog/{p['slug']}", f"/en/blog/{p['slug']}"))
    tocl = "".join(f'<li><a href="#{i}">{re.sub(r"<[^>]+>", "", t)}</a></li>' for i, t in toc)
    related = [q for q in POSTS_EN if q["slug"] != p["slug"]]
    related.sort(key=lambda q: q["cat"] != p["cat"])
    share = wa(p["title"] + " " + url)
    side_cta = ('<a class="bl-side__cta" href="' + wa("Hi Ziad, I would like you to review my store: ") + '" target="_blank" rel="noopener"><b>Store not selling?</b><span>Send me the link and I\'ll tell you where the problem is</span><em><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Message me</em></a>') if p["cat"] == "owners" else \
               ('<a class="bl-side__cta" href="/pages/shopify"><b>Shopify stores I\'ve built</b><span>45+ stores in 13+ countries</span><em>See my work ' + ARROW + '</em></a>')
    body = f'''  <div class="bl-progress" aria-hidden="true"><i></i></div>
  <main class="bl bl--post" lang="en" dir="ltr">
    <header class="bl-wrap bl-phead">
      <nav class="bl-crumbs" aria-label="breadcrumb"><a href="/">Home</a><span>/</span><a href="/en/blog">Blog</a><span>/</span><span class="bl-cat bl-cat--{p['cat']}">{CATS_EN[p['cat']]}</span></nav>
      <h1>{esc(p['title'])}</h1>
      <p class="bl-lead">{esc(p['desc'])}</p>
      <div class="bl-by">
        <img src="/assets/course/ziad.webp" alt="Ziad Emad" width="44" height="44">
        <span><b>Ziad Emad</b><small>Shopify developer · 45+ stores</small></span>
        <span class="bl-by__m"><span><i class="fa-regular fa-calendar" aria-hidden="true"></i> <time datetime="{p['date']}">{en_date(p['date'])}</time></span><span><i class="fa-regular fa-clock" aria-hidden="true"></i> {p['read']} min read</span></span>
      </div>
      <figure class="bl-cover"><img src="{p['cover']}" alt="{esc(p['title'])}" width="{p['cw']}" height="{p['ch']}" fetchpriority="high" decoding="async"></figure>
    </header>
    <div class="bl-wrap bl-body">
      <aside class="bl-side">
        <details class="bl-toc" open><summary>In this article</summary><ol>{tocl}</ol></details>
        {side_cta}
        <div class="bl-share"><span>Share</span><a href="{share}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a><a href="https://www.facebook.com/sharer/sharer.php?u={quote(url)}" target="_blank" rel="noopener" aria-label="Share on Facebook"><i class="fa-brands fa-facebook-f"></i></a><button type="button" class="bl-copy" data-url="{url}" aria-label="Copy link"><i class="fa-solid fa-link"></i></button></div>
      </aside>
      <article class="bl-art">
{bodyhtml}
        <div class="bl-author" data-reveal>
          <img src="/assets/course/ziad.webp" alt="" width="72" height="72" loading="lazy">
          <div><b>Ziad Emad</b><p>Shopify developer and content creator. I've worked with 75+ clients in 13+ countries on 45+ stores.</p>
          <span class="bl-author__l"><a href="/pages/shopify">My work</a><a href="/pages/contact">Contact</a><a href="https://www.youtube.com/@ziademad2023" target="_blank" rel="noopener">YouTube</a></span></div>
        </div>
      </article>
    </div>
    <section class="bl-wrap bl-rel">
      <h2 class="bl-h2">More articles you might like</h2>
      <div class="bl-grid">{''.join(card_en(q) for q in related[:3])}</div>
    </section>
  </main>
'''
    open(os.path.join(ROOT, "en", "blog", p["slug"] + ".html"), "w").write(head + body + FOOT)

def sitemap():
    path = os.path.join(ROOT, "sitemap.xml"); sm = open(path).read()
    sm = re.sub(r"\s*<url>\s*<loc>https://ziademad\.co/(en/)?blog[^<]*</loc>.*?</url>", "", sm, flags=re.S)
    last = max(p.get("updated", p["date"]) for p in POSTS)
    items = [f"  <url>\n    <loc>{SITE}/blog</loc>\n    <lastmod>{last}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>"]
    items += [f"  <url>\n    <loc>{SITE}/blog/{p['slug']}</loc>\n    <lastmod>{p.get('updated', p['date'])}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>" for p in POSTS]
    items += [f"  <url>\n    <loc>{SITE}/en/blog</loc>\n    <lastmod>{last}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>"]
    items += [f"  <url>\n    <loc>{SITE}/en/blog/{p['slug']}</loc>\n    <lastmod>{p.get('updated', p['date'])}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>" for p in POSTS_EN]
    sm = sm.replace("</urlset>", "\n".join(items) + "\n</urlset>")
    open(path, "w").write(sm)

if __name__ == "__main__":
    build_index()
    for p in POSTS: build_post(p)
    build_index_en()
    for p in POSTS_EN: build_post_en(p)
    sitemap()
    print("built", 2 + len(POSTS) + len(POSTS_EN), "pages")
