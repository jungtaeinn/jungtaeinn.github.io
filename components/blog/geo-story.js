
// The original presentation runs inside a scoped subtree on the blog page.
export function mountStory(page) {
const cleanup = [];
const controller = new AbortController();
const { signal } = controller;
const phone = matchMedia('(max-width: 640px), (pointer: coarse)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scale = () => page.getBoundingClientRect().width / 1440;
const jump = el => window.scrollTo({
  top: scrollY + el.getBoundingClientRect().top - 76,
  behavior: reduce ? 'instant' : 'smooth'
});
/** Keep the example readable as a static result when motion is disabled or the tour is offscreen. */
function startSearchDemo(root) {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const cards = Array.from(root.querySelectorAll('.search-window'));
    let first = 0;
    let opening = true;
    let visible = false;
    let timer;
    function place() {
        cards.forEach((card, i) => {
            const delta = (i - first + cards.length) % cards.length;
            card.dataset.position = String(delta > 2 ? delta - cards.length : delta);
            delete card.dataset.phase;
        });
    }
    function play(delay) {
        const card = cards[first];
        const input = card?.querySelector('.engine-typed');
        if (!card || !input)
            return;
        const letters = Array.from(card.querySelector('.engine-prompt')?.textContent ?? '');
        let count = 0;
        input.textContent = '';
        card.dataset.phase = 'typing';
        function type() {
            if (!input || !card)
                return;
            input.textContent = letters.slice(0, ++count).join('');
            if (count < letters.length) {
                const pause = letters[count] === ' ' ? 65 : 0;
                timer = window.setTimeout(type, 1100 / letters.length + pause);
                return;
            }
            timer = window.setTimeout(() => {
                card.dataset.phase = 'searching';
                timer = window.setTimeout(() => {
                    card.dataset.phase = 'result';
                    timer = window.setTimeout(() => {
                        root.toggleAttribute('data-first-slide', opening);
                        first = (first + 1) % cards.length;
                        place();
                        play(opening ? 590 : 750);
                        opening = false;
                    }, 3650);
                }, 580);
            }, 290);
        }
        timer = window.setTimeout(type, delay);
    }
    function sync() {
        window.clearTimeout(timer);
        opening = true;
        root.removeAttribute('data-first-slide');
        place();
        if (visible && !media.matches && !document.hidden)
            play(120);
    }
    const observer = new IntersectionObserver(([entry]) => {
        visible = (entry?.intersectionRatio ?? 0) >= 0.56;
        sync();
    }, { threshold: 0.56 });
    place();
    const bridge = root.querySelector('.story-bridge');
    const brush = new IntersectionObserver(([entry]) => {
        bridge?.toggleAttribute('data-visible', (entry?.intersectionRatio ?? 0) >= 0.95);
    }, { threshold: 0.95 });
    if (bridge)
        brush.observe(bridge);
    observer.observe(root);
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
        brush.disconnect();
        observer.disconnect();
        window.clearTimeout(timer);
        media.removeEventListener('change', sync);
        document.removeEventListener('visibilitychange', sync);
    };
}
/** One selection drives the tablet, text, and expanded view, including after a scroll jump. */
function updateTour(track, progress) {
    const count = Number(track.dataset.count);
    const step = Math.min(count - 1, Math.floor(Math.max(0, progress) * count));
    // Do not spend the first highlight while the tablet is still below the viewport.
    const inView = progress >= -0.035 && progress <= 1.08;
    if (track.hasAttribute('data-in-view') !== inView)
        track.toggleAttribute('data-in-view', inView);
    // Update continuously, even when the active slide has not changed.
    const meter = inView || track.hasAttribute('data-meter-visible')
        ? track.querySelector('.tour-meter')
        : null;
    if (meter) {
        const travel = Math.min(1, Math.max(0, progress)) * count;
        meter.style.setProperty('--travel', String(travel));
        if (track.dataset.tour === 'flow') {
            track
                .querySelector('.flow-stage')
                ?.style.setProperty('--arc', String(Math.min(3, travel)));
        }
        track.toggleAttribute('data-meter-visible', progress >= -0.015 && progress <= 1.025);
    }
    if (track.dataset.tour === 'studio') {
        // Sweep through face-on during creation, then keep the results readable.
        const t = Math.max(0, Math.min(1, progress * 2.5));
        const angle = -42 + 62 * t * t * (3 - 2 * t);
        track
            .querySelector('.studio-tablet')
            ?.style.setProperty('--tilt', angle.toFixed(2) + 'deg');
    }
    const current = Number(track.dataset.step);
    if (current === step)
        return;
    // Ignore small oscillations around the same boundary on inertial trackpads.
    if (Math.abs(current - step) === 1 &&
        Math.abs(progress * count - Math.max(current, step)) < 0.015)
        return;
    if (meter &&
        inView &&
        Number.isFinite(current) &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        meter.animate([{ opacity: 1 }, { opacity: 0.12, offset: 0.28 }, { opacity: 1 }], {
            duration: 380,
            easing: 'ease-in-out',
        });
    }
    // Fade only the outgoing frame over the new one. Do not keep hidden
    // slides composited or clone their images on memory-limited phones.
    if (mobileLayout.matches && !reduce && inView && Number.isFinite(current)) {
        const old = track.querySelector('.tour-frame[aria-hidden="false"]');
        if (old) {
            old.style.display = 'block';
            old.inert = true;
            const fade = old.animate(
                [{opacity:1,zIndex:2},{opacity:0,zIndex:2}],
                {duration:240,easing:'ease-in-out'}
            );
            fade.onfinish = fade.oncancel = () => {
                old.style.removeProperty('display');
                old.inert = false;
            };
        }
    }
    track.dataset.direction = current > step ? 'back' : 'forward';
    track.dataset.step = String(step);
    const group=sceneImages.get(track.querySelector('.tour-glass'));
    if(group)refreshImages(group);
    for (const button of track.querySelectorAll('button[data-frame]')) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.frame) === (track.dataset.tour === 'flow' ? step % 3 : step)));
    }
    for (const group of track.querySelectorAll('.tour-glass, .tour-scenes, .flow-slides')) {
        Array.from(group.children).forEach((child, i) => {
            child.setAttribute('aria-hidden', String(i !== step));
        });
    }
}
// Each mobile rail holds one screen in place while its steps advance.
function scrollRange(track, sticky, zoom) {
    const rail = sticky.closest('.geo-rail');
    const rect = (rail || track).getBoundingClientRect();
    const panel = rail ? rail.firstElementChild : sticky;
    return {
        distance: parseFloat(getComputedStyle(panel).top) * zoom - rect.top,
        travel: Math.max(1, rect.height - panel.getBoundingClientRect().height)
    };
}
/** Move to the selected result on the same scroll track as the tablet and notes. */
function selectChannel(button) {
    const track = button.closest('.tour-track');
    const sticky = button.closest('.tour-sticky');
    if (!track || !sticky)
        return;
    const progress = (Number(button.dataset.frame) + 0.5) / Number(track.dataset.count);
    const {distance, travel} = scrollRange(track, sticky, scale());
    cancelSwipe();
    // Explicit channel selections should not wait for a scroll transition.
    pacing.delete(track);
    window.scrollTo({top:scrollY - distance + travel*progress, behavior:'instant'});
}
/** Play the visible example until the viewer chooses a frame. */
function startCycle(root, select) {
    const tabs = Array.from(root.querySelectorAll('button[aria-pressed]'));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (root.matches('.remeasure'))
        return bindMeasurement(root, tabs, motion, select);
    const once = root.matches('.faq-compare');
    let timer;
    let visible = false;
    let manual = false;
    let index = 0;
    function schedule() {
        window.clearTimeout(timer);
        delete root.dataset.playing;
        if (!visible || manual || motion.matches || document.hidden || (once && index === 1))
            return;
        root.dataset.playing = 'true';
        timer = window.setTimeout(() => {
            index = (index + 1) % tabs.length;
            select(index);
            schedule();
        }, once ? 3500 : 6000);
    }
    function choose(event) {
        manual = true;
        index = tabs.indexOf(event.currentTarget);
        select(index);
        schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry)
            return;
        visible = entry.intersectionRatio >= 0.55;
        // Pause offscreen without discarding the reader's selection.
        schedule();
    }, { threshold: [0, 0.55] });
    observer.observe(root);
    tabs.forEach((tab) => {
        tab.addEventListener('click', choose);
    });
    motion.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    return () => {
        observer.disconnect();
        window.clearTimeout(timer);
        tabs.forEach((tab) => {
            tab.removeEventListener('click', choose);
        });
        motion.removeEventListener('change', schedule);
        document.removeEventListener('visibilitychange', schedule);
    };
}
// Entering the comparison starts one timed pass. Scroll distance never drives playback.
function bindMeasurement(root, tabs, motion, select) {
    let started = false;
    let frame = 0;
    let progress = 0;
    let target = 0;
    let count = 0;
    function render(value) {
        progress = value;
        // The tab settles while the remaining citations light up in sequence.
        const x = Math.min(1, value / 0.58);
        root.style.setProperty('--reveal', String(x * x * (3 - 2 * x)));
        const next = [0.29, 0.5, 0.71, 0.92].filter((stop) => value >= stop).length;
        if (next !== count)
            select(next);
        count = next;
    }
    function play(to, hold = 0) {
        cancelAnimationFrame(frame);
        target = to;
        if (motion.matches || progress === to) {
            render(to);
            return;
        }
        const from = progress;
        const start = performance.now() + hold;
        const duration = (to ? 2100 : 850) * Math.abs(to - from);
        function tick(now) {
            const t = Math.min(1, Math.max(0, (now - start) / duration));
            if (t > 0)
                render(from + (to - from) * t);
            if (t < 1)
                frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry)
            return;
        if (!entry.isIntersecting) {
            cancelAnimationFrame(frame);
            if (started) render(target);
        }
        else if (!started && entry.intersectionRatio >= 0.85) {
            started = true;
            play(1, 1800);
        }
    }, { threshold: [0, 0.85] });
    function choose(event) {
        started = true;
        play(Number(event.currentTarget === tabs[1]));
    }
    function motionChanged() {
        if (motion.matches)
            play(target);
    }
    observer.observe(root);
    tabs.forEach((tab) => tab.addEventListener('click', choose));
    motion.addEventListener('change', motionChanged);
    return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        motion.removeEventListener('change', motionChanged);
        tabs.forEach((tab) => tab.removeEventListener('click', choose));
    };
}
/** Reveal once so returning to a chapter does not replay its entrance. */
function observeReveal(row) {
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry)
            return;
        if (entry.intersectionRatio >= 0.95)
            row.dataset.ready = 'true';
    }, { threshold: [0, 0.95] });
    observer.observe(row);
    return () => {
        observer.disconnect();
    };
}

