$(document).ready(function(){


    $('.menu-btn').click(function(){
        $('.m-nav').toggleClass('show');
        $('.hidesidebar').toggleClass('show');
    });
    
    $('.close-btn, .hidesidebar').click(function(){
        $('.m-nav').removeClass('show');
        $('.hidesidebar').removeClass('show');
    });

     $('.hidesidebar').on('click', function(){
        $('.m-nav').removeClass('show');
        $('.hidesidebar').removeClass('show');
     });

    //  $('.m_nav > ul > li').click(function(){
    //     $(this).toggleClass('show');
    //  })

     $('.m-subnav').click(function(){
        $(this).find(".m-list").slideToggle()
        $('.m-subnav').not(this).find(".m-list").slideUp();
    })
});