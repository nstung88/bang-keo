// Nút chuông thông báo, dùng chung cho index.html, chon.html, yeu-thich.html (cần lua-chon.js nạp trước).
// Nên đánh: giá thấy được >= giá tối thiểu. Nên chọn: kèo sáng lên hoặc giá sát mức nhất, chưa chọn. Nên hủy: kèo xấu đi. Đã xem lưu trong máy (localStorage.chuong).
{const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},S=(n,c=2)=>Number(n).toLocaleString("vi-VN",{minimumFractionDigits:c,maximumFractionDigits:c});
const TZ={timeZone:"Europe/Moscow"},gio=s=>new Date(s).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",...TZ}),ngay=s=>{const k=x=>new Date(x).toLocaleDateString("en-CA",TZ),a=k(s);return a===k(Date.now())?"hôm nay":a===k(Date.now()+864e5)?"ngày mai":"ngày "+a.slice(8)+"/"+a.slice(5,7)};
document.head.append(E("style","",`
header{position:relative}#chuong{position:absolute;top:12px;right:max(12px,calc(50% - 398px));width:48px;height:48px;padding:0;min-height:0;border:0;border-radius:50%;background:#ffffff24;color:#fff;display:grid;place-items:center;cursor:pointer;z-index:2}
#chuong svg{width:26px;height:26px}#chuong:focus-visible,#bc button:focus-visible{outline:3px solid #ffd34d;outline-offset:2px}#chuong.ngon{background:#ffd34d;color:#221a00}header h1{padding-right:56px}
#chuong i{position:absolute;top:-3px;right:-3px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#d3201f;color:#fff;font:700 14px/22px system-ui,sans-serif}#chuong i:empty{display:none}
#bn[hidden]{display:none!important}#bn{display:block;width:100%;border:0;border-radius:0;min-height:0;background:#ffd34d;color:#221a00;font:600 17px/1.35 Barlow,system-ui,sans-serif;padding:14px 16px;text-align:center;cursor:pointer}
@media(prefers-reduced-motion:no-preference){#chuong.ngon svg{animation:rung 2.4s ease-in-out infinite;transform-origin:50% 10%}@keyframes rung{0%,30%,100%{transform:none}5%,15%{transform:rotate(16deg)}10%,20%{transform:rotate(-16deg)}}}
#bc{width:min(560px,100%);max-width:none;max-height:88dvh;margin:auto auto 0;padding:0;border:0;border-radius:16px 16px 0 0;background:var(--bg);color:var(--ink);overflow:auto}#bc::backdrop{background:#000a}@media(min-width:620px){#bc{margin:auto;border-radius:16px}}
#bc .dau{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--bg);padding:14px 16px;border-bottom:1px solid var(--line)}#bc .dau b{font:700 26px/1.1 "Barlow Condensed",sans-serif}#bc .dau button{min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:10px;background:none;color:var(--ink);font:600 16px Barlow,system-ui,sans-serif}
#bc .than{padding:4px 16px 28px}#bc h2{margin:20px 0 6px}#bc p{margin:4px 0}#bc .m{color:var(--mut);font-size:15px}
#bc .o{display:block;margin:10px 0;padding:12px 14px;border:1px solid var(--line);border-radius:12px;color:inherit;text-decoration:none}#bc .o b{display:block;font-size:19px}#bc .o small{display:block;color:var(--mut);font-size:14px}
#bc .danh .o{background:#ffd34d;border-color:#ffd34d;color:#221a00}#bc .danh .o b{font:700 26px/1.1 "Barlow Condensed",sans-serif}#bc .danh .o small{color:#4a3c00}#bc .huy .o{border:2px solid light-dark(#c3201f,#ff7d76)}`));
const b=E("button"),so=E("i"),bn=E("button"),dl=E("dialog");b.id="chuong";b.type=bn.type="button";bn.id="bn";bn.hidden=true;dl.id="bc";dl.setAttribute("aria-label","Thông báo kèo");
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>';b.append(so);
document.querySelector("header").append(b);document.querySelector("header").after(bn);document.body.append(dl);
let K=null,N=null,T=null,loi=false,XEM=[];try{XEM=JSON.parse(localStorage.chuong||"[]")}catch{}
const con=k=>new Date(k.gio)>Date.now();
function tinh(){const danh=[],chon=[],huy=[],g0=T||{},co=new Set();let cho=0;
 const o=(k,nhan,dong,nut)=>({ma:nhan+k.id,gio:k.gio,ten:k.keo,tran:k.tran+" · "+gio(k.gio)+" "+ngay(k.gio),dong,nut});
 const D=(K?K.ds:[]).filter(con),ten=k=>k.id in g0?g0[k.id]:k.so||"",con2=[];
 for(const k of D){const c=ten(k),r=k.ra||{},tt=r.toi_thieu_moi||k.toi_thieu,nhap=k.id in g0?GIA[k.id]:k.nhap?k.gia:null,g=nhap||r.gia_fonbet||k.gia;if(k.loai==="yt"&&!c&&(g<tt||k.dc?.muc==="trai"))continue; // kèo giải yêu thích chưa chọn: chỉ báo khi đủ giá và nguồn không mâu thuẫn
  if(!c)cho++;co.add(k.tran+k.keo);
  if(r.muc==="toi"){if(c!=="bo")huy.push(o(k,"h",[r.ly_do,c==="chot"?"Bạn đang chốt kèo này. Nên bấm Bỏ trước giờ đá.":"Bạn chưa chọn kèo này. Không nên chọn."],true));continue}
  if(g>=tt&&c!=="bo"){danh.push(o(k,"d",[k.loai==="ngon"&&!nhap?k.giai+". Chỉ đánh nếu Fonbet còn trả từ "+S(tt)+" trở lên. Lúc quét có nơi trả "+S(g)+". Khả năng thắng khoảng "+Math.round((r.xs_moi||k.xs)*100)+"%.":(nhap?"Giá bạn nhập ":r.gia_fonbet?"Giá Fonbet ":"Giá ghi nhận ")+S(g)+", cao hơn mức tối thiểu "+S(tt)+".",c==="chot"?"Bạn đã chốt kèo này.":"Bạn chưa chốt kèo này.",r.muc==="sang"?r.ly_do:""],true));continue}
  if(!c){if(r.muc==="sang")chon.push(o(k,"c",["Sáng hơn lúc ra kèo. "+(r.ly_do||""),"Chỉ đáng đánh tiền thật khi giá từ "+S(tt)+"."],true));else con2.push([g/tt,k,tt,g])}}
 if(!chon.length)for(const[,k,tt,g]of con2.sort((x,y)=>y[0]-x[0]).slice(0,2))chon.push(o(k,"c",["Trong các kèo chưa chọn, giá kèo này gần mức tối thiểu nhất: "+S(g)+" so với "+S(tt)+".","Hợp để chốt thử. Chưa đáng đánh tiền thật."],true));
 for(const k of(N?N.ds:[]).filter(con))if(!co.has(k.tran+k.keo))danh.push(o(k,"n",[k.giai+". Chỉ đánh nếu nhà cái của bạn còn trả từ "+S(k.toi_thieu)+" trở lên.","Lúc quét có nơi trả "+S(k.gia)+(k.nha_cai?" ("+k.nha_cai+")":"")+". Khả năng thắng khoảng "+Math.round(k.xs*100)+"%."],false));
 const s=(x,y)=>new Date(x.gio)-new Date(y.gio);return{danh:danh.sort(s),chon,huy:huy.sort(s),cho}}
