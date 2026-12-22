import {messages} from './messages.js';

const key = 'portfolio.admin.language';
let language = 'en';
try {
  if (localStorage.getItem(key) === 'vi') language = 'vi';
} catch {}

const roots = '#admin-workspace,#admin-toolbar,#admin-pw-overlay,#admin-edit-overlay,#am-toast-container,#am-confirm-overlay,.am-edit-menu,.am-edit-btn,#am-global-ai-widget';
const excluded = 'script,style,pre,code,[contenteditable],[data-admin-language],[translate=no],.am-chat-text,#am-cv-text-preview,#am-cv-ai-out table td,#import-review-fields input,.profile-preview p span,[data-profile-id] strong,#profiles-detail>h2[data-profile-name]';
const attributes = ['placeholder','aria-label','title','alt'];
const originals = new WeakMap();

export function adminText(text) {
  const id = text.trim();
  const entry = Object.hasOwn(messages,id) && messages[id];
  if (entry) {
    const [en,vi] = typeof entry === 'string' ? [id,entry] : entry;
    return text.replace(id, () => language === 'vi' ? vi : en);
  }
  if (id.endsWith(':') && Object.hasOwn(messages,id.slice(0,-1))) return adminText(id.slice(0,-1))+':';
  if (language === 'en') return text
    .replace(/^Đã ôn (\d+\/\d+) câu · đang hiển thị (\d+)$/, 'Reviewed $1 questions · showing $2')
    .replace(/^(\d+) câu hỏi · /, '$1 questions · ')
    .replace(/^Đã tạo (\d+) câu hỏi\. Lưu nháp để đọc lại\.$/, 'Created $1 questions. Save a draft to revisit them.')
    .replace(/^(\d+) trang · (.+)$/,(_,n,detail)=>n+' pages · '+adminText(detail))
    .replace(/^([\d.]+) \/ 60\.000 ký tự$/,(_,n)=>n.replaceAll('.',',')+' / 60,000 characters')
    .replace(/^(\d+) trường$/, '$1 fields')
    .replace(/^Đã lưu “(.+)”\. Mở thư viện để review và kích hoạt\.$/, 'Saved “$1”. Open the library to review and activate it.')
    .replace(/^Đã kích hoạt “(.+)”\. Dữ liệu trước đó đã nằm trong thư viện\.$/, 'Activated “$1”. The previous data is in your library.')
    .replace(/ · (\d+) công việc · (\d+) dự án/, ' · $1 jobs · $2 projects')
    .replace(/^Chưa có chức danh · /,'No job title · ')
    .replace(/ · Đang dùng(?= · |$)/,' · Active')
    .replace(/ · Bản lưu tự động$/,' · Automatic backup')
    .replace(/ Dữ liệu chưa được thay đổi\. Tải lại profile để review lần nữa\.$/,' No changes were made. Reload the profile and review it again.');

  const translated = id
    .replace(/^✏️ Edit Content: (.+)$/,(_,label)=>'Sửa nội dung: '+adminText(label))
    .replace(/^➕ Add New: (.+)$/,(_,label)=>'Thêm mới: '+adminText(label))
    .replace(/^Edit Layout: (.+)$/,(_,label)=>'Sửa bố cục: '+adminText(label))
    .replace(/^Trình duyệt chưa hỗ trợ fullscreen: /,'Trình duyệt chưa hỗ trợ toàn màn hình: ')
    .replace(/^(\d+) pending change\(s\)\. Review conflicts before retrying sync\.$/,'$1 thay đổi đang chờ. Kiểm tra xung đột trước khi đồng bộ lại.')
    .replace(/ \/ tested$/, ' / đã kiểm tra')
    .replace(/^Đã lưu “(.+)”\. Mở thư viện để review và kích hoạt\.$/, 'Đã lưu “$1”. Mở thư viện để kiểm tra và kích hoạt.')
    .replace(/Tải lại profile để review lần nữa\.$/,'Tải lại hồ sơ để kiểm tra lại.')
    .replace(/^Text ([\d.]+:1) · Button ([\d.]+:1)$/, 'Văn bản $1 · Nút $2')
    .replace(/^(\d+) \/ (\d+) fields · (\d+) included$/, '$1 / $2 trường · đã chọn $3')
    .replace(/^(\d+) fields?$/, '$1 trường')
    .replace(/^PAGE (\d+) \/ (\d+)$/, 'TRANG $1 / $2')
    .replace(/^(.+) · (exclude|shorten)$/, (_,label,action)=>adminText(label)+(action==='exclude'?' · loại bỏ':' · rút gọn'))
    .replace(/^Frees space for higher-priority content\. Source field: /,'Dành chỗ cho nội dung ưu tiên. Trường nguồn: ')
    .replace(/^Uses the shorter source wording\. Source field: /,'Dùng câu ngắn hơn từ nguồn. Trường nguồn: ')
    .replace(/^❌ Sign-in failed: /,'❌ Đăng nhập thất bại: ')
    .replace(/^❌ Could not send reset email: /,'❌ Không gửi được thư đặt lại mật khẩu: ')
    .replace(/^✅ Password reset link sent to (.+)\. Check your inbox \(and spam\)\.$/,'✅ Đã gửi liên kết đặt lại mật khẩu tới $1. Kiểm tra hộp thư và thư rác.')
    .replace(/^(Edit|Add to|Arrange|Configure|Review) (.+)$/, (_,action,label)=>adminText(action)+' '+adminText(label))
    .replace(/^(\d+) \/ (\d+) sections( match your search)?$/,(_,n,total,match)=>n+' / '+total+' mục'+(match?' phù hợp':''))
    .replace(/^(\d+) (items?|profile)$/, '$1 mục')
    .replace(/^Version (\d+) · (\d+) pages?$/, 'Phiên bản $1 · $2 trang')
    .replace(/^(\d+) pages?$/, '$1 trang')
    .replace(/^(\d+) changes$/, '$1 thay đổi')
    .replace(/^(\d+) changes waiting$/, '$1 thay đổi đang chờ')
    .replace(/^(\d+) pending writes$/, '$1 thay đổi đang chờ')
    .replace(/^Target: (\d+) pages?$/, 'Mục tiêu: $1 trang')
    .replace(/^Fitting selected content to at most (\d+) pages…$/, 'Đang điều chỉnh nội dung trong tối đa $1 trang…')
    .replace(/^(\d+) review item\(s\)\.$/, '$1 mục cần kiểm tra.');
  return text.replace(id, () => translated);
}

