(function(){
  function ensureContainer(){
    let c = document.getElementById('toast-container');
    if(!c){
      c = document.createElement('div');
      c.id = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }

  window.showToast = function(message, type='info', duration=3000){
    const container = ensureContainer();
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'info');
    t.textContent = message;
    container.appendChild(t);
    requestAnimationFrame(()=>t.classList.add('show'));
    setTimeout(()=>{
      t.classList.remove('show');
      setTimeout(()=>t.remove(),250);
    }, duration);
    return t;
  }

  // Substitui alert() por showToast()
  window.overrideAlertWithToast = function(){
    window.alert = function(msg){ showToast(String(msg)); }
  }
})();
