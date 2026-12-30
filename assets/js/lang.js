    (function () {
      var buttons = document.querySelectorAll('[data-set-lang]');
      function apply(l) {
        document.documentElement.lang = l;
        for (var i = 0; i < buttons.length; i++) {
          buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === l));
        }
      }
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function () {
          var l = this.getAttribute('data-set-lang');
          apply(l);
          try { localStorage.setItem('lang', l); } catch (e) {}
        });
      }
      apply(document.documentElement.lang === 'ja' ? 'ja' : 'en');
    })();
  
