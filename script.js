
$(document).ready(function () {

    // Welcome message
    console.log("Welcome to my personal portfolio!");

    // Smooth scrolling
    $('a[href^="#"]').on('click', function (e) {
        let target = $(this).attr('href');

        if (target.length > 1 && $(target).length) {
            e.preventDefault();

            $('html, body').animate({
                scrollTop: $(target).offset().top
            }, 700);
        }
    });

    // Animate cards when the page loads
    $('.card, .resume-box, .biodata-card').hide().fadeIn(900);

    // Button click effect
    $('.btn, .text-link').on('click', function () {
        console.log("You selected a portfolio link.");
    });

});