page.querySelector('.film-guide').onclick=()=>{
  const first=page.querySelector('.geo-rail') || page.querySelector('main .sheet');
  first.tabIndex=-1;
  first.focus({preventScroll:true});
  if(cards.length){
    const {distance}=scrollRange(cards[0].rail,cards[0].panel,scale());
    window.scrollTo({top:scrollY-distance,behavior:reduce?'instant':'smooth'});
  }else jump(first);
};
page.querySelector('.measure-home').onclick=()=>jump(page);
// Text and accessibility labels from the English edition of the same ten chapters.
const elements = page.querySelectorAll('main *');
const translations = [[0,"aria-label","Screen 1"],[2,0,"Is our brand in the answer?"],[3,0,"When customers ask for advice, compare "],[3,1," in these illustrative searches."],[4,0,"which brands appear"],[7,"aria-label","Illustrative AI searches"],[13,0,"When should I use a cream after cleansing?"],[16,1," Concentrated Ginseng Cream"],[17,0,"Sulwhasoo"],[29,0,"When should I use a cream after cleansing?"],[31,0,"How can I help?"],[38,1,"Searching"],[45,0,"Use cream after your serum. For tightness after washing, consider this option."],[48,1," Concentrated Ginseng Cream"],[49,0,"Sulwhasoo"],[64,0,"＋ Ask anything"],[76,0,"Suggest an overnight hydration mask."],[79,1," Water Sleeping Mask"],[80,0,"LANEIGE"],[89,0,"Suggest an overnight hydration mask."],[91,1,"What can I help with?"],[99,1,"Searching"],[109,1," Water Sleeping Mask"],[110,0,"LANEIGE"],[111,0,"Use this mask last at night and rinse it off in the morning."],[126,2,"Tools"],[127,0,"Ask anything"],[140,0,"Lightweight cushion foundation"],[143,1," Black Cushion Foundation"],[144,0,"HERA"],[149,0,"Lightweight cushion foundation"],[156,0,"AI Mode"],[157,0,"All"],[158,0,"Images"],[159,0,"Shopping"],[160,0,"Videos"],[161,0,"News"],[162,1,"Searching"],[169,1,"AI Mode"],[173,1," Black Cushion Foundation"],[174,0,"HERA"],[175,0,"Pat on a thin layer with a puff. Add coverage only where needed."],[178,1,"HERA Official site · hera.com ↗"],[180,0,"Ask a follow-up"],[189,0,"Find a hydrating serum in the reviews."],[192,1," Green Tea Seed Hyaluronic Serum"],[193,0,"innisfree"],[205,0,"Find a hydrating serum in the reviews."],[207,1,"Review analysis"],[214,0,"● Review analysis "],[218,1," Green Tea Seed Hyaluronic Serum"],[219,0,"innisfree"],[220,0,"Reviewers mention hydration and a lightweight texture together."],[232,0,"Moisturizer for dry skin"],[235,1," ATOBARRIER365 Cream"],[236,0,"AESTURA"],[241,0,"Moisturizer for dry skin"],[246,0,"All"],[247,0,"Shopping"],[248,0,"Images"],[249,0,"Blogs"],[250,0,"News"],[251,1,"Searching"],[258,1,"AI Briefing"],[262,1," ATOBARRIER365 Cream"],[263,0,"AESTURA"],[264,0,"This moisturizer for dry skin goes on last in your routine."],[267,1,"AESTURA Official site · aestura.com ↗"],[269,0,"Show more ﹀"],[275,0,"Which matte tint should I pack?"],[278,1," Fixing Tint"],[279,0,"ETUDE"],[291,0,"Which matte tint should I pack?"],[293,0,"Ask anything"],[300,1,"Searching"],[309,1," Fixing Tint"],[310,0,"ETUDE"],[311,0,"Tap onto the center of your lips for a soft matte finish."],[326,0,"＋ Ask anything"],[333,0,"How can our brand become "],[334,0,"part of that answer?"],[338,"aria-label","Screen 2"],[340,0,"It starts with\n"],[340,1,"."],[341,0,"the customer’s voice"],[364,0,"Social posts, comments and purchase reviews reveal "],[364,1,"."],[365,0,"when customers look for a product and what they need"],[369,2," my cheeks feel tight.”"],[370,0,"Sample social post"],[371,0,"After cleansing,"],[372,1,"“I bought the cream. "],[373,0,"Sample product review"],[374,0,"Before or after serum?"],[375,"aria-label","Screen 3"],[379,0,"Three services. One GEO cycle."],[381,0,"Customer questions and draft content guide the product information on the official site."],[382,0,"Connect product information and evidence in the page markup, then check what AI cites."],[383,0,"AI engines may recommend the same cream but cite different sources for directions."],[384,0,"Return to customer reviews with the citation results. What about applying cream before makeup?"],[406,0,"Discover what customers ask."],[407,0,"Find questions in social posts and reviews, like when to apply cream, and create content AI can cite."],[413,0,"Structure product data."],[414,0,"Extract product names, ingredients, benefits and directions from text and images. Link each claim to its evidence."],[420,0,"Check what AI cites."],[421,0,"Compare brand mentions and sources across AI answers. Use the differences to plan the next piece of content."],[427,"aria-label","Screen 4"],[432,0,"Customer intent analysis"],[433,0,"When does dry skin\nbecome a concern?"],[434,0,"We group similar experiences to find "],[434,1,". We call this a category entry point (CEP). Trends show how often it comes up."],[435,0,"the moment someone needs a cream after cleansing"],[444,"alt","Daily briefing"],[446,"alt","Customer needs"],[452,0,"Customer needs"],[454,1,"Customer situation"],[456,0,"Mentions ↓"],[473,"alt","Trend details"],[479,0,"Trend details"],[483,0,"Weekly mentions"],[484,0,"Selected period　"],[511,0,"Mentions by channel"],[533,0,"What stands out today?"],[535,0,"Daily briefing"],[536,0,"Social posts and reviews reveal a common need. People want to wash their face without leaving it dry or tight."],[537,0,"See how similar experiences are grouped."],[539,0,"When do customers look for our products?"],[541,0,"Customer needs"],[542,0,"“My cheeks feel tight after washing.” Similar reviews point to one moment — tightness after cleansing."],[543,0,"Open this need to see how often it comes up."],[545,0,"Is this a recurring need?"],[547,0,"Trend details"],[548,0,"Weekly trends and channel counts show when and where the concern came up."],[549,0,"That suggests a topic. When should I apply cream after washing?"],[550,0,"Service screenshot"],[552,0,"View full screen"],[557,"aria-label","View full screen"],[559,0,"Service screenshot"],[560,0,"Close ×"],[562,"alt","Daily briefing"],[563,"aria-label","Screen 5"],[570,1,""],[571,1,"Customer questions"],[574,0,"become brand stories."],[575,0,"Connect that need to Sulwhasoo Concentrated Ginseng Cream. Content Studio creates "],[575,1," for the team to review."],[576,0,"drafts and images for each channel"],[584,"alt","Content Studio"],[589,0,"Create an editorial"],[590,0,"Sulwhasoo Concentrated Ginseng Cream"],[592,1,"Identify the question"],[594,1,"Write the article"],[596,1,"Place the product image"],[605,"alt","Sulwhasoo Concentrated Ginseng Cream"],[667,0,"Cream before or after serum?"],[668,0,"After cleansing, apply toner and serum. Finish by smoothing cream evenly over your face."],[669,"alt","Sulwhasoo Concentrated Ginseng Cream"],[670,"aria-label","Sample draft"],[679,0,"Which product fits this need?"],[681,0,"Content Studio"],[682,0,"Pair the approved need with Sulwhasoo Concentrated Ginseng Cream. Draft a guide to when to use it after cleansing."],[683,0,"Turn that question into an editorial."],[685,0,"A customer question becomes an article."],[687,0,"Create content"],[688,0,"Should you moisturize after washing or before bed? The question becomes the headline. A product image accompanies the routine."],[689,0,"Open the draft to review it."],[691,0,"Connect customer needs to your products."],[694,0,"Review the article and product photo together. This draft addresses when to moisturize in cold weather."],[695,0,"What would this look like as a Reel?"],[697,0,"Show how to use the product in a Reel."],[699,0,"Instagram production guide"],[700,0,"A 30-second Reel shows the cream being warmed between fingertips, smoothed over the cheek and pressed in gently."],[701,0,"What should viewers see first on TikTok?"],[703,0,"Plan the opening shot and captions."],[705,0,"TikTok production guide"],[706,0,"Open on the jar, then cut to the amount and texture on a fingertip. Each shot pairs its timing with on-screen copy."],[707,0,"Turn the timing question into an FAQ."],[709,0,"Answer customers’ questions directly."],[712,0,"Should cream go before or after essence? A short answer is ready for the product page."],[713,0,"Now structure product details, directions and supporting evidence for AI."],[714,0,"Sample draft"],[715,0,"Production guide · Storyboard and caption excerpts"],[716,0,"Service screenshot"],[717,0,"Illustrative creation sequence"],[719,0,"View full screen"],[727,"aria-label","View full screen"],[729,0,"Service screenshot"],[730,0,"Close ×"],[732,"alt","Content Studio"],[733,"aria-label","Screen 6"],[738,0,"Structured product data"],[739,0,"Make product details\neasier for AI to read."],[740,0,"Schema AI Agent reads product pages and images to identify\n"],[740,1,"\nSchema markup tells AI what each detail means\nand links it to supporting evidence, such as test results."],[741,0,"product names, ingredients, benefits and directions."],[744,"alt","Sulwhasoo Concentrated Ginseng Cream"],[746,0,"Who is it for?"],[747,0,"Audience and benefits"],[749,0,"What supports the claims?"],[750,0,"Ingredients, study results and reviews"],[752,0,"How do I use it?"],[753,0,"Routine and FAQs"],[754,"aria-label","Screen 7"],[761,0,"Schema markup example"],[762,0,"Product details, labeled for AI."],[763,0,"The agent sorts details from text and images into ingredients, benefits and directions."],[769,"alt","Sulwhasoo product detail sheet"],[772,0,"Description"],[775,0,"Audience"],[778,0,"Benefits"],[781,0,"Ingredients"],[784,0,"Study results"],[787,0,"Directions"],[790,0,"Reviews"],[791,"aria-label","Screen 8"],[797,0,"Site audit"],[798,0,"Can AI find the facts\nbehind the product?"],[799,0,"The site audit compares the product page with its structured data to check "],[799,1,"."],[800,0,"whether AI can identify the product, its ingredients, benefits and directions"],[810,"alt","Run scan"],[813,0,"Run scan"],[831,0,"Checking URL"],[832,0,"Connecting to the Sulwhasoo US store."],[834,0,"Checking crawler access"],[835,0,"Checking which pages search crawlers can read."],[837,0,"Finding key pages"],[838,0,"Locating the product and brand pages."],[840,1,"URL"],[844,1,"Crawler"],[848,1,"Pages"],[852,1,"Analysis"],[856,1,"Report"],[877,0,"Analyzing pages"],[878,0,"Comparing product copy and images with page markup."],[880,0,"Preparing report"],[881,0,"Compiling scores and recommendations for 20 checks."],[883,0,"Report ready"],[884,0,"Review the findings and suggested improvements."],[886,1,"URL"],[890,1,"Crawler"],[894,1,"Pages"],[898,1,"Analysis"],[902,1,"Report"],[911,0,"Scoring guide"],[917,0,"Area"],[918,0,"Max"],[919,0,"Earned"],[920,0,"Lost"],[921,0,"Open"],[924,0,"Technical setup"],[930,0,"Content quality"],[936,0,"Trust & evidence"],[942,0,"Customer Q&A"],[947,1,"Brand markup 10 · Main product link 2"],[948,0,"12 points lost in technical setup"],[949,"aria-label","Scoring guide"],[953,0,"Area"],[954,0,"Item"],[955,0,"Criteria"],[956,0,"Max"],[957,0,"Earned"],[958,0,"Lost"],[959,0,"Open"],[962,0,"Technical setup"],[963,0,"Access and Crawling"],[964,0,"Check that the page responds and search crawlers can access it."],[970,0,"Indexing and Canonical URL"],[971,0,"Check indexing directives and the canonical URL."],[977,0,"Page-specific JSON-LD"],[978,0,"Check the structured data for the product page."],[984,0,"Main Product Link"],[985,0,"Check whether WebPage.mainEntity references the main product."],[991,0,"Options, Offers and References"],[992,0,"Verify that each variant’s offer references the correct product."],[998,0,"Review JSON-LD Check"],[999,0,"Compare the rating and review count with the totals shown on the page."],[1005,0,"Brand Markup"],[1006,0,"Verify page and publisher identity and compare supplied title, description, image and sources."],[1012,0,"Markup and content"],[1013,0,"Compare product copy, attributes, FAQs, steps, SKU and breadcrumbs with page content."],[1020,0,"Content quality"],[1021,0,"HTML Structure"],[1022,0,"Check for a main heading, section headings and readable body text."],[1028,0,"Product Description"],[1029,0,"Compare the subjects and product features shown in images with the body text."],[1035,0,"Benefits and Effects"],[1036,0,"Check that the HTML identifies the main benefits and who they apply to."],[1042,0,"Ingredients"],[1043,0,"Check ingredient names, roles, processing methods and comparison figures."],[1049,0,"How to Use"],[1050,0,"Compare the steps, method and amount to use."],[1056,0,"Test Results"],[1057,0,"Check values, units, comparators and test grades."],[1063,0,"Information Relationships"],[1064,0,"Weight the claim checks equally across benefits, usage and tests."],[1070,0,"Brand Content and Structure"],[1071,0,"Check the headings, brand focus and whether the text covers key information shown in images."],[1078,0,"Trust & evidence"],[1079,0,"Product Information and Testing"],[1080,0,"Check price, currency and stock by sales model, and review totals. Check that test results identify the subjects and conditions."],[1086,0,"Evidence Behind Brand Research"],[1087,0,"Check when and by whom the research was conducted, how the technology relates to ingredients and where the findings originate."],[1094,0,"Customer Q&A"],[1095,0,"Product Choice and Use"],[1096,0,"Check whether the page answers questions about ingredients, benefits, usage and available sizes."],[1102,0,"Brand Values"],[1103,0,"Check that the page explains the brand’s aims, heritage, research focus and value to customers."],[1110,0,"Total"],[1117,"alt","Schema markup recommendations"],[1126,0,"FAQ example · Ginseng Cream"],[1128,0,"The usage FAQ is missing."],[1129,0,"The usage FAQ now matches."],[1132,0,"Item"],[1133,0,"On the page"],[1134,0,"Structured data"],[1136,0,"Product name"],[1137,0,"Found"],[1138,0,"Found"],[1140,0,"Directions"],[1141,0,"Found"],[1142,0,"Found"],[1144,0,"Usage FAQ"],[1145,0,"Found"],[1147,0,"Missing"],[1148,0,"Found"],[1149,0,"Cream before or after serum?"],[1150,0,"Apply the cream after your essence."],[1157,0,"Start with the official site."],[1159,0,"Site scan"],[1160,0,"Enter the US Sulwhasoo site address and select Run scan."],[1161,0,"See what AI can read on a product page."],[1163,0,"Which pages should we check?"],[1165,0,"Page discovery"],[1166,0,"After checking crawler access, the service identifies product and editorial pages."],[1167,0,"This US audit covered UV Daily Cream and About Us."],[1169,0,"Does the code match the page?"],[1171,0,"Analysis and reporting"],[1172,0,"Compare images and visible text with HTML and structured data, including product names, directions and evidence."],[1173,0,"The findings are grouped into a report."],[1175,0,"Where should we start?"],[1177,0,"Scoring guide"],[1178,0,"Product and editorial pages each carry 50 points. We track points earned, deducted and unverified across 20 items."],[1179,0,"Technical setup lost the most points. Start with the main product link."],[1181,0,"Which product does this page describe?"],[1183,0,"Schema markup recommendations"],[1184,0,"The audit could not verify a link to the main product. Compare the existing code with the proposed change."],[1185,0,"Identify UV Daily Cream as the main product in the code."],[1187,0,"One example is a usage FAQ."],[1189,0,"Ginseng Cream FAQ example"],[1190,0,"Suppose the routine appears only on the product page. Add the question and answer to the structured data."],[1192,"aria-label","Usage FAQ"],[1193,0,"Before"],[1194,0,"After"],[1196,0,"The page shows the FAQ, but the structured data omits it."],[1197,0,"The details match. Does AI now cite the official site?"],[1198,0,"Sample site check"],[1200,0,"View full screen"],[1201,0,"View all 20 scoring criteria"],[1209,"aria-label","View full screen"],[1211,0,"Sample site check"],[1212,0,"Close ×"],[1216,"alt","Run scan"],[1219,0,"Run scan"],[1224,0,"AI visibility analysis"],[1225,0,"Sulwhasoo appears.\nWho gets cited?"],[1226,0,"Ask several AI services the same question repeatedly. Check "],[1226,1," separately."],[1227,0,"brand mentions and official site citations"],[1243,0,"Illustrative answer and source"],[1245,0,"My skin feels tight after cleansing. Which cream should I use, and when?"],[1247,0,"For tightness after cleansing, consider a moisturizing cream."],[1248,1," is one option. A common routine is to apply cream after serum."],[1249,0,"Sulwhasoo Concentrated Ginseng Cream"],[1251,0,"Routine source"],[1261,0,"sulwhasoo.com · Not cited"],[1265,1,"Ask anything"],[1269,0,"Sulwhasoo mentioned"],[1270,0,"Official site not cited"],[1272,0,"Sulwhasoo was mentioned. Another brand supplied the guide."],[1280,"alt","Overview"],[1282,0,"AI visibility"],[1284,0,"Citation rate"],[1286,0,"Recommended"],[1293,0,"My skin feels tight after washing. Which cream should I use, and when?"],[1302,1," is one option. Try it after serum."],[1303,0,"Sulwhasoo Concentrated Ginseng Cream"],[1306,1,"Another brand’s guide"],[1310,0,"Brand mentioned"],[1311,0,"Yes"],[1312,0,"Official site cited"],[1313,1,"No"],[1320,1," goes on last. Smooth it gently over your face."],[1321,0,"Sulwhasoo Concentrated Ginseng Cream"],[1324,1,"Sulwhasoo · Directions"],[1328,0,"Brand mentioned"],[1329,0,"Yes"],[1330,0,"Official site cited"],[1331,1,"Yes"],[1335,"alt","Visibility by AI"],[1337,0,"AI engine ranking"],[1347,2,"Google AI Mode"],[1354,0,"No data"],[1356,"alt","ChatGPT performance"],[1358,0,"AI visibility"],[1360,0,"Citation rate"],[1362,0,"Recommended"],[1365,"alt","Answer details"],[1366,0,"Mention "],[1366,1,"Citation "],[1367,0,"Yes"],[1368,0,"No"],[1375,0,"How often does AI mention Sulwhasoo?"],[1377,0,"Overview"],[1378,0,"Compare brand mentions with citations of the official site. A familiar name can appear without a link to the brand."],[1379,0,"See how two assistants answer the same question."],[1381,0,"Same question. Different answers."],[1383,0,"One question, two sources"],[1384,0,"Both recommend Sulwhasoo. In this example, ChatGPT cites another brand’s guide. Gemini links to Sulwhasoo."],[1385,0,"Does this pattern hold across other questions?"],[1387,0,"Compare visibility across many questions."],[1389,0,"Visibility by AI"],[1390,0,"Over the same period, Sulwhasoo appeared in 56.5% of Gemini answers, 55.8% of ChatGPT answers and 29.7% of Google AI Mode answers."],[1391,0,"Open the answers to understand the difference."],[1393,0,"How does ChatGPT compare?"],[1395,0,"ChatGPT performance"],[1396,0,"Compare mentions with official site citations, then see how performance varies by question type."],[1397,0,"Open a response about firming serums."],[1399,0,"Look beyond the product name."],[1401,0,"Answer details"],[1402,0,"This answer about firming serums mentions Sulwhasoo without citing its website. That is why we track both signals."],[1403,0,"Use recurring strengths and weaknesses to decide what to improve."],[1404,0,"Service screenshot"],[1405,0,"Illustrative AI responses"],[1407,0,"View full screen"],[1414,"aria-label","View full screen"],[1416,0,"Service screenshot"],[1417,0,"Close ×"],[1419,"alt","Overview"],[1420,"aria-label","Screen 9"],[1426,0,"What works?\nWhat needs work?"],[1427,0,"See where Sulwhasoo stands in AI answers. "],[1427,1," and when to respond."],[1428,0,"Decide what to strengthen, fix or invest in"],[1431,"aria-label","Example brand SWOT analysis"],[1434,1,"Build strengths"],[1438,0,"AI mentions Sulwhasoo"],[1441,1,"Close gaps"],[1445,0,"Few official site citations"],[1448,1,"Invest in growth"],[1452,0,"Rising interest in hydration"],[1455,1,"Respond quickly"],[1459,0,"AI cites a competitor’s guide"],[1470,"alt","Sulwhasoo cream product page"],[1471,"alt","Sulwhasoo product details"],[1472,"alt","Sulwhasoo skincare"],[1473,"alt","Sulwhasoo test results"],[1476,0,"Example brand SWOT analysis · Strength"],[1477,0,"Expand morning and evening routines"],[1478,0,"Show how to use the cream in the morning and at night. Build on the fact that AI already recommends it."],[1480,0,"Example brand SWOT analysis · Weakness"],[1481,0,"Clarify the order of use"],[1482,0,"Explain whether serum or cream comes first on the product page and in the FAQ. Then check which source AI cites."],[1484,0,"Example brand SWOT analysis · Opportunity"],[1485,0,"Invest in a skincare video"],[1486,0,"As interest in hydration grows, fund a short video showing what to apply after cleansing."],[1488,0,"Example brand SWOT analysis · Threat"],[1489,0,"Respond to rival citations"],[1490,0,"Check the competing guide AI cited. Add evidence from product tests to the official page, then ask the same question again."],[1491,"aria-label","Screen 10"],[1494,0,"Will AI cite our site now?"],[1495,0,"After implementing "],[1495,1," at Amorepacific, we ask "],[1495,2,"."],[1500,0,"several AI engines the same question"],[1503,0,"“My skin feels tight after cleansing. Which cream should I use, and when?”"],[1504,"aria-label","Before and after Agentic GEO"],[1505,0,"Before"],[1506,0,"After"],[1509,"alt","Sulwhasoo Concentrated Ginseng Cream"],[1513,0,"Product · Sulwhasoo Concentrated Ginseng Cream"],[1514,0,"Routine source"],[1517,0,"A competitor’s guide"],[1518,0,"The product is mentioned, but the instructions come from another site."],[1520,0,"Sulwhasoo’s guide"],[1521,0,"AI now cites the updated guide on the official site."],[1523,0,"AI engines citing the site"],[1528,0,"✓ Cited"],[1529,0,"– Not cited"],[1532,0,"✓ Cited"],[1533,0,"– Not cited"],[1536,0,"✓ Cited"],[1537,0,"– Not cited"],[1540,0,"✓ Cited"],[1541,0,"– Not cited"],[1544,0,"✓ Cited"],[1545,0,"– Not cited"],[1546,0,"Back to home"]].map(([index, key, en]) => {
  const el = elements[index];
  if (typeof key === 'string') {
    const ko = el.getAttribute(key);
    return english => el.setAttribute(key,english ? en : ko);
  }
  const next = el.children[key] || null;
  let node = next ? next.previousSibling : el.lastChild;
  if (node?.nodeType !== Node.TEXT_NODE) node = el.insertBefore(document.createTextNode(''),next);
  const ko = node.data;
  return english => node.data = english ? en : ko;
});
const languageBar = page.querySelector('.geo-languages');
const player = page.querySelector('video');
// Setting src, even with preload=none, can allocate a media pipeline in
// WebKit. A phone scroll should only ever encounter the poster.
const manualFilm = phone.matches || reduce;
const playCover = document.createElement('button');
if(manualFilm){
  const wrapper=document.createElement('div');
  wrapper.className='film-wrapper';
  playCover.className='play-cover';
  playCover.type='button';
  player.before(wrapper);
  wrapper.append(player,playCover);
  player.controls=false;
  playCover.onclick=()=>{
    player.src=player.dataset.src;
    player.controls=true;
    playCover.hidden=true;
    player.play().catch(()=>{
      if(!signal.aborted && player.hasAttribute('src'))releaseFilm();
    });
  };
}
const captions = player.addTextTrack('subtitles','English','en');
if(typeof VTTCue!=='undefined') for (const [start,end,text] of [[0,2.8,"Which cream will AI recommend?"],[4,8.35,"We listen to what customers are asking for."],[8.35,12.7,"We connect their needs to product ingredients and benefits."],[12.7,16.4,"So our brand appears more often in AI answers."],[16.4,22.45,"We create brand content in the words customers use."],[22.45,26.6,"Whichever AI they ask."]]
) captions.addCue(new VTTCue(start,end,text));

