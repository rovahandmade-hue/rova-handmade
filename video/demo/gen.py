import random
random.seed(7)
def torn(n=46,a=1.5):
    t=[f"{i*100/n:.2f}% {random.uniform(0,a):.2f}%" for i in range(n+1)]
    b=[f"{100-i*100/n:.2f}% {100-random.uniform(0,a):.2f}%" for i in range(n+1)]
    return "polygon("+",".join(t+b)+")"
flecks="".join(f'<i style="left:{random.randint(20,1060)}px;top:{random.randint(120,1750)}px;width:{(s:=random.randint(5,15))}px;height:{s}px;rotate:{random.randint(0,80)}deg"></i>' for _ in range(46))
cards=["cloud","editorial-gifts","wanas","editorial-hero"]
ring="".join(f'<div class="card" style="transform:rotateY({i*90}deg) translateZ(600px)"><img src="assets/img/{c}.webp"></div>' for i,c in enumerate(cards))
W=lambda s:" ".join(f'<span class="w">{x}</span>' for x in s.split())
sfx=[("whoosh-cinematic",2.0,.55,0,2.2),("whoosh-short",4.52,.8,0,.57),("whoosh",6.85,.75,0,.57),
 ("pop",2.95,.7,0,.7),("pop",3.3,.6,0,.7),("pop",3.65,.7,0,.7),("click-soft",5.25,.6,0,.36),
 ("whoosh-cinematic",7.1,.35,0,2.4),("riser",7.72,.5,3.0,2.0),("impact-bass-1",9.72,1,0,2.1),("sparkle",10.05,.6,0,1.8)]
