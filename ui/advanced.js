
// ui/advanced.js — non-invasive UI enhancer
(function(){
  function $(s, r=document){ return r.querySelector(s); }
  function $all(s, r=document){ return Array.from(r.querySelectorAll(s)); }

  function injectBg(){
    if ($('.kp-bg')) return;
    const bg = document.createElement('div');
    bg.className = 'kp-bg';
    bg.innerHTML = '<div class="shape s1"></div><div class="shape s2"></div><div class="shape s3"></div><div class="shape s4"></div>';
    document.body.appendChild(bg);
  }

  function placeMascot(){
    if ($('.kp-mascot')) return;
    const img = document.createElement('img');
    img.src = 'assets/icons/mascot.svg';
    img.className = 'kp-mascot';
    img.alt = 'Kids Mascot';
    document.body.appendChild(img);
  }

  function glowify(){
    // Try common start/settings/store/menu buttons without changing original classes
    const selectors = ['button', '.btn', '.button', '#startBtn', '.start', '.play', '.menu button'];
    $all(selectors.join(','))
      .filter(el => !el.closest('.kp-modal'))
      .forEach(el => el.classList.add('kp-glow-btn'));
  }

  function setupTransitions(){
    // try to find menu & game containers
    const menu = $('#mainMenu') || $('#menu') || $('.menu');
    const game = $('#game') || $('#gameArea') || $('#playground') || $('.game');
    if (menu) menu.classList.add('kp-screen');
    if (game) game.classList.add('kp-screen','kp-out');

    // Hook start buttons to transition
    $all('#startBtn, .start, .play, button[data-action="start"]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        if (menu) menu.classList.add('kp-out');
        if (game) {
          game.classList.remove('kp-out');
          game.classList.add('kp-in');
        }
      });
    });
  }

  function prettySettings(){
    // If a settings area exists, we wrap it in a modal card; else ignore
    const settings = $('#settingsPanel') || $('#settings') || $('[data-panel="settings"]');
    if (!settings) return;
    if (settings.closest('.kp-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'kp-modal open';
    const card = document.createElement('div');
    card.className = 'kp-card';
    settings.parentNode.insertBefore(modal, settings);
    modal.appendChild(card);
    card.appendChild(settings);
    // Close on backdrop click
    modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.classList.remove('open'); });
    // If there is a settings button, open/close
    $all('#settingsBtn, .settings, [data-action="settings"]').forEach(b=>{
      b.addEventListener('click', (e)=>{
        e.preventDefault();
        modal.classList.toggle('open');
      });
    });
  }

  function init(){
    injectBg();
    placeMascot();
    glowify();
    setupTransitions();
    prettySettings();
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
