function initPublicationPreview() {
    const preview = document.getElementById('publication-preview');
    if (!preview || !preview.showModal) return;

    const image = preview.querySelector('img');
    const zoom = preview.querySelector('.preview-zoom');

    function setZoom(enlarged) {
        preview.classList.toggle('zoomed', enlarged);
        zoom.textContent = enlarged ? '−' : '+';
        zoom.setAttribute('aria-label', enlarged ? 'Zoom out' : 'Zoom in');
        if (enlarged) {
            preview.scrollLeft = (preview.scrollWidth - preview.clientWidth) / 2;
            preview.scrollTop = (preview.scrollHeight - preview.clientHeight) / 2;
        }
    }

    document.querySelectorAll('.publication-cover').forEach(cover => {
        cover.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            image.src = cover.href;
            image.alt = cover.querySelector('img').alt;
            setZoom(false);
            preview.showModal();
        });
    });

    image.addEventListener('load', () => {
        zoom.hidden = image.naturalWidth <= image.clientWidth;
    });
    zoom.addEventListener('click', () => setZoom(!preview.classList.contains('zoomed')));
    preview.querySelector('.preview-close').addEventListener('click', () => preview.close());
    preview.addEventListener('click', event => {
        if (event.target === preview) preview.close();
    });
}
initPublicationPreview();

// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
            } else if (element.is('div')) {
                // set the style to background-size: cover; 
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid').masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });
})
