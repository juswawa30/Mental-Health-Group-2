export function initNavbar(){
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) location.href='login.html';
}

window.toggleProfile = () => {
  const m = document.getElementById('profileMenu');
  m.style.display = m.style.display === 'block' ? 'none' : 'block';
};

window.go = (page) => location.href = page;

window.logout = () => {
  localStorage.clear();
  location.href = 'index.html';
};


const user = JSON.parse(localStorage.getItem('user'));
if(user){
  document.getElementById('profileIcon').textContent =
    user.name.charAt(0).toUpperCase();
}