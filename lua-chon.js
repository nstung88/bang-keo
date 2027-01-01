// Lựa chọn kèo lưu bằng issue trong kho nstung88/bang-keo. Chỉ nhận issue của chủ kho, gửi trước giờ đá. Không có khóa hay token ở đây.
const KHO="nstung88/bang-keo",CHU=376427884;let _is=null,_luc=0;
async function docIssue(K){ // K = keo.json; trả {mã kèo: "chot"|"bo"|""} của các lần gửi Claude chưa nạp vào sổ, hoặc null nếu lỗi
 if(!_is||Date.now()-_luc>15000){try{const r=await fetch("https://api.github.com/repos/"+KHO+"/issues?state=all&creator=nstung88&sort=created&direction=desc&per_page=30",{cache:"no-cache",headers:{Accept:"application/vnd.github+json"}});
  if(!r.ok)throw 0;_is=await r.json();_luc=Date.now()}catch{if(!_is)return null}}
 const o={},M=new Map(K.ds.map(k=>[k.id,k]));
 for(const i of _is.filter(i=>i.user.id===CHU&&!i.pull_request&&i.number>(K.da_doc||0)).sort((a,b)=>a.number-b.number))
  for(const m of String(i.body||"").matchAll(/^- ([0-9a-f]{12}) (chot|bo|trong)\b/gm)){const k=M.get(m[1]);if(k&&new Date(i.updated_at)<new Date(k.gio))o[m[1]]=m[2]==="trong"?"":m[2]}
 return o}
function linkGui(L){const n=new Date().toLocaleString("vi-VN",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
 return "https://github.com/"+KHO+"/issues/new?title="+encodeURIComponent("Chọn kèo "+n)+"&body="+encodeURIComponent(L.map(x=>"- "+x.id+" "+(x.chon||"trong")+" ("+x.ten+")").join("\n")+"\n\nGiữ nguyên các dòng trên rồi bấm tạo.")}
const nhanRa=(r,chot)=>{if(!r||r.nhan!=="de_xuat"&&r.nhan!=="canh_bao")return null;const x=r.nhan==="canh_bao",e=document.createElement("div"),b=document.createElement("b");e.className="ra "+(x?"xau":"tot");
 b.textContent=x?(chot?"Cảnh báo: kèo bạn đã chốt đang xấu đi, nên bỏ":"Cảnh báo: nên bỏ"):"Đề xuất: kèo đang tốt lên";
 e.append(b,r.ly_do+(r.gia_moi?". Giá mới "+Number(r.gia_moi).toLocaleString("vi-VN",{minimumFractionDigits:2}):"")+". Xem lúc "+new Date(r.luc).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Moscow"}));return e};
