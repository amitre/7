'use client';
import {useState} from 'react';
import {Phone,ShieldCheck,Truck,Clock,ChevronDown,ArrowLeft} from 'lucide-react';
const whatsappPhone='972506423382';
const packages=[0,30,40,50,60,70,80].map(chairs=>({
  title:chairs===0?'אוהל בלבד':chairs+' כיסאות + '+chairs/10+' שולחנות',
  chairs,
  tables:chairs/10,
  price:1500+chairs*10+(chairs/10)*50
}));
const extras=[
  {name:'כיסא',price:10},{name:'שולחן',price:50},
  {name:'תאורה',price:150},{name:'מייחם',price:50},
  {name:'פלטת חימום',price:50},{name:'פטריית חימום',price:200},
  {name:'מאוורר',price:150},{name:'מצנן',price:250},
  {name:'מזגן נייד',price:300},{name:'מקרר',price:400}
];
const money=(value:number)=>'₪'+value.toLocaleString('he-IL');
const faqs=[['כמה זמן מראש צריך להזמין?','מומלץ לפנות מוקדם ככל האפשר. זמינות ומועד הקמה יתואמו ישירות מול נותן השירות.'],['האם ההשכרה כוללת הקמה ופירוק?','כן. כל החבילות כוללות הקמה ופירוק. הובלה חינם באזור המרכז; מחוץ לאזור המרכז העלות תיקבע לפי היישוב ותנאי הגישה.'],['האם אפשר להזמין ציוד נוסף?','כן. אפשר לבחור כיסאות, שולחנות, תאורה, ציוד חימום וקירור, מייחם ומקרר בטופס. המחירים והכמויות מתעדכנים בסיכום המחיר.'],['איזה גודל אוהל מתאים לכמות הכיסאות?','גודל האוהל וסידור הישיבה יתואמו מראש בהתאם לכמות הציוד ולתנאי השטח.'],['האם ניתן להתקין סוכה בחצר או בחניה?','ההתאמה תלויה במידות השטח, בגישה ובתנאי הבטיחות. נבדוק את הפרטים לפני ההתקנה.']];
export default function Home(){
 const [open,setOpen]=useState<number|null>(0);
 const [form,setForm]=useState({name:'',city:'',date:'',package:'',extras:{} as Record<string,number>,notes:''});
 const selectedPackage=packages.find(p=>p.title===form.package);
 const selectedExtras=extras.map(x=>({...x,quantity:form.extras[x.name]||0})).filter(x=>x.quantity>0);
 const extrasTotal=selectedExtras.reduce((sum,x)=>sum+x.price*x.quantity,0);
 const total=selectedPackage?selectedPackage.price+extrasTotal:null;
 const setQuantity=(name:string,value:number)=>{
   const quantity=Number.isFinite(value)?Math.max(0,Math.min(999,Math.trunc(value))):0;
   setForm(prev=>({...prev,extras:{...prev.extras,[name]:quantity}}));
 };
 const sendWhatsApp=(e:React.FormEvent<HTMLFormElement>)=>{
   e.preventDefault();
   if(!selectedPackage||total===null)return;
   const lines=['בקשה חדשה להצעת מחיר | אוהל עד הבית','','שם מלא: '+form.name,'יישוב: '+form.city,'מועד מבוקש: '+(form.date||'לא צוין'),
   'חבילה: '+selectedPackage.title+' | '+money(selectedPackage.price),
   'ציוד בחבילה: '+selectedPackage.chairs+' כיסאות, '+selectedPackage.tables+' שולחנות',
   'תוספות: '+(selectedExtras.length?selectedExtras.map(x=>x.name+' × '+x.quantity+' = '+money(x.price*x.quantity)).join(', '):'ללא תוספות'),
   'סה״כ תוספות: '+money(extrasTotal),'הרכבה ופירוק: ₪0',
   'סה״כ לתשלום: '+money(total)+' (הובלה חינם באזור המרכז)',
   'מחוץ למרכז: עלות ההובלה תיקבע לפי היישוב ותנאי הגישה.',
   'גודל האוהל וסידור הישיבה בתיאום מראש.',
   'פרטים נוספים: '+(form.notes||'אין')];
   window.location.href='https://wa.me/'+whatsappPhone+'?text='+encodeURIComponent(lines.join('\n'));
 };
return <><header className="header"><div className="wrap nav"><a className="brand" href="#home"><span className="brandmark">✦</span><span>אוהל עד הבית<small>השכרת סוכות אבלים בכל הארץ</small></span></a><nav><a href="#solutions">החבילות והמחירים</a><a href="#how">איך זה עובד</a><a href="#faq">שאלות נפוצות</a></nav><a className="navcta" href="#contact">קבלת הצעת מחיר <ArrowLeft size={16}/></a></div></header><main><section id="home" className="hero"><div className="wrap heroGrid"><div><span className="eyebrow">השכרת סוכות אבלים בפריסה ארצית</span><h1>אוהל עד הבית<br/><em>דואגים לכם ברגעים החשובים.</em></h1><p className="lead">השכרת סוכות אבלים וציוד לשבעה בכל רחבי הארץ. אנחנו דואגים לפרטים, כדי שתוכלו להתמקד במשפחה.</p><div className="actions"><a className="primary" href="#contact">לקבלת הצעת מחיר <ArrowLeft size={18}/></a><a className="secondary" href="#solutions">לצפייה בחבילות</a></div><div className="trust"><span><ShieldCheck size={19}/> שירות מכבד וקשוב</span><span><Truck size={19}/> הקמה ופירוק בתיאום</span><span><Clock size={19}/> שירות בכל הארץ</span></div></div><div className="heroArt"><img src="/images/tent-exterior.webp" alt="אוהל לבן עם חלונות, כיסאות ושולחנות, מואר בשעות הערב" width={1448} height={1086} fetchPriority="high"/></div></div></section><section className="intro wrap photoIntro"><div className="introCopy"><h2>כשהמשפחה צריכה להיות יחד,<br/>נדאג למקום המתאים.</h2><p>בימי השבעה, אנחנו דואגים למרחב ולציוד הנדרש, כדי שתוכלו להתמקד במשפחה.</p></div><img className="interiorPhoto" src="/images/tent-interior.webp" alt="פנים האוהל עם כיסאות, שולחנות, תאורה ופטריות חימום" width={1086} height={1448} loading="lazy"/></section>
<section id="solutions" className="section cream"><div className="wrap">
<div className="sectionHead"><div><h2>בחרו את החבילה המתאימה לכם</h2><p className="sectionSubtitle">אוהל החל מ־1,500 ₪, עם דפנות, הקמה ופירוק. בחרו חבילה לפי כמות הכיסאות והשולחנות הדרושה לכם, והוסיפו ציוד לפי הצורך.</p></div></div>
<div className="packageTable"><div className="packageRow packageHeader"><span>חבילה</span><span>כיסאות</span><span>שולחנות</span><span>מחיר לשבעה</span><span></span></div>
{packages.map(p=><div className={'packageRow '+(form.package===p.title?'chosenPackage':'')} key={p.title}><span className="packageTitle">{p.chairs===0?'אוהל בלבד':'אוהל + ריהוט'}</span><span className="countCell"><span className="mobileLabel">כיסאות</span>{p.chairs}</span><span className="countCell"><span className="mobileLabel">שולחנות</span>{p.tables}</span><strong className="packageCost">{money(p.price)}</strong><a className="packageSelect" href="#contact" onClick={()=>setForm(prev=>({...prev,package:p.title}))}>בחירה <ArrowLeft size={16}/></a></div>)}</div>
<p className="note">כל המחירים כוללים הקמה ופירוק והובלה חינם באזור המרכז. מחוץ למרכז, עלות ההובלה תיקבע לפי היישוב ותנאי הגישה. גודל האוהל וסידור הישיבה יאושרו בהתאם לכמות הציוד ולתנאי השטח. תוספות מתומחרות בנפרד. יש לוודא אם המחירים כוללים מע״מ.</p>
</div></section><section id="how" className="section wrap"><div className="center"><span className="eyebrow">תהליך פשוט ורגיש</span><h2>שלושה צעדים, ואנחנו כאן לעזור</h2></div><div className="steps"><div><b>01</b><h3>מספרים לנו מה צריך</h3><p>מיקום, מועד, חבילה וציוד נלווה.</p></div><div><b>02</b><h3>מקבלים הצעה מותאמת</h3><p>נבחן את הצרכים ואת האפשרויות המתאימות.</p></div><div><b>03</b><h3>מתארגנים לשבעה</h3><p>מתאמים הובלה, הקמה ופירוק לפי ההזמנה.</p></div></div></section><section className="quote"><div className="wrap"><span>״</span><h2>ברגעים של פרידה,<br/>חשוב שיהיה מקום להיות יחד.</h2><p>פתרון אירוח שיאפשר לכם להתמקד במשפחה ובאנשים הקרובים.</p></div></section><section id="faq" className="section wrap faq"><div><span className="eyebrow">מידע שימושי</span><h2>שאלות נפוצות</h2><p>תשובות לשאלות שעולות בזמן ההתארגנות לשבעה.</p></div><div className="faqList">{faqs.map(([q,a],i)=><div className="faqItem" key={q}><button onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i}>{q}<ChevronDown className={open===i?'rotated':''} size={20}/></button>{open===i&&<p>{a}</p>}</div>)}</div></section><section id="contact" className="section contact"><div className="wrap contactGrid"><div><span className="eyebrow">יצירת קשר</span><h2>כאן כדי לעזור,<br/>בדרך פשוטה ורגישה.</h2><p>מלאו את הפרטים ונכין עבורכם הודעת WhatsApp עם כל פרטי הבקשה. לאחר מכן לחצו על שליחה ב־WhatsApp כדי להעביר אותה אלינו.</p><a className="contactPhone" href="tel:0506423382"><Phone size={25}/><span className="contactPhoneNumber" dir="ltr">050-6423382</span><span className="contactPhoneName">(ירון)</span></a></div><form onSubmit={sendWhatsApp}><div className="formGrid"><label>שם מלא<input name="שם מלא" required placeholder="איך קוראים לכם?" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>יישוב<input name="יישוב" required placeholder="איפה נדרשת הסוכה?" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/></label><label>מועד מבוקש<input name="מועד מבוקש" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label>החבילה המבוקשת<select name="חבילה מבוקשת" required value={form.package} onChange={e=>setForm({...form,package:e.target.value})}><option value="">בחרו חבילה</option>{packages.map(p=><option key={p.title} value={p.title}>{p.title} - ₪{p.price.toLocaleString("he-IL")}</option>)}</select></label><fieldset className="extrasField full"><legend>תוספות לבחירה</legend><p>בחרו את הכמות הדרושה מכל פריט. המחיר מתעדכן אוטומטית.</p><div className="quantityList">{extras.map(x=>{
 const quantity=form.extras[x.name]||0;
 return <div className="quantityRow" key={x.name}><div className="extraInfo"><strong>{x.name}</strong><span>{money(x.price)} ליחידה</span></div><div className="quantityControls">
 <button type="button" aria-label={'הפחתת '+x.name} disabled={quantity===0} onClick={()=>setQuantity(x.name,quantity-1)}>−</button>
 <input type="number" min={0} max={999} step={1} inputMode="numeric" aria-label={'כמות '+x.name} value={quantity} onChange={e=>setQuantity(x.name,Number(e.target.value))}/>
 <button type="button" aria-label={'הוספת '+x.name} disabled={quantity===999} onClick={()=>setQuantity(x.name,quantity+1)}>+</button>
 </div></div>;
})}</div></fieldset><div className="priceSummary full" aria-live="polite"><div><span>מחיר החבילה</span><strong>{selectedPackage?"₪"+selectedPackage.price.toLocaleString("he-IL"):"יש לבחור חבילה"}</strong></div><div><span>תוספות שנבחרו</span><strong>₪{extrasTotal.toLocaleString("he-IL")}</strong></div><div><span>הרכבה ופירוק</span><strong>₪0</strong></div><div className="priceSummaryTotal"><span>סה״כ לתשלום (הובלה חינם באזור המרכז)</span><strong>{total!==null?"₪"+total.toLocaleString("he-IL"):"בחרו חבילה"}</strong></div><small>מחוץ לאזור המרכז, עלות ההובלה תיקבע לפי היישוב ותנאי הגישה. גודל האוהל והמחיר הסופי יאושרו מול ירון.</small></div><label className="full">פרטים נוספים<textarea name="פרטים נוספים" rows={3} placeholder="פרטי גישה לשטח, בקשות מיוחדות או מידע נוסף" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></label></div><button className="primary submit" type="submit">המשך לשליחה ב־WhatsApp <ArrowLeft size={18}/></button><small>לחיצה על הכפתור תפתח WhatsApp עם הודעה מוכנה. כדי שהבקשה תגיע לירון, יש ללחוץ על שליחה בתוך WhatsApp. השירות ללא עלות.</small></form></div></section></main><footer><div className="wrap footer"><div className="brand"><span className="brandmark">✦</span><span>אוהל עד הבית<small>השכרת סוכות אבלים בכל הארץ</small></span></div><a href="tel:0506423382">ירון: 050-6423382</a><span>© {new Date().getFullYear()} כל הזכויות שמורות</span><a href="#home">בחזרה למעלה ↑</a></div></footer></>}
