function roll(){var w=v('q-w'),t0=v('q-t'),L=v('q-l'),a=v('q-a')||0,dh=v('q-d'),dens=parseFloat($('q-m').value);
if(!(w>0&&t0>0&&L>0))return err('q-out','Enter width, thickness and strip length');
var A=w*t0*(1+a/100),dm=2*Math.sqrt(A/Math.PI),g=Math.round(36-39*Math.log(dm/.127)/Math.log(92)),dg=.127*Math.pow(92,(36-g)/39);
var rows=[['Wire diameter (same length)',f(dm,2)+' mm'],['Usable wire range',f(Math.min(t0,w),2)+' – '+f(Math.max(t0,w),2)+' mm'],['Nearest gauge (B&S)',g+' ('+f(dg,2)+' mm)'],['Strip weight',f(w*t0*L*10/1000*dens,2)+' g']];
if(dh>0){rows.push(['Wire length needed',f(A*L/(Math.PI*dh*dh/4),1)+' cm']);if(dh<Math.min(t0,w)||dh>Math.max(t0,w))rows.push(['Check',t('Wire diameter is outside the usable range')])}
out('q-out',rows)}

function allColors(){var W=v('ac-w'),T=$('ac-u').value==='k'?v('ac-p')/24:v('ac-p')/1000,H='';
if(!(W>0&&T>0&&T<1)){$('ac-out').innerHTML='<dl class="out"><div><dt class="err">'+t('Enter weight and a gold purity below 24k')+'</dt><dd></dd></div></dl>';return}
var N={Au:'Gold',Ag:'Silver',Cu:'Copper',Zn:'Zinc',Pd:'Palladium',Ni:'Nickel'};
Object.keys(CR).forEach(function(c){var r=CR[c],rows=[],white=(r.Pd||0)+(r.Ni||0)>0;
['Au','Ag','Cu','Zn','Pd','Ni'].forEach(function(m){var p=m==='Au'?T*100:(r[m]||0)*(1-T);if(p>0)rows.push('<div><dt>'+t(N[m])+'</dt><dd>'+f(p,2)+' % · '+f(W*p/100,2)+' g</dd></div>')});
if(white&&T>.8)rows.push('<div><dt>'+t('Check')+'</dt><dd>'+t('White needs 18k or lower purity')+'</dd></div>');
H+='<h2>'+t(c)+'</h2><dl class="out">'+rows.join('')+'</dl>'});
$('ac-out').innerHTML=H}

if(!$('ac-w'))$('color').insertAdjacentHTML('beforeend',`<h2>All gold colors</h2>
<p class="hint">Enter the final weight and the gold purity. You get the percent and grams of every metal in every gold color.</p>
<div class="grid">
<label>Final weight wanted (g)<input id="ac-w" type="number" inputmode="decimal" value="10" step="any"></label>
<label>Purity entered as<select id="ac-u"><option value="k" selected>Karat (k)</option><option value="f">Fineness (‰, e.g. 750)</option></select></label>
<label>Gold purity<input id="ac-p" type="number" inputmode="decimal" value="18" step="any"></label>
</div>
<div id="ac-out"></div>`);
document.addEventListener('input',allColors);
document.addEventListener('change',allColors);

Object.assign(FA,{'All gold colors':'همهٔ رنگ‌های طلا','Enter the final weight and the gold purity. You get the percent and grams of every metal in every gold color.':'وزن نهایی و عیار طلا را وارد کنید. درصد و گرم همهٔ فلزها برای همهٔ رنگ‌های طلا نمایش داده می‌شود.','Final weight wanted (g)':'وزن نهایی مورد نظر (گرم)','Gold purity':'عیار طلا','Enter weight and a gold purity below 24k':'وزن و عیاری کمتر از 24 وارد کنید',
'Melt':'ذوب','Melt lots into one alloy':'ذوب چند طلا در یک آلیاژ','Add every lot of melted gold with its weight and purity. Enter the purity you want, and see how much fine gold or alloy metal to add.':'همهٔ طلاهای آب‌شده را با وزن و عیارشان اضافه کنید. عیار مورد نظر را بدهید تا ببینید چقدر طلای خالص یا فلز آلیاژ باید اضافه کنید.','Purity entered as':'عیار به صورت','Target purity':'عیار هدف','Final weight wanted (g), optional':'وزن نهایی مورد نظر (گرم)، اختیاری','Fine gold fineness (‰)':'خلوص طلای خالص برای افزودن (‰)','Alloy metal fineness (‰)':'خلوص فلز آلیاژ (‰)','Weight (g)':'وزن (گرم)','Add lot':'افزودن طلا','Add at least one lot with weight and purity':'حداقل یک طلا با وزن و عیار اضافه کنید','Check the target and the purity of the added metals':'عیار هدف و خلوص فلزهای افزودنی را بررسی کنید','Wanted weight is less than the lots weigh':'وزن مورد نظر از وزن طلاهای موجود کمتر است','This weight cannot give that purity with these lots. Leave final weight empty to see the smallest addition':'با این وزن نمی‌شود به آن عیار رسید. وزن نهایی را خالی بگذارید تا کمترین مقدار افزودنی را ببینید','Add fine gold':'طلای خالص برای افزودن','Add alloy metal':'فلز آلیاژ برای افزودن','Already at target purity':'عیار همین حالا برابر هدف است','Final weight':'وزن نهایی','Final fineness':'خلوص نهایی','Fineness of the lots now':'خلوص طلاهای موجود','Weight of the lots':'وزن طلاهای موجود','Pure gold in the lots':'طلای خالص در طلاهای موجود',
'Rolling':'نورد','Wire to strip':'مفتول به تسمه','Rolling keeps the volume of metal the same. The wire whose cross-section equals the strip’s makes a strip of the same length, and a thicker wire makes a shorter piece. A good wire diameter lies between the strip thickness and width.':'نورد حجم فلز را ثابت نگه می‌دارد. مفتولی که مساحت مقطعش با تسمه برابر باشد، تسمه‌ای با همان طول می‌سازد و مفتول ضخیم‌تر قطعه‌ای کوتاه‌تر می‌سازد. قطر مناسب مفتول بین ضخامت و عرض تسمه است.','Strip width (mm)':'عرض تسمه (میلی‌متر)','Strip thickness (mm)':'ضخامت تسمه (میلی‌متر)','Strip length (cm)':'طول تسمه (سانتی‌متر)','Loss in rolling and filing (%)':'ضایعات نورد و سوهان‌کاری (%)','Wire diameter you have (mm)':'قطر مفتولی که دارید (میلی‌متر)','Wire diameter (same length)':'قطر مفتول (برای طول برابر)','Usable wire range':'محدودهٔ قطر مناسب مفتول','Nearest gauge (B&S)':'نزدیک‌ترین گیج (B&S)','Wire length needed':'طول مفتول لازم','Check':'بررسی','Wire diameter is outside the usable range':'قطر مفتول خارج از محدودهٔ مناسب است','Enter width, thickness and strip length':'عرض، ضخامت و طول تسمه را وارد کنید'});

var _al=applyLang;applyLang=function(){_al();allColors()};
applyLang();