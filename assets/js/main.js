// Simple nav toggle (adds/removes "open" class on nav)
function setupToggle(toggleId, navId){
  var btn = document.getElementById(toggleId);
  var nav = document.getElementById(navId);
  if(!btn || !nav) return;
  btn.addEventListener('click', function(){
    if(nav.style.display === 'block'){
      nav.style.display = '';
    } else {
      nav.style.display = 'block';
    }
  });
}

setupToggle('navToggle','siteNav');
setupToggle('navToggleAbout','siteNavAbout');
setupToggle('navToggleContact','siteNavContact');