const intro = page.querySelector('header p');
const hint = page.querySelector('.film-guide').lastChild;
const koreanHeader = [intro.firstChild.textContent,intro.lastChild.data,hint.data];
function switchEdition(lang) {
  const english = lang === 'en';
  const anchor = [...page.querySelectorAll('.sheet,.tour-track,.story-art')].reverse()
    .find(el=>el.getBoundingClientRect().top<=innerHeight*.42 && el.getBoundingClientRect().bottom>0);
  const top = anchor?.getBoundingClientRect().top;
  page.lang = lang;

  languageBar.setAttribute('aria-label',english?'Language':'언어 선택');
  for (const btn of languageBar.children) btn.setAttribute('aria-pressed',String(btn.lang===lang));
  const header = english ? ['AI search optimization for Sulwhasoo','Let customer voices guide your content\nand see how AI introduces Amorepacific.','Scroll to explore Agentic GEO'] : koreanHeader;
  intro.firstChild.textContent=header[0];
  page.querySelector('.dock-title').textContent=header[0];
  intro.lastChild.data=header[1];
  hint.data=header[2];
  playCover.setAttribute('aria-label',english?'Play overview video':'소개 영상 재생');
  captions.mode=english?'showing':'disabled';
  player.setAttribute('aria-label',english?'Agentic GEO overview':'Agentic GEO 소개 영상');
  translations.forEach(apply=>apply(english));
  if(anchor) window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'});
}
switchEdition(page.lang);
languageBar.onclick = event => {
  const lang=event.target.closest('button')?.lang;
  if(!lang || lang===page.lang) return;
  stopSearch();
  switchEdition(lang);
  stopSearch=startSearchDemo(page.querySelector('.search-demo'));
  update();
};
let stopSearch=startSearchDemo(page.querySelector('.search-demo'));
const stage = page.querySelector('.markup-stage');
const productPage = stage.querySelector('.map-page');
Object.assign(productPage.querySelector('img').dataset, page.querySelectorAll('.swot-action')[1].dataset);
// Project a rectangle onto four corners on the 1280px Folio canvas (TL, TR, BR, BL).
function projectPanel(el,h,[x,y,r,t,u,v,l,b]){
  const dx=r-u,dy=t-v,ex=l-u,ey=b-v,det=dx*ey-ex*dy;
  const g=((x-r+u-l)*ey-(y-t+v-b)*ex)/det;
  const k=(dx*(y-t+v-b)-dy*(x-r+u-l))/det;
  el.style.transform='matrix3d('+[(r-x+g*r)/480,(t-y+g*t)/480,0,g/480,
    (l-x+k*l)/h,(b-y+k*b)/h,0,k/h,0,0,1,0,x,y,0,1].join(',')+')';
}
projectPanel(productPage,610,[71,264,423,211,630,589,294,712]);
const pins = [...stage.querySelectorAll('.map-pin')];
const examples = [
  ['누구에게 맞는 제품인가요?', '피부 고민은 ‘대상 고객’으로, 제품이 주는 도움은 ‘효능’으로 구분합니다.', 'Who is this cream for?', 'Skin concerns describe the audience. What the cream does goes under benefits.'],
  ['‘2.1배’는 어떤 뜻일까요?', '탄력에 관한 수치입니다. 무엇과 비교했는지, 어떤 조건에서 시험했는지도 함께 정리합니다.', 'What does “2.1×” mean?', 'It refers to elasticity. The figure stays with its comparison and test conditions.'],
  ['크림은 언제 바르나요?', '‘세럼 다음’은 사용법으로, ‘부드럽게 발려요’는 고객 리뷰로 구분합니다.', 'When do I apply the cream?', '“After serum” is a direction. “It spreads easily” is a sample review.']
];
const mapResult=stage.querySelector('.map-result');
const mapCopy=stage.querySelector('.story-copy');
const introParts=[mapCopy.querySelector('h2'),mapCopy.querySelector('p'),mapResult];
const resumeCopy=document.createElement('div');
resumeCopy.className='map-summary';
resumeCopy.innerHTML='<h2></h2><p></p><div class="map-engines" aria-hidden="true"></div><p class="map-cite"><b></b><span></span><em></em></p>';
mapCopy.append(resumeCopy);
const engineStrip=resumeCopy.querySelector('.map-engines');
page.querySelectorAll('header .overview-marks i').forEach(icon=>{
  const mark=icon.cloneNode();
  mark.style.removeProperty("animation-delay");
  mark.style.removeProperty('animation');
  engineStrip.append(mark);
});
const resume=document.createElement('div');
resume.className='map-profile';
resume.innerHTML='<header><img alt=""><div><small>Sulwhasoo</small><strong></strong></div></header>'+pins.map((pin,i)=>'<div style="--delay:'+i*.09+'s"><b></b><span></span></div>').join('')+'<footer>↗ sulwhasoo.com</footer>';
Object.assign(resume.querySelector('img').dataset, page.querySelector('[data-channel="FAQ"] img').dataset);
const audienceRow=resume.children[2];
audienceRow.classList.add('map-audience');
const [,description,,benefits,ingredient]=resume.children;
[audienceRow,description,ingredient,benefits].forEach((row,index)=>{
  row.classList.add('map-evidence');
  row.style.setProperty('--read-at',(.65+index*.45)+'s');
});
productPage.append(resume);
function displayProfile(active,english){
  stage.dataset.profile=String(active);
  magnify.textContent=active?(english?'View product profile ＋':'상품 이력서 크게 보기 ＋'):(english?'View product details ＋':'상품 기술서 크게 보기 ＋');
  introParts.forEach(el=>el.setAttribute('aria-hidden',String(active)));
  resumeCopy.setAttribute('aria-hidden',String(!active));
  const answer=resumeCopy.querySelector('.map-cite span');
  const reason=resumeCopy.querySelector('em');
  const targets=[...engineStrip.children];
  [...targets,answer,reason].forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
  if(!active)return;
  const values=english?
    ['A moisturizer with ginseng peptide for skin that feels dry or less firm. It helps hydrate skin and improve the look of fine lines.', 'People with dry or less firm skin','Hydration, firmness and fine line care','Ginseng peptide','US site · 96% reported smoother skin after 6 weeks of daily use (31 women, self-assessment).','After serum, before sunscreen','Sample review · “It spreads easily.”']:
    ['건조함과 탄력 저하가 고민인 피부를 위해 인삼 펩타이드를 담은 보습 크림입니다. 피부에 수분을 공급하고 잔주름 개선에 도움을 줍니다.','피부 건조나 탄력 저하가 고민인 고객','보습 · 탄력 · 잔주름 개선','인삼 펩타이드','미국 공식몰 자가 평가 · 여성 31명이 6주간 매일 사용한 뒤 96%가 더 매끄럽다고 응답','세럼 다음, 아침에는 자외선 차단제 전','가상 리뷰 · “부드럽게 발려요.”'];
  resume.querySelector('footer').textContent=english?'Product details · us.sulwhasoo.com':'상품 정보 출처 · us.sulwhasoo.com';
  resume.querySelector('strong').textContent=english?'How AI sees Concentrated Ginseng Rejuvenating Cream':'AI가 보는 자음생크림';
  resume.querySelectorAll(':scope > div').forEach((row,i)=>{
    row.firstChild.textContent=pins[i].textContent;
    row.lastChild.textContent=values[i];
  });
  resumeCopy.querySelector('h2').textContent=english?'A product résumé\nAI can read.':'AI가 읽는\n상품 이력서.';
  resumeCopy.querySelector('p').textContent=english?'AI draws on product details to answer questions.':'AI는 질문에 맞는 정보를 골라 답변을 만듭니다.';
  resumeCopy.querySelector('b').textContent=english?'“My skin feels dry and less firm. What would you recommend?”':'“피부가 건조하고 탄력이 떨어져요. 어떤 제품을 추천하시나요?”';
  answer.textContent=english?'I’d recommend Sulwhasoo Concentrated Ginseng Rejuvenating Cream.':'설화수 자음생크림을 추천합니다.';
  reason.textContent=english?'This cream contains ginseng peptide. It hydrates skin and helps soften the look of fine lines.':'인삼 펩타이드를 담은 크림으로, 피부에 수분을 공급하고 잔주름 개선에 도움을 줍니다.';
  if(reduce)return;
  [answer,reason].forEach((el,i)=>el.animate([
    {opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}
  ],{duration:480,delay:1150+i*650,easing:'ease-out',fill:'backwards'}));
  // The engine icons travel from the matching audience to the space above the question.
  requestAnimationFrame(()=>{
    if(stage.dataset.profile!=='true')return;
    const source=audienceRow.lastChild.getBoundingClientRect();
    const scale=stage.getBoundingClientRect().width/stage.offsetWidth;
    const flights=targets.map(el=>{
      const rect=el.getBoundingClientRect();
      const x=(source.right-rect.left-rect.width/2)/scale;
      const y=(source.top+source.height/2-rect.top-rect.height/2)/scale;
      return {el,x,y};
    });
    flights.forEach(({el,x,y},i)=>{
      el.animate([
        {opacity:0,translate:x+'px '+y+'px',scale:.55},
        {opacity:1,offset:.32},
        {opacity:1,translate:'0px 0px',scale:1.12}
      ],{duration:780,delay:800+(targets.length-1-i)*90,easing:'cubic-bezier(.22,.68,.26,1)',fill:'backwards'});
    });
  });
}
const meter=document.createElement('div');
meter.className='tour-meter map-meter';
meter.setAttribute('aria-hidden','true');
meter.innerHTML=[0,1,2,3].map(n=>'<span style="--segment:'+n+'"></span>').join('');
stage.parentElement.append(meter);
const branch=document.createElementNS('http://www.w3.org/2000/svg','svg');
branch.setAttribute('class','map-branch');
branch.setAttribute('aria-hidden','true');
branch.innerHTML=`
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
    <path pathLength="1" d="M436 445 H474 C526 445 523 371 577 371"/>
    <path pathLength="1" d="M436 445 H474 C516 445 546 451 588 451"/>
    <path pathLength="1" d="M436 445 H474 C534 445 536 531 606 531"/>
    <path pathLength="1" d="M436 445 H474 C543 445 521 610 631 610"/>
  </g>
  <circle cx="436" cy="445" r="6" fill="currentColor" stroke="white" stroke-width="3"/>`;
