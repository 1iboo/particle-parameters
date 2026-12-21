const rows=[
["02","电源过热","温度保护。温度恢复后设备复查。"],
["03","水流故障","启用相应输入时收到外部停机信号。信号消失后设备复查。"],
["04","反馈失效","输出控制已到上限但反馈持续过低，保护锁存。"],
["06","系统干扰","这是面板文本，也可能对应过流相关保护；不能仅凭文字断定为外部干扰。反复触发可能转 07。"],
["07","电源过流","保护锁存，停止输出。记录故障并交授权维修人员核查。"],
["08","设定值过大","历史保留；本版固件无触发源，不承担设定电压上限校验。"],
["09","设定值过小","历史保留；本版固件无触发源，不承担设定电压下限校验。"],
["0A","启动故障","启动检查未通过，电压稳定后设备重新检查。"],
["0B","输出不平衡","本手册所述机型已停用对应输入，勿当作当前启用的保护项。"],
["0C","电源漏电","设备确认泄漏后停止输出，泄漏信号消失后复查；由授权人员排查原因。"],
["0D","电源电压过低","电压低于下限，设备延时等待恢复。"],
["0E","电源电压过高","断开主继电器并复查电压状态。"],
["10","运行中压差异常","设备重新采样；按手册，上报后自动清除，不停机。"],
["13","主板异常复位","看门狗或复位引脚异常，整机锁存。"],
["14","显示板异常复位","显示板记录复位并提示，继续运行。"],
["15","主板异常复位并有欠压记录","整机锁存，保留记录供维修核查。"],
["16","显示板异常复位并有欠压记录","显示板提示并记录，继续运行。"],
["17","主板程序运行异常","设备停止输出并断开主继电器；异常时可能无法正常上报码。"],
["18","打火寿命预警","显示板累计打火计数达到预警条件；安排检修评估，不是主板停机故障。"],
["19","反馈持续过低","手册将此工况与高压包退化关联。保护锁存，不能只凭报码判定必须换件。"],
["1B","持续异常负载或低烈度拉弧","设备短时关断并记账，多次触发可能转 07。"],
["1C","打火配额预警","预警本身不停机；复核瓶型、电极与已验证电压是否匹配。"],
["80","参数存储异常（EEPROM）","显示板尝试回退备份或出厂值。重新投入使用前，按批准配方核对恢复后的参数。"]
];
const local=new Set(["14","16","18","80"]);
// 面板映射、触发、设备动作、恢复（T126 系；不公开内部源码笔记）。
const info={
"02":["电源过热","温度采样高于高温保护值或低于下限。","停输出；高温档还会断开主继电器。","温度恢复后设备重新检查，满足条件后软启动。"],
"03":["水流故障","启用了相应输入，且外部停机输入有效。","停止输出。","输入恢复后复查清除；不能仅凭名称断定为水路本体故障。"],
"04":["","控制占空比达到上限且反馈持续过低约 2.5 秒。","停止输出、断主继电器，锁存并周期上报。","面板不能解除。排除原因后由授权人员按规程断电重启。"],
"06":["系统干扰","严重过流或相关硬件保护事件；文本不等于已查明外部电磁干扰。","立即停止输出，退避重试，分段恢复并观察。","可自动恢复；重试过密、累计过量或验证未通过可转为锁存码 07。"],
"07":["电源过流","保护次数、热累计、打火配额或恢复验证达到锁存条件。","停输出、断主继电器并周期上报。","先留存记录、排除原因，再由授权人员按规程断电重启。"],
"08":["设定值过大","当前固件没有有效触发源，属历史保留。","不作为实际限幅保护使用。","不适用。"],
"09":["设定值过小","当前固件没有有效触发源，属历史保留。","不作为实际限幅保护使用。","不适用。"],
"0A":["启动故障","主继电器断开时检测到母线采样过低或压差过大。","停止输出并断继电器，重建采样范围后复查。","电压稳定、复查通过后自动清除。"],
"0B":["输出不平衡","相应输入触发；手册所述机型该输入已停用。","仅在启用配置下，低压时先停输出再复查。","启用配置下信号消失后清除。"],
"0C":["电源漏电","漏电持续约 50 ms，或间歇事件累计达到 5 次。","先斩波，确认后停止输出。","泄漏信号消失后复查清除；保护自行清除不代替现场查因。"],
"0D":["电源电压过低","启动或复查时电压采样低于下限。","上报并延时等待。","电压回升后自动清除。"],
"0E":["电源电压过高","电压采样达到上限。","断主继电器、闪灯，重新跟踪电压。","电压回落后复查清除。"],
"10":["","运行中检测到母线最大、最小采样值的差超过门限。","清除旧跟踪值、重新采样；本项不停机。","上报后自动清除。"],
"13":["","主板看门狗或复位输入异常。","整机锁存，断主继电器并周期上报。","查明原因后按规程断电；面板操作不能清除。"],
"14":["","显示板自身出现异常复位。","显示板提示并写记录，继续运行。","不是主板停机锁存；保留记录，重复出现时联系维修。"],
"15":["","主板异常复位且伴有欠压证据。","主继电器断开，整机锁存。","保留记录并核查供电，排除原因后按规程断电。"],
"16":["","显示板异常复位且伴有欠压记录。","显示板提示、写记录，继续运行。","核对供电及复发情况，不按主板锁存故障处理。"],
"17":["","主板程序异常进入陷阱流程。","停止输出、断主继电器并尝试留痕；主程序异常时可能无法正常上报。","原表未给出可靠的自动恢复方式；停用报修。"],
"18":["","本版打火累计达到 10 万次（旧版门限不同）。","显示板提示寿命预警，不自动停机。","安排检修或高压包评估；非主板锁存。"],
"19":["","反馈低于设定值的 40%，同时占空比到顶或电流达到 L1，持续约 3 秒。","停输出并断主继电器，保护锁存。","排除原因后按规程断电重启。报码与高压包退化相关，但不能凭此直接判定换件。"],
"1B":["","反馈持续在设定值约 40%～95%，电流达到 L1 且占空比到顶约 3 秒。","执行一次间歇保护，关断、记账后限速恢复。","本码上报后清除；累计 10 次间歇保护可转为 07。"],
"1C":["","打火小时配额达到预警线 180（锁存线 300 的 60%）。","仅预警，上报一次，不停机。","累计值回落后自动复位。核对瓶型、电极、已验证电压。"],
"80":["","当前参数存储区校验失败。","优先回退至备份区；备份也失败则恢复出厂默认。","设备可能继续运行；人员必须按批准配方重新核对参数，不能把默认值当作已验证值。"]
};
const q=document.querySelector("#query"),out=document.querySelector("#results");
const source = [...document.querySelectorAll('[data-hv]')].map(node => ({
 node, zh: node.textContent, path: node.dataset.hv.split('.')
}));
const heading = document.querySelector('.chapter h1');
const subtitle = document.querySelector('.chapter p');
const meta = document.querySelector('#originals .meta');
const viewer = document.querySelector('.viewer-sheet');
const documents = [...document.querySelectorAll('.downloads li')].map(li => ({
 title:li.querySelector('strong'), label:li.querySelector('small'),
 zh:li.querySelector('strong').textContent, original:li.querySelector('small').textContent
}));
const original = {title:heading.textContent, subtitle:subtitle.textContent, meta:meta.textContent,
 sheet:viewer.getAttribute('aria-label'), page:document.title};
