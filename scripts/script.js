$(document).ready(function () {
    let menu = $('#menu');

    $('#burger').click(function () {
        menu.addClass('open');
    });

    $('#menu *').click(function () {
        menu.removeClass('open');
    });

    let product = $('#product');
    let username = $('#name');
    let phone = $('#phone');

    let order = $('.order');
    let successDesc = $('.success__desc');
    let orderInput = $('.order__input');

    $('.product__button').click((e) => {
        product.val($(e.target).parents('.product').find('.product__info').text());
        order[0].scrollIntoView({behavior: "smooth"});
    })

    $('#submit').click(function () {
        let loader = $('#loader');

        let hasError = false;

        $('.error').hide();

        product.css('border-color', '#821328');
        username.css('border-color', '#821328');
        phone.css('border-color', '#821328');

        if (!product.val().trim()) {
            product.css('border-color', 'red').next().show();
            hasError = true;
        }
        if (!username.val().trim()) {
            username.css('border-color', 'red').next().show();
            hasError = true;
        }
        if (!phone.val().trim()) {
            phone.css('border-color', 'red').next().show();
            hasError = true;
        }

        if (!hasError) {
            loader.css('display', 'flex');
            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {product: product.val(), name: username.val(), phone: phone.val()},
            })
                .done(function (message) {
                    loader.hide();
                    if (message.success) {
                        order.hide();
                        successDesc.show().css('display', 'flex');
                    } else {
                        alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
                        orderInput.val('');
                    }
                })
                .fail(function (err) {
                    alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
                });
        }
    });

    $('.success__close').click(function () {
        successDesc.hide();
        order.show();
        orderInput.val('');
    });

    $('.products__slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 500,
        infinite: true,

        responsive: [
            {
                breakpoint: 1201,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 675,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });

    new WOW({
        animateClass: 'animate__animated',
    }).init();

    $('.product__image').magnificPopup({
        type: 'image'
    });

    phone.mask("+375 (999) 999-9999");
});

