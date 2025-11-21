let ytPlayer;

console.log('[index.js] carregado');

window.onYouTubeIframeAPIReady = function() {
    console.log('[index.js] onYouTubeIframeAPIReady chamado');
    ytPlayer = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: 'qb1wRdafWcc',
        playerVars: {
            autoplay: 1,
            controls: 0,
            mute: 1,
            loop: 1,
            playlist: 'qb1wRdafWcc',
            rel: 0,
            modestbranding: 1
        },
        events: {
            onReady: function() {
                console.log('[index.js] player pronto, tentando play');
                try { ytPlayer.playVideo(); } catch(e){ console.warn(e); }
                const ov = document.getElementById('audio-overlay');
                if (ov) ov.style.display = 'none';
            },
            onStateChange: function(e) {
                if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) {
                    const ov = document.getElementById('audio-overlay');
                    if (ov) ov.style.display = 'flex';
                }
            }
        }
    });
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('[index.js] DOMContentLoaded');

    // carregar API do YouTube dinamicamente
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onload = () => console.log('[index.js] youtube iframe api carregada');
    tag.onerror = () => console.error('[index.js] erro ao carregar youtube iframe api');
    document.head.appendChild(tag);

    // overlay e botão de áudio
    const btn = document.getElementById('audio-play-btn');
    const ov = document.getElementById('audio-overlay');
    if (btn && ov) {
        btn.addEventListener('click', function handler(e) {
            e.stopPropagation();
            if (ytPlayer && typeof ytPlayer.unMute === 'function') {
                try {
                    ytPlayer.unMute();
                    ytPlayer.setVolume(60);
                    ytPlayer.playVideo();
                } catch (err) {
                    window.open('https://www.youtube.com/watch?v=qb1wRdafWcc', '_blank');
                }
            } else {
                window.open('https://www.youtube.com/watch?v=qb1wRdafWcc', '_blank');
            }
            ov.style.display = 'none';
            btn.removeEventListener('click', handler);
        });

        // clicar fora do botão fecha overlay (seguir sem áudio)
        const overlayClickHandler = function(e){
            if (e.target === ov) {
                ov.style.display = 'none';
                ov.removeEventListener('click', overlayClickHandler);
            }
        };
        ov.addEventListener('click', overlayClickHandler);

        // fechar overlay com Esc
        const escHandler = function(e){
            if (e.key === 'Escape') {
                ov.style.display = 'none';
                document.removeEventListener('keydown', escHandler);
                ov.removeEventListener('click', overlayClickHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    } else {
        console.log('[index.js] botão/overlay de áudio não encontrado');
    }

    // NAV: hamburguer toggle (mobile)
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function(){
            const opened = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', String(!opened));
            mainNav.style.display = opened ? 'none' : 'block';
        });

        // fechar nav ao redimensionar para desktop
        window.addEventListener('resize', function(){
            if (window.innerWidth >= 800) {
                mainNav.style.display = 'block';
                navToggle.setAttribute('aria-expanded','false');
            } else {
                mainNav.style.display = 'none';
            }
        });

        // definir estado inicial conforme largura
        if (window.innerWidth >= 800) mainNav.style.display = 'block';
        else mainNav.style.display = 'none';
    }

    // submenu toggle por toque/teclado
    document.querySelectorAll('.has-submenu').forEach(item => {
        const btn = item.querySelector('.submenu-toggle');
        const submenu = item.querySelector('.submenu');
        if (!btn || !submenu) return;

        btn.addEventListener('click', function(e){
            const opened = item.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(opened));
        });

        // permitir abrir com Enter/Space
        btn.addEventListener('keydown', function(e){
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const opened = item.classList.toggle('open');
                btn.setAttribute('aria-expanded', String(opened));
            }
        });
    });

    // fechar submenus ao clicar fora
    document.addEventListener('click', function(e){
        if (!e.target.closest('.has-submenu')) {
            document.querySelectorAll('.has-submenu.open').forEach(el=>{
                el.classList.remove('open');
                const t = el.querySelector('.submenu-toggle');
                if (t) t.setAttribute('aria-expanded','false');
            });
        }
    });

    // fechar com Esc
    document.addEventListener('keydown', function(e){
        if (e.key === 'Escape') {
            document.querySelectorAll('.has-submenu.open').forEach(el=>{
                el.classList.remove('open');
                const t = el.querySelector('.submenu-toggle');
                if (t) t.setAttribute('aria-expanded','false');
            });
        }
    });
});