let pack;
window.renderHvld = lang => {
 pack = window.hvPack(lang);
 for(const {node,zh,path:[id,key]} of source) node.textContent=pack?pack[id][key]:zh;
 heading.textContent=pack?.title||original.title;
 subtitle.textContent=pack?.subtitle||original.subtitle;
 meta.textContent=pack?.meta||original.meta;
 viewer.setAttribute('aria-label',pack?.sheet||original.sheet);
 document.title=pack?pack.title+' | Tofflon · HVLD':original.page;
 documents.forEach(({title,label,zh,original},i)=>{
  title.textContent=pack?pack[['safetyDoc','codeDoc','slideDoc'][i]]:zh;
  label.textContent=pack?original.replace('页',pack.pages):original;
 });
 search();
};
function search(){
 document.querySelector("#clear-query").hidden=!q.value;
 const s=q.value.trim(),hex=/^(?:0x)?([a-f\d]{1,2})$/i.exec(s);
 const locale=document.documentElement.lang;
 const fold=value=>value.toLocaleLowerCase(locale).normalize('NFD').replace(/\p{M}/gu,'');
 const found=rows.filter(([k,n,d])=>!s||(hex?k===hex[1].toUpperCase().padStart(2,"0"):
   fold([n,d,...info[k],...(pack?.codes[k]||[])].join(" ")).includes(fold(s))));
 const open=new Set([...out.querySelectorAll('details[open]')].map(el=>el.parentElement.dataset.code));
 out.replaceChildren();document.querySelector("#count").textContent=found.length?"共 "+found.length+" 条":"未找到匹配项。请核对面板字符和固件版本。";
 for(const [k,zhTitle,zhSummary] of found){
  const [name,summary,...detail]=pack?pack.codes[k]:[zhTitle,zhSummary,...info[k].slice(1)];
  const origin=pack?(local.has(k)?pack.local:pack.board):(local.has(k)?"显示板本地码":"主板故障码");
  const a=document.createElement("article");
  a.dataset.code=k;
  for(const [tag,str] of [["small",origin+" · "+(pack?.decimal||"十进制")+" "+parseInt(k,16)],["h3","0x"+k+"　"+name],["p",summary]]){
   const el=document.createElement(tag);el.textContent=str;a.append(el)
  }
  const box=document.createElement("details"),sum=document.createElement("summary"),dl=document.createElement("dl");
  box.open=open.has(k);
  sum.textContent="查看触发、动作与恢复";box.append(sum,dl);
  const labels=pack?[pack.panel,pack.trigger,pack.action,pack.recovery]:["面板文本","触发条件","设备动作","恢复与现场注意"];
  const fields=[info[k][0]?name:(pack?.noPanel||"原表未列故障文字，按面板编号识别。"),...detail];
  labels.forEach((label,i)=>{
   const dt=document.createElement("dt"),dd=document.createElement("dd");
   dt.textContent=label;dd.textContent=fields[i];dl.append(dt,dd);
  });
  a.append(box);out.append(a);
 }
}
function route(){
 const target=document.getElementById(location.hash.slice(1));
 const current=target?.closest("main > section")||document.getElementById("usage");
 document.querySelectorAll("main > section").forEach(section=>section.hidden=section!==current);
 document.querySelectorAll("main > nav a").forEach(a=>{
  if(a.hash==="#"+current.id)a.setAttribute("aria-current","page");
  else a.removeAttribute("aria-current");
 });
}
document.querySelector("#clear-query").addEventListener("click",()=>{q.value="";search();q.focus()});
q.addEventListener("input",search);window.addEventListener("hashchange",route);search();route();