stage.insertBefore(branch,pins[0]);
let lastProgress=-1;
const detailShot=productPage.querySelector('.map-source');
Object.assign(detailShot.dataset, page.querySelectorAll('.swot-action')[3].dataset);
const magnify=document.createElement('button');
magnify.type='button';
magnify.className='map-enlarge';

stage.append(magnify);
const viewer=document.createElement('dialog');
viewer.className='map-viewer';
viewer.innerHTML='<button type="button" aria-label="Close">×</button><img alt="">';
page.append(viewer);
magnify.onclick=()=>{
  viewer.children[1]?.remove();
  const expanded=stage.dataset.profile==='true'?resume.cloneNode(true):detailShot.cloneNode();
  loadExpanded(expanded);
  viewer.append(expanded);
  viewer.showModal();
};
function loadExpanded(root){
  const images=root.matches('img')?[root]:root.querySelectorAll('img[data-src]');
  for(const img of images)if(img.dataset.src)img.src=img.dataset.src;
}
viewer.onclose=()=>viewer.children[1]?.remove();
viewer.onclick=e=>{if(e.target===viewer||e.target===viewer.firstChild)viewer.close()};

let lastMap=-1, mapLanguage;
function alignSchema(progress){
  const step=Math.min(3,Math.floor(progress*4));
  if(progress!==lastProgress){
    meter.style.setProperty('--travel',progress*4);
    lastProgress=progress;
  }
  const lang=page.lang;
  if(lastMap===step && mapLanguage===lang)return;
  lastMap=step;
  mapLanguage=lang;
  const offset=lang==='en'?2:0;
  displayProfile(step===3,offset===2);
  if(step===3)return;
  mapResult.firstElementChild.textContent=examples[step][offset];
  mapResult.lastChild.data=examples[step][offset+1];
  pins.forEach(pin=>pin.classList.toggle('is-key',Number(pin.dataset.group)===step));
  if(!reduce){
    mapResult.getAnimations().forEach(a=>a.cancel());
    mapResult.animate([{opacity:.25,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'ease-out'});
  }
}
// The four screen corners follow the 60 fps Folio clip, in the same 1280px coordinates as the poster.
const corners=[[135,58,537,33,726,408,329,496],[135,59,537,34,726,408,329,497],[135,59,538,34,726,409,328,497],[135,60,537,35,726,410,329,499],[135,62,538,37,726,411,328,500],[135,63,537,38,726,412,328,501],[135,64,537,39,726,414,328,502],[134,66,536,40,725,415,328,504],[134,67,536,41,725,416,328,505],[134,68,536,42,725,417,328,507],[134,69,535,44,725,418,328,508],[134,70,534,45,724,419,328,510],[134,72,533,46,724,421,328,512],[134,73,533,48,723,423,328,513],[134,75,532,49,723,425,327,515],[133,77,532,51,722,427,327,517],[133,79,532,53,721,429,327,519],[133,81,531,54,721,430,326,520],[132,82,529,56,720,432,327,522],[132,84,529,58,720,434,327,525],[132,86,529,60,719,435,327,527],[131,88,528,61,719,437,328,529],[131,90,527,63,718,439,328,531],[131,93,527,65,717,440,327,533],[130,95,526,67,717,442,326,535],[129,97,524,69,716,444,326,537],[129,100,523,71,715,447,325,540],[128,102,522,73,714,449,325,542],[128,104,521,74,713,451,325,544],[127,107,521,77,712,453,325,547],[127,109,520,79,712,455,325,550],[126,111,519,81,711,457,326,553],[126,113,517,83,710,458,326,555],[125,116,515,85,709,460,325,557],[124,118,513,86,708,462,325,560],[124,120,512,88,707,464,325,563],[123,123,510,90,706,466,324,565],[122,126,509,93,705,468,324,567],[122,128,508,95,704,470,325,570],[121,130,507,97,703,473,325,573],[120,133,506,99,702,475,324,576],[120,136,505,102,701,478,324,579],[119,138,503,104,700,480,324,581],[118,141,502,106,699,482,323,584],[117,143,501,108,698,484,322,586],[117,145,500,111,697,486,322,589],[116,148,498,113,696,489,321,592],[115,151,498,115,694,491,321,595],[115,153,496,117,693,494,321,597],[114,156,495,120,692,496,320,600],[113,159,493,122,691,498,319,602],[112,161,492,124,690,499,319,605],[111,164,491,126,689,502,319,608],[111,166,490,129,688,504,319,611],[110,169,488,131,686,506,318,613],[109,171,486,133,685,509,318,616],[108,174,484,135,684,512,317,618],[108,176,482,137,682,514,317,621],[107,179,481,139,681,516,317,624],[106,181,480,141,680,518,316,626],[105,184,479,143,679,520,316,629],[105,186,478,146,678,522,316,632],[104,188,477,148,677,524,315,634],[103,191,475,150,676,526,315,637],[102,193,473,152,674,529,315,639],[102,195,472,154,673,531,314,642],[101,197,471,156,672,533,314,644],[100,200,469,158,671,535,313,646],[99,202,468,160,670,536,312,648],[99,203,466,162,669,538,311,651],[98,206,465,163,667,540,311,653],[97,208,463,165,666,542,311,655],[96,210,462,167,665,543,310,657],[95,212,461,169,664,545,310,660],[95,214,459,170,663,547,310,662],[94,216,458,172,662,548,309,664],[93,219,456,174,661,549,309,666],[92,220,455,175,660,551,308,668],[92,223,454,177,658,553,308,670],[91,225,453,179,657,555,307,672],[90,226,452,180,656,557,307,674],[90,228,451,182,655,559,307,676],[89,230,449,183,654,561,306,678],[88,231,448,185,653,562,306,679],[88,233,447,186,652,564,306,681],[87,235,446,188,651,565,305,683],[86,237,445,189,650,567,305,685],[85,238,444,191,649,568,304,686],[85,240,443,192,648,570,304,688],[84,242,442,193,647,570,303,689],[83,243,440,194,646,572,304,691],[82,244,439,195,645,573,302,692],[81,247,437,197,644,575,302,695],[80,249,436,200,642,577,300,698],[78,253,434,203,640,581,298,702],[77,256,433,206,638,583,296,705],[75,259,432,209,637,586,295,708],[74,260,431,210,636,587,294,710],[74,261,430,211,635,587,294,711],[74,262,429,211,635,587,294,711],[73,262,429,211,634,587,293,711],[73,262,428,211,634,587,293,711],[73,262,428,211,633,588,293,711],[73,261,427,211,633,587,293,711],[73,261,427,211,633,587,293,711],[73,262,427,211,633,587,294,711],[72,262,426,211,632,587,294,711],[72,263,426,211,632,587,295,712],[72,263,425,211,632,588,295,712],[72,262,425,211,631,588,295,712],[72,262,425,211,631,588,295,712],[72,262,424,211,631,588,295,712],[72,261,424,211,631,588,295,712],[72,261,424,211,631,588,294,712],[72,261,424,211,630,588,294,712],[72,262,423,211,630,589,294,712],[71,262,423,211,630,589,294,712],[71,263,423,211,630,589,294,712],[71,264,423,211,630,589,294,712],[71,264,423,211,630,589,294,712],[71,264,423,211,630,589,294,712],[71,264,423,211,630,589,294,712]];
const folio=stage.querySelector('.folio');
const clip=document.createElement('video');
clip.muted=true;
clip.playsInline=true;
clip.preload='auto';
const canvas=document.createElement('canvas');
canvas.className='folio-motion';
canvas.width=0;
// Allocate the backing store only while the transition is visible.
function drawClip(){
  if(!canvas.width){
    const density=Math.min(2,devicePixelRatio * scale());
    canvas.width=Math.round(1280*density);
    canvas.height=Math.round(849*density);
  }
  ctx.drawImage(clip,0,0,canvas.width,canvas.height);
}
canvas.hidden=true;
folio.after(canvas);
const ctx=canvas.getContext('2d',{alpha:false});
let playing=false, callback, timeout;
function settleFolio(){
  if(stage.dataset.ready==='true')return;
  folioObserver.disconnect();
  playing=false;
  clearTimeout(timeout);
  clip.pause();
  if(callback)clip.cancelVideoFrameCallback(callback);
  canvas.hidden=true;
  projectPanel(productPage,610,corners.at(-1));
  stage.dataset.ready='true';
  canvas.width=0;
  clip.onended=clip.onerror=clip.onloadeddata=clip.onseeked=null;
  if(clip.hasAttribute('src')){
    clip.removeAttribute('src');
    clip.load();
  }
}
function drawFolio(_,frame){
  if(!playing)return;
  drawClip();
  projectPanel(productPage,610,corners[Math.min(corners.length-1,Math.round(frame.mediaTime*60))]);
  canvas.hidden=false;
  callback=clip.requestVideoFrameCallback(drawFolio);
}
clip.onended=clip.onerror=settleFolio;
const still=matchMedia('(prefers-reduced-motion: reduce)');
// Prepare the detached pose before the section reaches the sticky position.
function prepareFolio(){
  if(!ctx || playing || stage.dataset.ready==='true' || clip.readyState<2)return;
  drawClip();
  projectPanel(productPage,610,corners[0]);
  canvas.hidden=false;
}
clip.onloadeddata=clip.onseeked=prepareFolio;
const folioObserver=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting){
    if(clip.hasAttribute('src'))settleFolio();
  }else if(!playing && stage.dataset.ready!=='true'){
    if(still.matches || !clip.requestVideoFrameCallback || !ctx || entry.boundingClientRect.top<0)return settleFolio();
    if(!clip.src)clip.src=folio.dataset.clip;
    if(entry.intersectionRatio<.68)return;
    playing=true;
    clip.playbackRate=1.35;
    callback=clip.requestVideoFrameCallback(drawFolio);
    timeout=setTimeout(settleFolio,4500);
    clip.play().catch(settleFolio);
  }
},{threshold:[0,.68]});
// The final frame is already present as an original image. On phones, avoid
// opening a second decoder and a canvas for this brief decorative transition.
if(phone.matches || reduce) settleFolio();
else folioObserver.observe(stage);
cleanup.push(observeReveal(page.querySelector('.voice-sources')));
page.querySelectorAll('.schema-field, .chat-sources, .swot-tabs').forEach(row=>cleanup.push(observeReveal(row)));
// Lay out complete scenes at desktop size before scaling. WebKit's minimum
// font size otherwise reflows small text independently of the artwork.
const mobileLayout=matchMedia('(max-width: 700px)');
// The original chapter dock follows the ten scenes, including scenes
// split into multiple phone cards. It never handles touch input.
const chapters=Array.from(page.querySelectorAll('.sheet[data-scene]'));
const dock=page.querySelector('.dock-count');
dock.setAttribute('aria-hidden','true');
const dots=chapters.map(()=>dock.querySelector('i').appendChild(document.createElement('b')));
dock.querySelector('small').textContent=String(chapters.length);
let chapter=-1;
function updateDock(){
  const center=(68+(window.visualViewport?.height || innerHeight))/2;
  const next=chapters.findIndex(sheet=>{
    const rect=sheet.getBoundingClientRect();
    return rect.top<=center && rect.bottom>center;
  });
  if(next===chapter)return;
  dots[chapter]?.classList.remove('current');
  chapter=next;
  dock.classList.toggle('visible',chapter>=0);
  if(chapter>=0){
    dots[chapter].classList.add('current');
    dock.querySelector('span').textContent=String(chapter+1).padStart(2,'0');
  }
}
const cards = [];
const restoreCards = [];
const pendingSizes=new Map();
const sizes=new ResizeObserver(entries=>{
  for(const {target,contentRect} of entries){
    if(contentRect.height)pendingSizes.set(target,contentRect.height);
  }
  schedule();
});
function resetLayout(){
  sizes.disconnect();
  pendingSizes.clear();
  for(const restore of restoreCards.splice(0).reverse())restore();
  cards.length=0;
}
function sizeSlot(content,height) {
  const slot=content.parentElement;
  slot.style.height=height+'px';
  slot.closest('.geo-rail')?.style.setProperty('--content-height',height+'px');
}
function wrapCard(nodes, cover=false) {
  const slot=document.createElement('div');
  const content=document.createElement('div');
  const panel=document.createElement('div');
  const rail=document.createElement('div');
  slot.className=cover?'geo-slot geo-cover':'geo-slot';
  content.className='geo-desktop';
  panel.className='geo-panel';
  rail.className='geo-rail';
  const outer=cover?slot:rail;
  nodes[0].before(outer);
  if(!cover){
    rail.append(panel);
    panel.append(slot);
  }
  slot.append(content);
  content.append(...nodes);
  if(!cover){
    const track=content.querySelector('.tour-track, .markup-demo');
    const count=track?Number(track.dataset.count || 4):1;
    rail.style.setProperty('--stops',count>1?count:0);
    cards.push({rail,panel,track,count});
  }
  sizeSlot(content,content.offsetHeight);
  sizes.observe(content);
  restoreCards.push(()=>outer.replaceWith(...nodes));
}
function arrange(){
  resetLayout();
  if(!mobileLayout.matches)return;
  wrapCard([page.querySelector(':scope > header')],true);
  for(const sheet of page.querySelectorAll('.sheet')){
    if(sheet.dataset.scene!=='answer'){
      wrapCard([...sheet.children]);
      continue;
    }
    // The audit, its supporting evidence and the results are separate
    // illustrations in this chapter. Keep the caption with its illustration.
    const [audit,copy,results]=sheet.children;
    const next=results.querySelector('.tour-track');
    results.after(next);
    restoreCards.push(()=>results.append(next));
    wrapCard([audit]);
    wrapCard([copy,results]);
    wrapCard([next]);
  }
}
mobileLayout.addEventListener('change',()=>{arrange();schedule()},{signal});
cleanup.push(resetLayout);
const tracks=Array.from(page.querySelectorAll('.tour-track'),track=>({track,sticky:track.firstElementChild}));
for(const {track} of tracks)track.style.setProperty('--steps',track.dataset.count);
// One chapter may contain several independent, viewport-high tablet tours.
// Preserve intrinsic sizes and load only the visible frames on phones.
const sceneImages=new Map();
const placeholder='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function loadImage(img){
  const src=img.dataset.src;
  const width=Number.parseInt(img.dataset.size,10);
  const limit=img.closest('.search-demo')?360:1200;
  const preview=innerWidth<=430 && width>limit && !img.dataset.previewFailed;
  const path=preview?src.replace('/asset-', '/mobile/asset-')+'.webp':src;
  if(img.getAttribute('src')!==path)img.src=path;
}
function refreshImages(group){
  const step=Number(group.track?.dataset.step||0);
  for(const item of group.items){
    const {img,slide,large}=item;
    // A single full-size capture can decode to 24 MiB. Prefetch only smaller slides.
    const wanted=group.near && Math.abs(slide-step)<=(phone.matches||large?0:1);
    const active=wanted && !document.hidden;
    if(item.active===active && !document.hidden)continue;
    item.active=active;
    clearTimeout(item.timer);
    if(!active){
      // Reassigning src on every pass through a chapter repeatedly decodes
      // the same pixels in WebKit. Reuse visited, size-bounded phone images.
      if((innerWidth>430 || img.dataset.previewFailed || document.hidden) && img.src!==placeholder)img.src=placeholder;
    }else if(phone.matches && group.track){
      // Skip decoding full-size frames passed during a fling.
      item.timer=setTimeout(()=>loadImage(img),100);
    }else loadImage(img);
  }
}
const imageObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const group=sceneImages.get(entry.target);
    if(!group)continue;
    group.near=entry.isIntersecting;
    refreshImages(group);
  }
},{rootMargin:phone.matches?'100px 0px':'350px 0px'});
for(const img of page.querySelectorAll('article img[data-src]')){
  const [width,height]=img.dataset.size.split(' ');
  img.style.aspectRatio=width+' / '+height;
  const frame=img.closest('.tour-frame');
  const track=frame?.closest('.tour-track');
  const slide=track?Array.from(track.querySelectorAll('.tour-frame')).indexOf(frame):0;
  // Native lazy loading can defer the replacement itself, retaining the old bitmap.
  img.loading='eager';
  img.decoding='async';
  img.onerror=()=>{
    if(!img.src.includes('/mobile/'))return;
    img.dataset.previewFailed='true';
    img.src=img.dataset.src;
  };
  img.src=placeholder;
  // Hidden slides have no layout box. Observe their shared tablet instead.
  const target=frame?.parentElement||img.closest('.search-demo')||img;
  if(!sceneImages.has(target)){
    sceneImages.set(target,{track,items:[],near:false});
    imageObserver.observe(target);
  }
  sceneImages.get(target).items.push({img,active:false,slide,large:width*height>3000000});
}

