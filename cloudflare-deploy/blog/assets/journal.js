/* ENT Health Journal — shared behaviour for /blog/ pages.
   Each piece below is a no-op if its markup isn't present on the page,
   so this one file is safe to include everywhere (homepage, category,
   author, article). */
(function(){
  "use strict";

  /* ---- reading progress bar ---- */
  var bar = document.querySelector('.j-progress');
  var article = document.querySelector('.j-article-body');
  if (bar && article) {
    var onScroll = function(){
      var rect = article.getBoundingClientRect();
      var total = article.offsetHeight - window.innerHeight;
      var scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- back-to-top button ---- */
  var topBtn = document.querySelector('.j-top-btn');
  if (topBtn) {
    document.addEventListener('scroll', function(){
      topBtn.classList.toggle('show', window.scrollY > 900);
    }, { passive: true });
    topBtn.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- auto-built table of contents from the article's h2s ---- */
  var tocBox = document.querySelector('.j-toc ol');
  if (tocBox && article) {
    var heads = article.querySelectorAll('h2[id]');
    if (heads.length >= 3) {
      heads.forEach(function(h){
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocBox.appendChild(li);
      });
    } else {
      var toc = document.querySelector('.j-toc');
      if (toc) toc.style.display = 'none';
    }
  }

  /* ---- copy-link share buttons ---- */
  document.querySelectorAll('[data-copy-link]').forEach(function(btn){
    var label = btn.querySelector('[data-copy-label]');
    btn.addEventListener('click', function(){
      var url = location.href;
      var original = label ? label.textContent : '';
      function done(ok){
        if (label) label.textContent = ok ? (btn.getAttribute('data-copied-text') || 'Copied!') : 'Copy failed';
        btn.classList.toggle('copied', ok);
        setTimeout(function(){ if (label) label.textContent = original; btn.classList.remove('copied'); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function(){ done(true); }).catch(fallback);
      } else { fallback(); }
      function fallback(){
        try {
          var ta = document.createElement('textarea');
          ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          done(true);
        } catch (err) { done(false); }
      }
    });
  });

  /* ---- client-side search over a small embedded catalog ----
     Each page that wants search includes a <script type="application/json"
     id="j-catalog"> with [{title, summary, url, category, keywords}, ...]
     and a .j-search-box input + .j-search-results container. No backend
     needed for a handful of articles; this scales to maybe a few hundred
     before it would need a real search index. */
  var searchInput = document.querySelector('.j-search-box input');
  var resultsBox = document.querySelector('.j-search-results');
  var catalogEl = document.getElementById('j-catalog');
  if (searchInput && resultsBox && catalogEl) {
    var catalog;
    try { catalog = JSON.parse(catalogEl.textContent); } catch (e) { catalog = []; }

    function score(item, q) {
      var hay = (item.title + ' ' + item.summary + ' ' + item.category + ' ' + (item.keywords || []).join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1 ? (item.title.toLowerCase().indexOf(q) !== -1 ? 2 : 1) : 0;
    }

    function render(q) {
      if (!q) { resultsBox.classList.remove('show'); resultsBox.innerHTML = ''; return; }
      var matches = catalog
        .map(function(item){ return { item: item, s: score(item, q) }; })
        .filter(function(r){ return r.s > 0; })
        .sort(function(a,b){ return b.s - a.s; })
        .map(function(r){ return r.item; });

      resultsBox.innerHTML = '';
      if (!matches.length) {
        resultsBox.innerHTML = '<div class="j-search-empty">No articles found yet for &ldquo;' + q.replace(/</g,'&lt;') + '&rdquo;.</div>';
      } else {
        matches.forEach(function(item){
          var a = document.createElement('a');
          a.href = item.url;
          a.innerHTML = '<span class="j-sr-cat">' + item.category + '</span><br>' + item.title;
          resultsBox.appendChild(a);
        });
      }
      resultsBox.classList.add('show');
    }

    searchInput.addEventListener('input', function(){
      render(searchInput.value.trim().toLowerCase());
    });
    document.addEventListener('click', function(e){
      if (!resultsBox.contains(e.target) && e.target !== searchInput) {
        resultsBox.classList.remove('show');
      }
    });
  }
})();
