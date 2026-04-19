window.addEventListener('load',function () {
    const super_notice = document.querySelector('.super-notice') ? {
        items: document.querySelectorAll('.super-notice-item'),
        current: 0,
        total: document.querySelectorAll('.super-notice-item').length
    } : null;
    let timeoutId;

    if(super_notice === null || 0 >= super_notice.total) return 
    
    // setTimeout(function () {
    setSuperNotice()
    // }, 5000);
    if(2 <= super_notice.total) {
    // スワイプ・自動切り替えはお知らせの件数が２件以上の場合にのみ発火
        
        timeoutId = setTimeout(changeNextNoticeItem, 5000)
        setSuperNoticeSwipe()

        $('.super-notice-paging-prev').on('click', function () {
            changePrevNoticeItem()
        })

        $('.super-notice-paging-next').on('click', function () {
            changeNextNoticeItem()
        })
        
        if ($(window).width() < 1040) {
            $('.super-notice-paging').on('touchend', function () {
                changeNextNoticeItem()
            })
        }
    }

    $('.hamburger').on('click', function () {
        if ($(this).hasClass('active')) {
            $('.super-notice').css('display', 'none')
        }
        else {
            $('.super-notice').css('display', 'flex')
        }
    })
    
    
    function setSuperNotice() {
        $notice_item = $('.super-notice-item')
        $dummy = $notice_item.first().clone()
        $notice_item.last().after($dummy)
    }
    
    function changeNextNoticeItem() {
        clearTimeout(timeoutId)
        setButtonPointerEvents(false)
    
        const contentWrapper = document.getElementsByClassName('super-notice-content');
        let listData = document.getElementsByClassName('super-notice-item');
        const total = super_notice.total
        const current = super_notice.current
        super_notice.current = (current + total + 1) % total
        if (contentWrapper) {
            listData[current + 1].classList.add('active')
            contentWrapper[0].style.transform = `translate3d(0px, -${(current + 1) * 40}px, 0px)`;
        }
    
        // move dummy item to first item
        if(current === listData.length - 2){
            $('.super-notice-item').first().addClass('active')
            
            setTimeout(function(){
                contentWrapper[0].style.transition = `transform 0s`;
                contentWrapper[0].style.transform = `translate3d(0px, 0px, 0px)`;
                setButtonPointerEvents(true)
    
                setTimeout(function(){            
                    contentWrapper[0].style.transition = `transform 0.5s`;
                }, 200)
            }, 500)
        }
        else{
            setButtonPointerEvents(true)
        }
    
        $('.super-notice-paging-number-current').text(super_notice.current + 1)
        timeoutId = setTimeout(changeNextNoticeItem, 5000)
    }
    
    function changePrevNoticeItem() {
        clearTimeout(timeoutId)
        setButtonPointerEvents(false)
        const contentWrapper = document.getElementsByClassName('super-notice-content');
        const total = super_notice.total
        const current = super_notice.current
        super_notice.current = (current + total - 1) % total
    
        // move to last dummy item if first item
        if(current === 0){
            contentWrapper[0].style.transition = `transform 0s`;
            contentWrapper[0].style.transform = `translate3d(0px, -${total * 40}px, 0px)`;
        }
    
        if (contentWrapper) {
            setTimeout(function(){     
                contentWrapper[0].style.transition = `transform 0.5s`;       
                contentWrapper[0].style.transform = `translate3d(0px, -${(current + 1) * 40}px, 0px)`;
            }, 10)
        }
    
        setTimeout(function(){            
            setButtonPointerEvents(true)
        }, 500)
    
        $('.super-notice-paging-number-current').text(super_notice.current + 1)
        timeoutId = setTimeout(changeNextNoticeItem, 5000)
    }
    
    // function changeCurrentNum(num) {
    //     const total = window.super_notice.total
    //     window.super_notice.current = (window.super_notice.current + total + num) % total
    //     setSuperNotice()
    // }
    
    function setSuperNoticeSwipe() {
        
        let t = document.querySelector('.super-notice');
        let startX;        // タッチ開始 x座標
        let startY;        // タッチ開始 y座標
        let moveX;    // スワイプ中の x座標
        let moveY;    // スワイプ中の y座標
        let dist = 30;    // スワイプを感知する最低距離（ピクセル単位）
        
        // タッチ開始時： xy座標を取得
        t.addEventListener("touchstart", function (e) {
            e.preventDefault();
            startX = e.touches[0].pageX;
            startY = e.touches[0].pageY;
        });
        
        // スワイプ中： xy座標を取得
        t.addEventListener("touchmove", function (e) {
            e.preventDefault();
            moveX = e.changedTouches[0].pageX;
            moveY = e.changedTouches[0].pageY;
        });
        
        // タッチ終了時： スワイプした距離から左右どちらにスワイプしたかを判定する/距離が短い場合何もしない
        t.addEventListener("touchend", function (e) {
            if (startY > moveY && startY > moveY + dist) {        // 右から左にスワイプ
                // 右から左にスワイプした時の処理
                changeNextNoticeItem()
            }
            else if (typeof moveY === "undefined" && $(e.target).attr('href')) {
                location.href = e.target.href;
            }
            else if (startY < moveY && startY + dist < moveY) {    // 左から右にスワイプ
                // 左から右にスワイプした時の処理
                changePrevNoticeItem()
            }
        });
    }
    
    function setButtonPointerEvents(on_off){
        if(on_off === true){
            $('.super-notice-paging').css('pointer-events', 'auto')
            $('.super-notice-paging-prev').css('pointer-events', 'auto')
            $('.super-notice-paging-next').css('pointer-events', 'auto')
        }
        else{
            $('.super-notice-paging').css('pointer-events', 'none')
            $('.super-notice-paging-prev').css('pointer-events', 'none')
            $('.super-notice-paging-next').css('pointer-events', 'none')
        }
    }
})