function ve(){const t=tinh(),L=[...t.danh,...t.huy,...t.chon],moi=L.filter(x=>!XEM.includes(x.ma)).length;
 so.textContent=moi||"";b.classList.toggle("ngon",t.danh.length>0);b.setAttribute("aria-label","Thông báo kèo"+(moi?", "+moi+" mới":""));
 bn.hidden=!t.danh.some(x=>!XEM.includes(x.ma));bn.textContent=t.danh.length===1?"Có kèo đủ giá để đánh: "+t.danh[0].ten+", "+t.danh[0].tran+". Bấm để xem.":"Có "+t.danh.length+" kèo đủ giá để đánh. Bấm để xem.";
 if(!dl.open)return t;const c=dl.scrollTop,d=E("div","dau"),x=E("button","","Đóng"),m=E("div","than");x.type="button";x.onclick=()=>dl.close();d.append(E("b","","Thông báo kèo"),x);dl.replaceChildren(d,m);
 if(loi)m.append(E("p","m","Chưa tải được dữ liệu mới nhất, trang đang tự thử lại."));
 for(const[h,l,cl,rong]of[["Nên đánh",t.danh,"danh","Lúc này chưa có kèo nào đủ giá. Chuông sẽ đổi sang màu vàng khi có."],["Nên hủy",t.huy,"huy","Chưa có kèo nào xấu đi."],["Nên chọn",t.chon,"chon","Không còn kèo nào chờ chọn."]]){const s=E("section",cl);s.append(E("h2","",h));if(!l.length)s.append(E("p","m",rong));
  for(const k of l){const e=E(k.nut?"a":"div","o");if(k.nut)e.href="chon.html";e.append(E("b","",k.ten),E("span","",k.tran));for(const y of k.dong)if(y)e.append(E("small","",y));if(k.nut)e.append(E("small","","Bấm để mở trang chọn kèo."));s.append(e)}m.append(s)}
 m.append(E("p","m","Nên đánh nghĩa là giá cao hơn giá công bằng ít nhất 2%, không phải chắc thắng. Mỗi kèo nên dưới 1% vốn. Giá có thể đã đổi, hãy so lại trước khi đánh."));if(K)m.append(E("p","m","Dữ liệu lúc "+gio(K.luc)+" "+ngay(K.luc)+"."));dl.scrollTop=c;return t}
