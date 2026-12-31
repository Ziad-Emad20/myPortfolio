import asyncio, os, sys
from playwright.async_api import async_playwright
sys.path.insert(0, '/home/claude/myportfolio/tools/blog')
from posts import POSTS
from posts_en import POSTS_EN
EN = len(sys.argv) > 1 and sys.argv[1] == 'en'
R = '/home/claude/myportfolio'
F = 'file:///tmp/fnt/node_modules/@fontsource'
CAT = {'owners': ('لأصحاب البراندات', '#ffd166'), 'learn': ('اتعلم Shopify', '#4ade80'), 'freelance': ('فريلانس', '#89b7ff'), 'ai': ('AI', '#d8b4fe')}
SHORT = {
 'shopify-store-not-selling': ('زيارات كتير', 'ومبيعات قليلة؟', '10 أسباب وإزاي تصلحها'),
 'which-ai-for-what': ('أنهي AI', 'تستخدم في إيه؟', 'ChatGPT ولا Claude ولا Gemini'),
 'freelancing-first-client': ('ابدأ فريلانس', 'وجيب أول عميل', 'لأي مجال، خطوة بخطوة'),
 'product-page-that-sells': ('صفحة المنتج', 'اللي بتبيع', '12 حاجة لازم تكون فيها'),
 'learn-shopify-from-zero': ('اتعلم Shopify', 'من الصفر', 'الخريطة كاملة لـ 2027'),
 'ai-prompts-for-store-owners': ('10 برومبتس', 'لصاحب المتجر', 'انسخ واستخدم'),
 'freelance-pricing': ('سعّر شغلك', 'من غير ما تبخس نفسك', 'دليل الفريلانسر'),
 'increase-average-order-value': ('زوّد متوسط', 'قيمة الأوردر', '7 طرق بتشتغل'),
 'build-shopify-store-with-ai': ('ابني متجرك', 'بالـ AI صح', 'من البريف للنشر'),
 'before-you-hire-store-developer': ('قبل ما تدفع', 'لحد يعملك متجر', '10 أسئلة لازم تسألها'),
 'difficult-clients': ('العميل الصعب', 'من غير وجع دماغ', 'إزاي تقفل المشروع'),
}
SHORT_EN = {
 'shopify-store-not-selling': ('Lots of traffic,', 'few sales?', '10 reasons and how to fix them'),
 'which-ai-for-what': ('Which AI', 'for what?', 'ChatGPT, Claude or Gemini'),
 'freelancing-first-client': ('Start freelancing', 'land client #1', 'Any skill, step by step'),
 'product-page-that-sells': ('The product page', 'that sells', '12 things it needs'),
 'ai-prompts-for-store-owners': ('10 AI prompts', 'for store owners', 'Copy and paste'),
 'freelance-pricing': ('Price your work', 'with confidence', 'A freelancer\'s guide'),
 'increase-average-order-value': ('Raise your', 'average order', '7 methods that work'),
 'build-shopify-store-with-ai': ('Build your store', 'with AI, right', 'From brief to launch'),
 'before-you-hire-store-developer': ('Before you hire', 'a store developer', '10 questions to ask'),
 'difficult-clients': ('Difficult clients', 'without the stress', 'How to finish the project'),
}
CAT_EN = {'owners': 'For brand owners', 'learn': 'Learn Shopify', 'freelance': 'Freelancing', 'ai': 'AI'}
SHOT = {
 'shopify-store-not-selling': ('projects/nsg-desktop.webp', 'projects/nsg-cart.webp'),
 'which-ai-for-what': ('course/velis-d.webp', 'course/velis-m.webp'),
 'freelancing-first-client': ('projects/legends-desktop.webp', 'projects/legends-mobile.webp'),
 'product-page-that-sells': ('projects/scrubio-product-desktop.webp', 'projects/nsg-pdp.webp'),
 'learn-shopify-from-zero': ('projects/ottomani-desktop.webp', 'projects/ottomani-mobile.webp'),
 'ai-prompts-for-store-owners': ('projects/bananaa-desktop.webp', 'projects/bananaa-mobile.webp'),
 'freelance-pricing': ('projects/namarq-desktop.webp', 'projects/namarq-mobile.webp'),
 'increase-average-order-value': ('projects/essence-desktop.webp', 'projects/essence-mobile.webp'),
 'build-shopify-store-with-ai': ('projects/oneandall-desktop.webp', 'projects/oneandall-mobile.webp'),
 'before-you-hire-store-developer': ('projects/furnfit-desktop.webp', 'projects/furnfit-mobile.webp'),
 'difficult-clients': ('projects/sis-desktop.webp', 'projects/sis-mobile.webp'),
}
CSS = f'''
@font-face{{font-family:Cairo;font-weight:700;src:url({F}/cairo/files/cairo-arabic-700-normal.woff2)}}
@font-face{{font-family:Cairo;font-weight:900;src:url({F}/cairo/files/cairo-arabic-900-normal.woff2)}}
@font-face{{font-family:Pop;font-weight:700;src:url({F}/poppins/files/poppins-latin-700-normal.woff2)}}
@font-face{{font-family:Pop;font-weight:800;src:url({F}/poppins/files/poppins-latin-800-normal.woff2)}}
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:675px;overflow:hidden;font-family:Pop,Cairo,sans-serif;color:#fff;background:#03040f}}
.c{{position:relative;width:1200px;height:675px;overflow:hidden;direction:rtl;
 background:radial-gradient(700px 520px at 18% 60%,rgba(0,81,255,.45),transparent 65%),radial-gradient(520px 380px at 92% 0%,rgba(61,123,255,.28),transparent 70%),linear-gradient(160deg,#04061a,#01013b 60%,#000 100%)}}
.grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(124,151,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(124,151,255,.07) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(800px 500px at 25% 55%,#000,transparent 75%)}}
.tx{{position:absolute;top:0;bottom:0;right:64px;width:520px;display:flex;flex-direction:column;justify-content:center;gap:18px}}
.cat{{align-self:flex-start;height:40px;padding:0 18px;border-radius:999px;display:inline-flex;align-items:center;font:700 19px Pop,Cairo;border:1.5px solid currentColor;background:rgba(255,255,255,.04)}}
h1{{font:900 70px/1.18 Pop,Cairo;letter-spacing:-.5px}}
h1 span{{display:block;white-space:nowrap}}
h1 .a{{color:transparent;background:linear-gradient(90deg,#89b7ff,#3d7bff);-webkit-background-clip:text;background-clip:text}}
.sub{{font:700 26px Pop,Cairo;color:rgba(224,232,255,.72)}}
.by{{display:flex;align-items:center;gap:12px;margin-top:10px;font:700 19px Pop,Cairo;color:rgba(224,232,255,.8)}}
.by img{{width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #3d7bff}}
.by b{{font:800 19px Pop;color:#fff;direction:ltr}}
.dv{{position:absolute;left:46px;top:112px;width:520px;direction:ltr}}
.lap{{position:relative;padding:9px 9px 13px;border-radius:16px 16px 6px 6px;background:#0a0d18;box-shadow:0 0 0 1.5px rgba(160,180,255,.28),0 40px 80px rgba(0,0,0,.6),0 0 90px rgba(0,81,255,.25);transform:perspective(1400px) rotateY(14deg) rotateX(4deg)}}
.lap .scr{{height:300px;border-radius:6px;background-size:cover;background-position:top center}}
.base{{width:112%;height:16px;margin:-2px 0 0 -6%;border-radius:2px 2px 16px 16px;background:linear-gradient(180deg,#2c3354,#12162a);transform:perspective(1400px) rotateY(14deg)}}
.ph{{position:absolute;right:-28px;top:120px;width:150px;height:310px;padding:6px;border-radius:26px;background:#0a0d18;box-shadow:0 0 0 1.5px rgba(160,180,255,.3),0 30px 60px rgba(0,0,0,.6);transform:rotate(5deg)}}
.ph .scr{{width:100%;height:100%;border-radius:20px;background-size:cover;background-position:top center}}

.c.en{{direction:ltr}}
.c.en .tx{{right:auto;left:64px}}
.c.en .dv{{left:auto;right:64px;width:500px}}
.c.en h1{{font-size:64px;letter-spacing:-1px}}
.c.en .lap{{transform:perspective(1400px) rotateY(-14deg) rotateX(4deg)}}
.c.en .base{{transform:perspective(1400px) rotateY(-14deg)}}
.c.en .ph{{right:auto;left:-28px;transform:rotate(-5deg)}}
.c.en .by b{{margin-left:4px}}
.tag{{position:absolute;left:58px;bottom:44px;font:800 20px Pop;color:rgba(224,232,255,.55);direction:ltr}}
'''
def page(p):
    a, b, s = (SHORT_EN if EN else SHORT)[p['slug']]; cat, col = CAT[p['cat']]; d, m = SHOT[p['slug']]
    if EN: cat = CAT_EN[p['cat']]
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="c{' en' if EN else ''}"><div class="grid"></div>
<div class="dv"><div class="lap"><div class="scr" style="background-image:url(file://{R}/assets/{d})"></div></div><div class="base"></div>
<div class="ph"><div class="scr" style="background-image:url(file://{R}/assets/{m})"></div></div></div>
<div class="tx"><span class="cat" style="color:{col}">{cat}</span><h1><span>{a}</span><span class="a">{b}</span></h1><p class="sub">{s}</p>
<script>document.fonts.ready.then(()=>{{const h=document.querySelector('h1');let s=parseInt(getComputedStyle(h).fontSize);while(h.scrollWidth>522&&s>40){{s-=2;h.style.fontSize=s+'px'}}document.body.dataset.ok=1}})</script><div class="by"><img src="file://{R}/assets/course/ziad.webp"><span>{'Ziad Emad' if EN else 'زياد عماد'}</span><b>ziademad.co</b></div></div></div></body></html>'''
async def main():
    os.makedirs(R + '/assets/blog/en', exist_ok=True)
    LIST = [dict(q, cat=next(p['cat'] for p in POSTS if p['slug'] == q['slug'])) for q in POSTS_EN] if EN else POSTS
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={'width': 1200, 'height': 675})
        for p in LIST:
            f = f'/tmp/cover-{p["slug"]}.html'; open(f, 'w').write(page(p))
            await pg.goto('file://' + f); await pg.wait_for_function('document.body.dataset.ok'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'/tmp/cover-{p["slug"]}.png')
        await b.close()
    from PIL import Image
    for p in LIST:
        Image.open(f'/tmp/cover-{p["slug"]}.png').convert('RGB').save(f'{R}/assets/blog/{"en/" if EN else ""}{p["slug"]}.webp', quality=86)
asyncio.run(main())
print('done')