aud="\n".join(f'<audio id="sfx{i}" class="clip" src="assets/sfx/{n}.mp3" data-start="{s}" data-duration="{d}" data-media-start="{m}" data-volume="{v}" data-track-index="{5+i%3}"></audio>' for i,(n,s,v,m,d) in enumerate(sfx))
html=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>ROVA demo</title>
<script src="assets/gsap.min.js"></script><style>
@font-face{{font-family:Ruqaa;font-weight:700;src:url(assets/fonts/ruqaa.woff2)}}
@font-face{{font-family:PlexAr;font-weight:700;src:url(assets/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2)}}
@font-face{{font-family:PlexAr;font-weight:500;src:url(assets/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2);unicode-range:U+0600-06FF}}
@font-face{{font-family:PlexAr;font-weight:500;src:url(assets/fonts/ibm-plex-sans-arabic-latin-500-normal.woff2);unicode-range:U+0000-00FF}}
*{{margin:0;box-sizing:border-box}}body{{background:#0e2e20}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:PlexAr;color:#0e2e20;background:#0e2e20}}
.sc,.fill{{position:absolute;inset:0;overflow:hidden}}
h2{{position:absolute;left:100px;width:800px;top:268px;font:700 98px/1.22 PlexAr;text-align:center}}
h2 .w{{display:inline-block}} .g{{color:#c9a465}}
.band{{position:absolute;left:0;top:560px;width:1080px;height:1130px;overflow:hidden}}
.band img{{position:absolute;left:-35px;top:0;width:1150px;height:1150px;object-fit:cover}}
.chip{{position:absolute;background:#0e2e20;color:#f6f2e9;font:700 46px/1 PlexAr;padding:22px 34px 26px;border-radius:60px;z-index:3}}
.dot{{position:absolute;width:30px;height:30px;border-radius:50%;background:#c9a465;border:6px solid #f6f2e9;z-index:3}}
svg{{position:absolute;inset:0;z-index:2}}
.rib{{position:absolute;left:-900px;width:2900px;height:640px;background:linear-gradient(180deg,#0b2418,#2f5a3c 22%,#174029 48%,#4d7a52 70%,#0e2e20)}}
#ink{{position:absolute;left:330px;top:1080px;width:380px;text-align:center;font:700 150px/1.35 Ruqaa;color:#0e2e20}}
#stage{{position:absolute;left:0;top:560px;width:1080px;height:1000px;perspective:1700px;perspective-origin:50% 42%}}
#ring{{position:absolute;left:230px;top:60px;width:620px;height:775px;transform-style:preserve-3d}}
.card{{position:absolute;inset:0;background:#f6f2e9;padding:14px;backface-visibility:hidden}}
.card img{{width:100%;height:100%;object-fit:cover;display:block}}
#logo{{position:absolute;left:330px;top:330px;width:420px}}
#tag{{position:absolute;left:150px;width:780px;top:905px;text-align:center;font:700 66px/1.3 PlexAr;color:#f6f2e9}}
#sub{{position:absolute;left:100px;width:880px;top:1070px;text-align:center;font:500 46px/1.5 PlexAr;color:#cfdac6}}
#halo{{position:absolute;left:340px;top:380px;width:400px;height:400px;border:10px solid #c9a465;border-radius:50%}}
#fl i{{position:absolute;background:#c9a465}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="12.5" data-width="1080" data-height="1920">
<div id="s1" class="sc clip" data-start="0" data-duration="2.55" data-track-index="0" style="z-index:1"><div class="fill" style="background:#f6f2e9">
 <h2 id="t1">{W("الهدية دي")}<br>{W("مش من مصنع")}</h2><div class="band" style="clip-path:{torn()}"><div class="fill" id="z1"><img src="assets/img/editorial-gifts.webp"></div></div></div></div>
<div id="s2" class="sc clip" data-start="2.45" data-duration="2.6" data-track-index="1" style="z-index:2"><div class="fill" id="p2" style="background:#e5d6bd">
 <h2 id="t2">{W("كل حاجة بتبدأ")}<br>{W("من خامة")}</h2><div class="band" style="clip-path:{torn()}"><div class="fill" id="z2"><img src="assets/img/editorial-supplies.webp"></div></div>
 <svg viewBox="0 0 1080 1920" fill="none" stroke="#0e2e20" stroke-width="7"><path class="ln" pathLength="100" d="M294 1097 L294 850"/><path class="ln" pathLength="100" d="M814 782 L690 650"/><path class="ln" pathLength="100" d="M750 1273 L590 1190"/></svg>
 <b class="dot" style="left:279px;top:1082px"></b><b class="dot" style="left:799px;top:767px"></b><b class="dot" style="left:735px;top:1258px"></b>
 <div class="chip" style="left:205px;top:775px">قوالب</div><div class="chip" style="left:560px;top:600px">شمع</div><div class="chip" style="left:440px;top:1140px">ألوان</div></div></div>
<div id="s3" class="sc clip" data-start="4.5" data-duration="2.95" data-track-index="0" style="z-index:3"><div class="fill" id="p3" style="background:#cfdac6">
 <h2 id="t3">{W("وبتخلص")}<br>{W("باسم حد بتحبه")}</h2><div class="band" style="clip-path:{torn()}"><div class="fill" id="z3"><img src="assets/img/editorial-custom.webp"></div></div>
 <div id="ink">ليلى</div></div></div>
<div id="s4" class="sc clip" data-start="6.9" data-duration="5.6" data-track-index="1" style="z-index:4"><div class="fill" id="iris"><div class="fill" id="g4" style="background:#3f5c3a"></div><div class="fill" id="g5" style="background:#0e2e20"></div>
 <h2 id="t4" style="color:#f6f2e9">{W("هدية")}<br>{W("لكل حكاية")}</h2>
 <div id="stage"><div id="ring">{ring}</div></div>
 <div id="fl" class="fill">{flecks}</div><div id="halo"></div>
 <img id="logo" src="assets/img/logo.webp"><div id="tag">هدايا وخامات هاند ميد</div><div id="sub">مستنيينك في بنها</div></div></div>
<div id="rb" class="sc clip" data-start="1.95" data-duration="1.3" data-track-index="2" style="z-index:9"><div class="rib" style="top:-260px"></div><div class="rib" style="top:340px"></div><div class="rib" style="top:940px"></div><div class="rib" style="top:1540px"></div></div>
{aud}
</div><script>
const tl=gsap.timeline({{paused:true}}),F=(a,b,c,t)=>tl.fromTo(a,b,c,t);
const words=(s,t)=>F(s+' .w',{{opacity:0,filter:'blur(12px)',scale:1.25}},{{opacity:1,filter:'blur(0px)',scale:1,duration:.32,stagger:.09,ease:'expo.out'}},t);
// 1 hook: first line is on screen at frame 0
F('#t1 .w:nth-of-type(n+3)',{{opacity:0,filter:'blur(12px)',scale:1.3}},{{opacity:1,filter:'blur(0px)',scale:1,duration:.3,stagger:.1,ease:'expo.out'}},.45);
F('#z1',{{scale:1.35,rotation:-5}},{{scale:1.04,rotation:0,duration:2.4,ease:'expo.out'}},0);
// satin ribbon wipe
F('.rib',{{x:i=>i%2?2700:-2700,rotation:-14}},{{x:0,duration:.42,stagger:.05,ease:'power3.in'}},1.95);
tl.to('.rib',{{x:i=>i%2?-2700:2700,duration:.5,stagger:.05,ease:'power3.out',immediateRender:false}},2.6);
// 2 infographic
words('#t2',2.75);F('#z2',{{scale:1.18}},{{scale:1,duration:.9,ease:'expo.out'}},2.55);
F('.dot',{{scale:0}},{{scale:1,duration:.3,stagger:.35,ease:'back.out(2)'}},2.85);
F('.ln',{{strokeDasharray:'100 120',strokeDashoffset:110}},{{strokeDashoffset:0,duration:.25,stagger:.35,ease:'power2.out'}},2.9);
F('.chip',{{scale:0,rotation:-8}},{{scale:1,rotation:0,duration:.4,stagger:.35,ease:'back.out(1.6)'}},2.97);
// vertical whip
F('#p2',{{y:0}},{{y:-1921,duration:.42,ease:'power3.inOut'}},4.52);
F('#z3',{{filter:'blur(18px)'}},{{filter:'blur(0px)',duration:.5,ease:'power2.in'}},4.52);
F('#p3',{{y:1920}},{{y:0,duration:.42,ease:'power3.inOut'}},4.52);
// 3 name written on the tag
words('#t3',4.85);
F('#ink',{{rotation:-28,clipPath:'inset(-20% 0% -20% 100%)'}},{{rotation:-28,clipPath:'inset(-20% 0% -20% 0%)',duration:.95,ease:'power1.inOut'}},5.25);
// iris out of the name
F('#iris',{{clipPath:'circle(0px at 520px 1180px)'}},{{clipPath:'circle(1700px at 520px 1180px)',duration:.6,ease:'power3.inOut'}},6.9);
words('#t4',7.25);
F('#ring',{{rotationY:20,rotationX:-6,z:-430}},{{rotationY:-360,rotationX:-6,z:-430,duration:2.5,ease:'power2.inOut'}},7);
// 4 collapse to mark
tl.to('#t4',{{opacity:0,filter:'blur(10px)',duration:.2}},9.35);
F('#stage',{{scale:1,y:0,opacity:1}},{{scale:.02,y:-440,duration:.42,ease:'power3.in',immediateRender:false}},9.32);
tl.to('#stage',{{opacity:0,duration:.01}},9.74);
F('#g5',{{opacity:0}},{{opacity:1,duration:.4,ease:'power2.inOut'}},9.35);
F('#halo',{{scale:0,opacity:0}},{{scale:0,opacity:1,duration:.01}},9.72);
tl.to('#halo',{{scale:5,opacity:0,duration:.8,ease:'expo.out'}},9.74);
F('#logo',{{scale:.3,opacity:0}},{{scale:1,opacity:1,duration:.6,ease:'back.out(1.5)'}},9.74);
F('#fl i',{{x:(i,e)=>540-parseFloat(e.style.left),y:(i,e)=>580-parseFloat(e.style.top),opacity:0,scale:0}},{{x:0,y:0,opacity:1,scale:1,duration:1,ease:'expo.out'}},9.74);
tl.to('#fl i',{{y:'+=170',rotation:200,opacity:0,duration:1.7,ease:'power1.in',stagger:{{amount:.25,from:'random'==0?0:'start'}}}},10.6);
F('#tag',{{opacity:0,filter:'blur(12px)',y:30}},{{opacity:1,filter:'blur(0px)',y:0,duration:.45,ease:'expo.out'}},10.1);
F('#sub',{{opacity:0,filter:'blur(12px)'}},{{opacity:1,filter:'blur(0px)',duration:.4,ease:'expo.out'}},10.45);
window.__timelines=window.__timelines||{{}};window.__timelines.main=tl;
</script></body></html>'''
html=html.replace("from:'random'==0?0:'start'","from:'start'")
open("index.html","w").write(html)