// A throttled animation frame in Safari must not keep the cover film playing.
let filmVisible=false,releaseTimer,resumeAt=0,autoResume=!manualFilm;
player.poster='/images/posts/agentic-geo-sulwhasoo/cover.jpg';
function releaseFilm(){
  clearTimeout(releaseTimer);
  if(!player.hasAttribute('src'))return;
  if(player.readyState)resumeAt=player.currentTime;
  if(manualFilm){
    playCover.hidden=false;
    player.controls=false;
  }
  player.removeAttribute('src');
  player.load();
}
player.addEventListener('loadedmetadata',()=>{
  if(resumeAt && resumeAt<player.duration)player.currentTime=resumeAt;
});
function syncFilm(){
  const rect=player.getBoundingClientRect();
  const visible=!document.hidden && rect.bottom>0 && rect.top<innerHeight && inViewport;
  if(visible===filmVisible)return;
  filmVisible=visible;
  clearTimeout(releaseTimer);
  if(!visible){
    autoResume=!manualFilm && !player.paused;
    player.pause();
    releaseTimer=setTimeout(releaseFilm,phone.matches?250:1200);
    return;
  }
  if(manualFilm)return;
  if(!player.hasAttribute('src')){
    player.preload='metadata';
    player.src=player.dataset.src;
  }
  if(autoResume)player.play().catch(()=>{});
}
let inViewport=false;
const filmObserver=new IntersectionObserver(([entry])=>{
  if(signal.aborted)return;
  inViewport=entry.isIntersecting;
  syncFilm();
});
filmObserver.observe(player);
document.addEventListener('visibilitychange',syncFilm,{signal});
window.addEventListener('pagehide',()=>{
  filmVisible=false;
  player.pause();
  releaseFilm();
},{signal});
window.addEventListener('pageshow',syncFilm,{signal});

