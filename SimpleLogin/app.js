const form = document.getElementById('loginForm');
const msg = document.getElementById('msg');
const togglePw = document.getElementById('togglePw');
const pwInput = document.getElementById('password');
const emailInput = document.getElementById('email');
const rememberCb = document.getElementById('remember');

const DEMO = { email: 'user@example.com', password: 'DemoPass1!' };
const wait = ms => new Promise(r => setTimeout(r, ms));

// Toggle hiện/ẩn mật khẩu
togglePw.addEventListener('click', () => {
  const show = pwInput.type === 'password';
  pwInput.type = show ? 'text' : 'password';
  togglePw.classList.toggle('active', show);
});

// Xử lý đăng nhập
form.addEventListener('submit', async e => {
  e.preventDefault();
  msg.textContent = 'Đang xác thực...';
  msg.className = '';

  await wait(500);
  const email = emailInput.value.trim();
  const password = pwInput.value;

  if (email === DEMO.email && password === DEMO.password) {
    msg.textContent = 'Đăng nhập thành công!';
    msg.className = 'success';
    if (rememberCb.checked) localStorage.setItem('savedEmail', email);
    else localStorage.removeItem('savedEmail');
    await wait(800);
    location.href = 'https://example.com/dashboard';
  } else {
    msg.textContent = 'Email hoặc mật khẩu không đúng.';
    msg.className = 'error';
  }
});

// Nhớ email
window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('savedEmail');
  if (saved) { emailInput.value = saved; rememberCb.checked = true; }
});

// Placeholder actions
document.getElementById('forgotLink').onclick = e => { e.preventDefault(); alert('Chuyển đến Quên mật khẩu'); };
document.getElementById('registerLink').onclick = e => { e.preventDefault(); alert('Chuyển đến Đăng ký'); };
