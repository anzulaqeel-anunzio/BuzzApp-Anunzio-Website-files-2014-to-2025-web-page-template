

/*  Google Font Loader */

   WebFontConfig = {
    google: { families: [ 'Oleo+Script::latin' ] } //place your font name within ['...']
  };
  (function() {
    var wf = document.createElement('script');
    wf.src = ('https:' == document.location.protocol ? 'https' : 'http') +
      '://ajax.googleapis.com/ajax/libs/webfont/1/webfont.js';
    wf.type = 'text/javascript';
    wf.async = 'true';
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(wf, s);
  })();
/* End of Font Loader */
  
jQuery(function($){

        /* Initializing Tweet
        $(".query").tweet({
            username: "evanshajed",
            join_text: "auto",
            avatar_size: 48,
            count: 1,
            loading_text: "loading tweets..."
        }); */

        /* Initializing Carousel Slide */
        $('.carousel').carousel({
           interval: 3000
          });

        /* Positioning browser when collapsible box is triggered */
        $('#demo').on('show', function () {
            window.location.hash = "demo";
          });
    });

/* Move to Top Link Easing Effect */
$(function() {
    $('a#onCollapse,a#onTop').bind('click',function(event){
        var $anchor = $(this);
 
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top
        }, 1000,'easeInOutExpo');
        /*
        if you don't want to use the easing effects:
/* Developed by Anunzio International */
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top
        }, 1000);
        */
        event.preventDefault();
    });
});