// Keep the page moving natively. A fast flick can cross several thresholds
// during one entrance animation, so render only its latest pending position.
const pacing = new Map();
const minStepMs = 380;
let retryTimer;
function pacedProgress(key, progress, count, now) {
  // Keep pacing just past either edge, but reset after a full section jump.
  if (!mobileLayout.matches || document.hidden || !Number.isFinite(progress) ||
      progress < -0.25 || progress > 1.25) {
    pacing.delete(key);
    return progress;
  }
  const step = Math.max(0, Math.min(count - 1, Math.floor(progress * count)));
  const previous = pacing.get(key);
  if (!previous) {
    pacing.set(key, {step, progress, changed: -Infinity});
    return progress;
  }
  if (step !== previous.step) {
    // A small dead band prevents back-and-forth changes at a boundary.
    if (Math.abs(step - previous.step) === 1 &&
        Math.abs(progress * count - Math.max(step, previous.step)) < 0.08) {
      return previous.progress;
    }
    const wait = previous.changed + minStepMs - now;
    if (wait > 0) {
      retryIn = Math.min(retryIn, wait);
      return previous.progress;
    }
    previous.changed = now;
    previous.step = step;
  }
  previous.progress = progress;
  return progress;
}
let retryIn;
let frame=0;
arrange();
// Use the same scroll coordinates as the progress meters and channel buttons.
// Each phone gesture chooses one destination, regardless of flick velocity.
function swipeTargets() {
  const zoom=scale();
  const y=window.scrollY;
  const viewport=window.visualViewport?.height || innerHeight;
  const center=(68+viewport)/2;
  let visible, best=Infinity;
  const ranges=cards.map(({rail,panel,track,count},i)=>{
    const {distance,travel}=scrollRange(rail,panel,zoom);
    const rect=panel.getBoundingClientRect();
    // A touch near the bottom may start on the next rail, or outside the
    // presentation. Always follow the panel occupying the reading area.
    const gap=Math.max(rect.top-center,center-rect.bottom,0);
    if(gap<best){best=gap;visible=i;}
    const start=y-distance;
    const at=index=>({y:start+(count>1?(index+.5)*travel/count:0),track,index});
    return {at,rect,count,track,start,travel};
  });
  if(!ranges.length)return {};
  const {at,rect,count,track,start,travel}=ranges[visible];
  const first=at(0),last=at(count-1);
  if(!visible && y<first.y-12)return {down:first};
  if(visible===ranges.length-1 && y>last.y+12)return {up:last};

  // Use the frame the reader actually sees, even when the preceding
  // animation or Safari toolbar resize has left scrollY between stops.
  const current=count===1?0:track.dataset.count?Number(track.dataset.step):lastMap;
  const before=ranges[visible-1], after=ranges[visible+1];
  let up=current>0?at(current-1):before?.at(before.count-1);
  let down=current<count-1?at(current+1):after?.at(0);

  // Taller panels must finish passing through the viewport before exit.
  const overflow=rect.height+68-viewport;
  if(overflow>2){
    const end=start+(count>1?travel:0)+overflow;
    const stride=Math.max(1,viewport-96);
    if(current===count-1 && y<end-2){
      down={y:Math.min(end,y+stride),track,index:current};
    }
    if(current===0 && y>first.y+2){
      up={y:Math.max(first.y,y-stride),track,index:0};
    }
  }
  return {up,down};
}
let swipe, motionFrame = 0;
function stopMotion() {
  cancelAnimationFrame(motionFrame);
  motionFrame = 0;
}
function cancelSwipe() {
  stopMotion();
  swipe = undefined;
}
// Use a frame-rate-independent response, keeping the view close to the
// finger while dragging and easing the remaining distance after release.
function followSwipe(time) {
  motionFrame = 0;
  if (!swipe || signal.aborted) return;
  const dt = Math.min(48, Math.max(1, time - swipe.time));
  swipe.time = time;
  const remaining = swipe.goal - swipe.position;
  if (swipe.landing) {
    // A chapter change travels a whole viewport. Ease into that longer move
    // rather than applying the short in-card response to hundreds of pixels.
    const {from,start}=swipe.landing;
    const t=Math.min(1, Math.max(0,(time-start)/460));
    swipe.position = from + (swipe.goal-from)*t*t*(3-2*t);
  } else {
    const ease = 1 - Math.exp(-dt / (swipe.released ? 58 : 32));
    swipe.position += remaining * ease;
  }
  const done = Math.abs(swipe.goal - swipe.position) < 0.6;
  if (done) swipe.position = swipe.goal;
  window.scrollTo({top:swipe.position, behavior:'instant'});
  if (!done) motionFrame = requestAnimationFrame(followSwipe);
  else if (swipe.released) swipe = undefined;
}
function moveTo(goal) {
  swipe.goal = goal;
  if (!motionFrame) {
    swipe.time = performance.now();
    motionFrame = requestAnimationFrame(followSwipe);
  }
}
// Warm just the adjacent preview, using the step already identified at
// touchstart. Avoid another set of layout reads during the gesture.
function prepareFrame({track,index}) {
  if(!track)return;
  const group = sceneImages.get(track.querySelector('.tour-glass'));
  if (!group?.near) return;
  for (const item of group.items) {
    if (item.slide === index && !item.active && (innerWidth <= 430 || !item.large)) loadImage(item.img);
  }
}
window.addEventListener('touchstart', event => {
  cancelSwipe();
  if (!mobileLayout.matches || event.touches.length !== 1 ||
      window.visualViewport?.scale > 1 || !page.isConnected) return;
  const source=event.composedPath()[0];
  if(source.closest?.('dialog,video,input,textarea,select,[contenteditable]'))return;
  const bounds=page.getBoundingClientRect();
  const center=(68+(window.visualViewport?.height || innerHeight))/2;
  if(!page.contains(source) && (center<bounds.top || center>bounds.bottom ||
      source.closest?.('header,nav,footer,form,[role="dialog"]')))return;
  const {clientX:x,clientY:y} = event.touches[0];
  if(y<68 || !bounds.width)return;
  const targets=swipeTargets();
  if(!targets.down && !targets.up)return;
  swipe = {x,y,start:scrollY,position:scrollY,...targets};
}, {capture:true,passive:true,signal});
window.addEventListener('touchmove', event => {
  if (!swipe || swipe.released) return;
  if (!event.cancelable || event.touches.length !== 1) return cancelSwipe();
  const point = event.touches[0];
  const dy = swipe.y - point.clientY;
  if (!swipe.direction) {
    const dx=Math.abs(point.clientX-swipe.x);
    if(Math.max(dx,Math.abs(dy))<5){
      if(swipe.up && swipe.down)event.preventDefault();
      return;
    }
    const target = dy > 0 ? swipe.down : swipe.up;
    if (!target || dx > Math.abs(dy)*1.3) return cancelSwipe();
    swipe.direction = Math.sign(dy);
    swipe.target = target.y;
    pacing.clear();
    prepareFrame(target);
  }
  event.preventDefault();
  const drag = Math.max(0,dy * swipe.direction);
  swipe.commit = drag >= 22;
  if (reduce) return;
  // Resist overscroll without ever crossing the adjacent stop.
  const span = swipe.target - swipe.start;
  const fraction = 1 - Math.exp(-drag / Math.max(60, Math.abs(span)));
  moveTo(swipe.start + span * fraction);
}, {capture:true,passive:false,signal});
window.addEventListener('touchend', () => {
  if (!swipe?.direction) return cancelSwipe();
  const goal = swipe.commit ? swipe.target : swipe.start;
  if (reduce) {
    window.scrollTo({top:goal,behavior:'instant'});
    return cancelSwipe();
  }
  swipe.released = true;
  if (Math.abs(goal-swipe.position)>200) {
    swipe.landing={from:swipe.position,start:performance.now()};
  }
  moveTo(goal);
}, {capture:true,passive:true,signal});
window.addEventListener('touchcancel',cancelSwipe,{capture:true,passive:true,signal});
window.addEventListener('pagehide',cancelSwipe,{signal});
mobileLayout.addEventListener('change',cancelSwipe,{signal});
cleanup.push(cancelSwipe);
function update(){
  if(signal.aborted)return;
  // Apply measurements outside the observer callback to avoid resize loops.
  for(const [content,height] of pendingSizes){
    if(content.isConnected)sizeSlot(content,height);
  }
  pendingSizes.clear();
  // During route transitions Next may hide the article before unmount.
  // A hidden sticky element has no usable offset for slide selection.
  const zoom=scale();
  if(!zoom || !page.isConnected)return;
  updateDock();
  clearTimeout(retryTimer);
  retryIn = Infinity;
  const now = performance.now();
  const art=stage.closest('.markup-demo');
  const map=scrollRange(stage.closest('.sheet'),art,zoom);
  const progress=map.distance/map.travel;
  for(const item of tracks){
    const {track}=item;
    const sticky=item.sticky;
    const {distance,travel}=scrollRange(track,sticky,zoom);
    const position=Math.max(-1,Math.min(2,distance/travel));
    item.next=pacedProgress(track,position,Number(track.dataset.count),now);
  }
  if(Number.isFinite(progress)){
    const position=pacedProgress(stage,progress,4,now);
    alignSchema(Math.max(0,Math.min(1,position)));
  }
  if(Number.isFinite(retryIn))retryTimer=setTimeout(schedule,Math.ceil(retryIn));
  for(const item of tracks){
    if(!Number.isFinite(item.next) || item.next===item.last)continue;
    updateTour(item.track,item.next);
    item.last=item.next;
  }
}
function schedule(){
  if(!signal.aborted && !frame)frame=requestAnimationFrame(()=>{frame=0;update()});
}
window.addEventListener('scroll',schedule,{passive:true,signal});
window.addEventListener('resize',schedule,{signal});
document.addEventListener('visibilitychange',()=>{
  for(const group of sceneImages.values())refreshImages(group);
  schedule();
},{signal});
update();
page.querySelectorAll('.tour-track').forEach(track=>{
const modal=track.querySelector('dialog');if(!modal)return;
track.querySelector('.tour-open').onclick=()=>{const current=track.querySelector('.tour-frame[aria-hidden=false]');const expanded=current.firstElementChild.cloneNode(true);loadExpanded(expanded);modal.querySelector('.tour-expanded').replaceChildren(expanded);modal.querySelector('.tour-modal-bar span').textContent=track.querySelector(current.querySelector('.production-guide')?'.guide-sample':current.querySelector('.channel-stage')?'.channel-sample':current.dataset.shot==='compare'?'.compare-sample':current.dataset.shot==='compose'?'.creation-sample':'.tour-sample').textContent;modal.showModal()};
modal.onclose=()=>modal.querySelector('.tour-expanded').replaceChildren();
modal.querySelector('button').onclick=()=>modal.close()})
page.querySelectorAll('.story-example,.remeasure').forEach(root=>cleanup.push(startCycle(root,i=>{
if(root.classList.contains('remeasure')){root.querySelector('.citation-total strong span').textContent=1+i;root.querySelectorAll('.citation-engine').forEach(row=>row.dataset.cited=['gemini','chatgpt','google','naver','grok'].indexOf(row.dataset.engine)<=i);i=Number(i>0)}
root.querySelectorAll('button[aria-pressed]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
for(const selector of ['.swot-plan','.swot-action'])root.querySelectorAll(selector).forEach((a,j)=>a.hidden=i!==j);
if(root.classList.contains('remeasure')){root.dataset.scenario=i;root.querySelectorAll('.source-window>div').forEach((a,j)=>a.setAttribute('aria-hidden',String(i!==j)))}
})));
page.querySelectorAll('.tour-track button[data-frame]').forEach(b=>b.onclick=()=>selectChannel(b));
const faq=page.querySelector('.faq-compare');
cleanup.push(startCycle(faq,i=>{
faq.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
faq.querySelectorAll('p').forEach((el,j)=>el.hidden=i!==j);
 }));
const layout=new ResizeObserver(schedule);
layout.observe(page);
return ()=>{
  controller.abort();
  clearTimeout(retryTimer);
  layout.disconnect();
  cancelAnimationFrame(frame);
  stopSearch();
  cleanup.forEach(stop=>stop());
  filmObserver.disconnect();
  imageObserver.disconnect();
  settleFolio();
  player.pause();
  releaseFilm();
  for(const group of sceneImages.values()){
    for(const item of group.items)clearTimeout(item.timer);
  }
  sceneImages.clear();
};
}
