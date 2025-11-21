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
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onload = () => console.log('[index.js] youtube iframe api carregada');
    tag.onerror = () => console.error('[index.js] erro ao carregar youtube iframe api');
    document.head.appendChild(tag);

    const btn = document.getElementById('audio-play-btn');
    const ov = document.getElementById('audio-overlay');
    if (btn && ov) {
        btn.addEventListener('click', function handler() {
            if (ytPlayer && typeof ytPlayer.unMute === 'function') {
                try {
                    ytPlayer.unMute();
                    ytPlayer.setVolume(60);
                    ytPlayer.playVideo();
                } catch (e) {
                    window.open('https://www.youtube.com/watch?v=qb1wRdafWcc', '_blank');
                }
            } else {
                window.open('https://www.youtube.com/watch?v=qb1wRdafWcc', '_blank');
            }
            ov.style.display = 'none';
            btn.removeEventListener('click', handler);
        });
    } else {
        console.log('[index.js] botão/overlay de áudio não encontrado');
    }
});