function mo(){dl.showModal();const t=ve();XEM=[...new Set([...XEM,...[...t.danh,...t.huy,...t.chon].map(x=>x.ma)])].slice(-300);try{localStorage.chuong=JSON.stringify(XEM)}catch{}ve()}
b.onclick=bn.onclick=mo;dl.onclick=e=>{if(e.target===dl)dl.close()};
async function tai(){if(document.hidden)return;const j=async f=>{const r=await fetch(f+"?t="+Date.now(),{cache:"no-cache"});if(!r.ok)throw 0;return r.json()};
 const r=await Promise.allSettled([j("keo.json"),j("ngon.json")]);loi=r.some(x=>x.status==="rejected");if(r[0].value)K=r[0].value;if(r[1].value)N=r[1].value;if(K)T=await docIssue(K)||T;ve()}
// Điện thoại có thể giữ bản trang cũ tới 10 phút: so bản đang giữ với bản trên máy chủ, khác thì tự tải lại (không làm khi đang gõ hoặc đang mở chuông)
async function banMoi(){if(document.hidden||dl.open||document.activeElement?.tagName==="INPUT")return;try{if(Date.now()-(+sessionStorage.taiLai||0)<9e4)return;
 for(const u of[location.pathname+location.search,"chuong.js","lua-chon.js"]){const[x,y]=await Promise.all(["force-cache","no-store"].map(c=>fetch(u,{cache:c}).then(r=>r.ok?r.text():Promise.reject())));
  if(x!==y){await fetch(u,{cache:"reload"});sessionStorage.taiLai=Date.now();if(!dl.open)location.reload();return}}}catch{}}
if(/github\.io$|^localhost$/.test(location.hostname)){banMoi();document.addEventListener("visibilitychange",banMoi);tai();setInterval(tai,3e5);document.addEventListener("visibilitychange",tai)}else b.hidden=true;
}
