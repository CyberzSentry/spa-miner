$(function() {
    function checkMediaQuery() {
        if (window.matchMedia('(max-width: 1023px)').matches) {
            $(window).on("scroll.qrButton", function() {
                const scrollTop = $(this).scrollTop();
                const scrollHeight = $(document).height();
                const scrollPosition = $(window).height() + scrollTop;
                const footHeight = $("footer").height();

                if (scrollTop > 100) {
                    if (scrollHeight - scrollPosition <= footHeight) {
                        $(".qr_float_btn__wrap").fadeOut(300);
                    } else {
                        $(".qr_float_btn__wrap").fadeIn(300).css({
                            "position": "fixed",
                            "bottom": "10px"
                        });
                    }
                } else {
                    $(".qr_float_btn__wrap").fadeOut(300);
                }
            });
        } else {
            $(window).off("scroll.qrButton");
            $(".qr_float_btn__wrap").removeAttr("style"); // スタイルをリセット
        }
    }

    // 初回チェック
    checkMediaQuery();

    // ウィンドウリサイズイベントで再チェック
    $(window).on('resize', function() {
        checkMediaQuery();
    });
});
