// Lựa chọn kèo lưu bằng issue trong kho nstung88/bang-keo. Chỉ nhận issue của chủ kho, gửi trước giờ đá. Không có khóa hay token ở đây.
const KHO="nstung88/bang-keo",CHU=376427884;let _is=null,_luc=0,GIA={}; // GIA: giá thật người dùng nhập kèm lựa chọn chưa nạp, null nếu gửi không kèm giá
async function docIssue(K){ // K = keo.json; trả {mã kèo: "chot"|"bo"|""} của các lần gửi Claude chưa nạp vào sổ, hoặc null nếu lỗi
 if(!_is||Date.now()-_luc>15000){try{const r=await fetch("https://api.github.com/repos/"+KHO+"/issues?state=all&creator=nstung88&sort=created&direction=desc&per_page=30",{cache:"no-cache",headers:{Accept:"application/vnd.github+json"}});
  if(!r.ok)throw 0;_is=await r.json();_luc=Date.now()}catch{if(!_is)return null}}
 const o={},g={},M=new Map(K.ds.map(k=>[k.id,k]));
 for(const i of _is.filter(i=>i.user.id===CHU&&!i.pull_request&&i.number>(K.da_doc||0)).sort((a,b)=>a.number-b.number))
  for(const m of String(i.body||"").matchAll(/^- ([0-9a-f]{12}) (chot|bo|trong)\b(?: (\d{1,2}(?:\.\d{1,2})?)(?= |$))?/gm)){const k=M.get(m[1]);if(k&&new Date(i.created_at)<new Date(k.gio)){o[m[1]]=m[2]==="trong"?"":m[2];g[m[1]]=m[2]==="chot"&&+m[3]>1?+m[3]:null}}
 GIA=g;return o}
function linkGui(L){const n=new Date().toLocaleString("vi-VN",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
 return "https://github.com/"+KHO+"/issues/new?title="+encodeURIComponent("Chọn kèo "+n)+"&body="+encodeURIComponent(L.map(x=>"- "+x.id+" "+(x.chon||"trong")+(x.chon==="chot"&&x.gia?" "+x.gia.toFixed(2):"")+" ("+x.ten+")").join("\n")+"\n\nGiữ nguyên các dòng trên rồi bấm tạo.")}
const nhanRa=(r,chot)=>{if(!r||r.muc!=="sang"&&r.muc!=="toi")return null; // r lấy từ ra-lai.json; "sáng hơn" là xác suất tăng, chỉ dat_gia mới nói về giá
 const S=(n,c=2)=>Number(n).toLocaleString("vi-VN",{minimumFractionDigits:c,maximumFractionDigits:c}),x=r.muc==="toi",e=document.createElement("div"),b=document.createElement("b");e.className="ra "+(x?"xau":"tot");
 b.textContent=x?(chot?"Cảnh báo: kèo bạn đã chốt xấu đi, nên cân nhắc bỏ":"Cảnh báo, nên cân nhắc bỏ"):r.dat_gia===true?"Đề xuất: sáng hơn và đủ giá để đánh":"Sáng hơn lúc ra kèo";
 const L=[r.ly_do];if(r.gia_fonbet)L.push("Giá Fonbet mới "+S(r.gia_fonbet));L.push("Xác suất mới "+S(r.xs_moi*100,1)+"%, giá tối thiểu mới "+S(r.toi_thieu_moi));if(r.doi_hinh)L.push("Đã có đội hình");
 L.push("Rà lúc "+new Date(r.luc).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Moscow"}));e.append(b,L.filter(Boolean).join(". ")+".");return e};
