$(document).ready(function () {
    $('.menu-btn').click(function () {
        $('.nav-menu').addClass('active');
    });

    $('.close-btn').click(function () {
        $('.nav-menu').removeClass('active');
    });

    let current = 0;
    let slides = $('.slide');

    function showSlide(index) {
        if (slides.length === 0) return;
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        current = index;

        slides.removeClass('active');
        slides.eq(current).addClass('active');
    }

    $('.slider-arrow.next').click(function () {
        showSlide(current + 1);
    });

    $('.slider-arrow.prev').click(function () {
        showSlide(current - 1);
    });

    if (slides.length > 0) {
        setInterval(function () {
            showSlide(current + 1);
        }, 5000);
    }

    if ($('#faq-accordion').length) {
        $('#faq-accordion').accordion({
            heightStyle: 'content',
            collapsible: true
        });
    }

    $('#searchInput').on('keyup', function () {
        let text = $(this).val().toLowerCase();
        $('#newsList .news-card').each(function () {
            let cardText = $(this).text().toLowerCase();
            $(this).toggle(cardText.indexOf(text) > -1);
        });
    });
});