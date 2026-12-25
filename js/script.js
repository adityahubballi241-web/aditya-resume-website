
$(document).ready(function () {

    $("nav a").each(function () {
        if (this.href === window.location.href) {
            $(this).addClass("active");
        }
    });

    console.log("Welcome to Aditya H's Resume Website!");

    $("a[href^='#']").on("click", function (event) {
        var target = $(this.getAttribute("href"));

        if (target.length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: target.offset().top
            }, 600);
        }
    });

});