// Retain the source for each node. A fresh render replaces it, a language change reuses it.
function render(node, attr) {
  const value = attr ? node.getAttribute(attr) : node.data;
  if (!value?.trim()) return;
  const saved = originals.get(node) || {};
  const previous = saved[attr];
  const source = previous?.output === value ? previous.source : value;
  const output = adminText(source);
  if (output === source && !previous) return;
  saved[attr] = {source, output};
  originals.set(node, saved);
  if (output === value) return;
  if (attr) node.setAttribute(attr,output);
  else {
    const parent = node.parentElement;
    // An option without a value otherwise submits its translated label.
    if (parent.matches('option:not([value])')) parent.value = parent.value;
    node.data = output;
  }
}

function translate(node) {
  const el = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
  if (!el?.closest?.(roots) || el.closest(excluded)) return;
  if (node !== el) {
    if (!el.matches('textarea')) render(node, '');
    return;
  }
  for (const attr of attributes) render(el,attr);
  if (el.matches('input,textarea')) return;
  for (const child of node.childNodes) translate(child);
}

function refresh() {
  for (const button of document.querySelectorAll('[data-admin-language]')) {
    button.textContent = language === 'en' ? 'VI' : 'EN';
    button.title = button.ariaLabel = language === 'en' ? 'Switch to Vietnamese' : 'Chuyển sang tiếng Anh';
  }
  for (const root of document.querySelectorAll(roots)) {
    root.lang = language;
    translate(root);
  }
}

export function initAdminLanguage() {
  for (const button of document.querySelectorAll('[data-admin-language]')) {
    button.onclick = () => {
      language = language === 'vi' ? 'en' : 'vi';
      try { localStorage.setItem(key,language); } catch {}
      refresh();
    };
  }
  refresh();
  // Lazy studios, forms and asynchronous status messages render independently.
  new MutationObserver(records => {
    for (const change of records) {
      if (change.type === 'childList') {
        for (const child of change.addedNodes) translate(child);
      } else if (change.type === 'characterData') translate(change.target);
      else if (change.target.closest(roots) && !change.target.closest(excluded)) render(change.target,change.attributeName);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:attributes});
}
