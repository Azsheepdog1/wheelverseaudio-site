// SIGNED IN ON EVERY PAGE (the user, 12.08: on the site's other pages "projects disappears and
// where its signed in it looks like its signed out it says 'sign in'"). The web companion at
// /app/ keeps its Supabase session in this origin's localStorage; when one is there, the
// "Sign in" pill becomes Projects (Beta) + Account, the same as /app/'s own menu.
(function () {
  try {
    var raw = localStorage.getItem('sb-fbplxyqfkgdjuhkdfirn-auth-token');
    if (!raw) return;
    var s = JSON.parse(raw);
    if (!s || !s.refresh_token) return;
    var pill = document.querySelector('.nav a.pill[href="/app/"]');
    if (!pill) return;
    var projects = document.createElement('a');
    projects.className = 'link';
    projects.href = '/app/#/app';
    projects.innerHTML = 'Projects <span class="beta">Beta</span>';
    pill.parentNode.insertBefore(projects, pill);
    pill.href = '/app/#/account';
    pill.textContent = 'Account';
  } catch (e) {}
})();
