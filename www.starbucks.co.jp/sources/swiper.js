var setAnimateCarouselFlg = false;
var animateCarouselMovedFlg = false;
const swipers = {};

function animateCarousel(){
  if (setAnimateCarouselFlg) return;
  let breakpoints = {
    320: {
      slidesPerView : 1.5,
      slidesPerGroup: 1,
    },
    520: {
      slidesPerView : 2.5,
      slidesPerGroup: 2,
    },
    812: {
      slidesPerView : 3.5,
      slidesPerGroup: 3,
    },
    1024: {
      slidesPerView : 4.5,
      slidesPerGroup: 4,
    },
    1282: {
      slidesPerView : 5.5,
      slidesPerGroup: 5,
    },
  };
  $('.swiper-slide.hide').remove()
  set_swiper('swiper-beans', 'small', breakpoints, 45)
  set_swiper('swiper-tumblermug', 'small', breakpoints, 45)
  set_swiper('swiper-gift', 'small', breakpoints, 45)

  /*
    SP時のみカルーセル解除
  */
  let swiperBool = false;
  const toggleSpBreakPoint = 1024;
  console.log('window.innerWidth: '+window.innerWidth)
  if (window.innerWidth >= toggleSpBreakPoint) {
    set_swiper('swiper-seasonalOffering', 'small', breakpoints, 45)
    swiperBool = true;
  }

  window.addEventListener('resize', () => {
      if (window.innerWidth < toggleSpBreakPoint && swiperBool) {
        destroy_swiper('swiper-seasonalOffering');
        swiperBool = false;
      } else if (window.innerWidth >= toggleSpBreakPoint && !swiperBool) {
        set_swiper('swiper-seasonalOffering', 'small', breakpoints, 45)
        swiperBool = true;
      }
    },
    false
  );

  setAnimateCarouselFlg = true;
}

function set_swiper(cls, size=null, breakpoints, buffer){
  const selector = '.' + cls
  const prev_btn_wrap = ' .swiper-prev_btn-wrap'
  const next_btn_wrap = ' .swiper-next_btn-wrap'
  const hidden_cls = 'swiper-hidden'
  // if(size === 'small'){
  //   breakpoints = {
  //     320: {
  //       slidesPerGroup: 1,
  //     },
  //     812: {
  //       slidesPerGroup: 3,
  //     },
  //     1024: {
  //       slidesPerGroup: 4,
  //     },
  //     1282: {
  //       slidesPerGroup: 5,
  //     },
  //   }
  // }
  /*
  let breakpoints = {
    320: {
      slidesPerGroup: 1,
    },
    520: {
      slidesPerGroup: 2,
    },
    812: {
      slidesPerGroup: 3,
    },
    1024: {
      slidesPerGroup: 4,
    },
    1282: {
      slidesPerGroup: 5,
    },
  }
  */

  swipers[cls] = new Swiper(selector, {
    loop: false,
    // Optional parameters
    direction: 'horizontal',
    grabCursor: 'true',
    slidesPerView: 'auto',
    navigation: {
      nextEl: selector + '-button-next',
      prevEl: selector + '-button-prev',
    },
    watchSlidesProgress: true,
    watchOverflow: true,
    on: { // イベントを登録する
      slideChange: (swiper) => {
        var cnt = swiper.slides && swiper.slides.length ? swiper.slides.length : 0
        var actvcnt = swiper.visibleSlidesIndexes[swiper.visibleSlidesIndexes.length - 1]
        console.log(cnt, actvcnt, $(selector).find('.swiper-slide').length)
        if (swiper.activeIndex == 0) {
          $(selector + prev_btn_wrap).addClass(hidden_cls)
        } else {
          $(selector + prev_btn_wrap).removeClass(hidden_cls)
        }

        if ((cnt -1) == actvcnt) {
            if (!animateCarouselMovedFlg) {
				animateCarouselMovedFlg = true;
	        	$(selector + next_btn_wrap).removeClass(hidden_cls)
			} else { 
				setTimeout(function(){
		            var matrix_str = $(selector + ' .swiper-wrapper').css('transform');
		            var matrix_values = matrix_str.replace('matrix', '').replace('(', '').replace(')', '').split(',');
		            var fixed_width = parseInt(matrix_values[4].replace(' ', '')) - buffer;
		            if (fixed_width  > -400) {
						fixed_width = fixed_width + 15;
					} 
		            $(selector + ' .swiper-wrapper').css('transform', 'translate3d(' + fixed_width + 'px, 0px, 0px)');
		            console.log('transform', 'translate3d(' + fixed_width + 'px, 0px, 0px)');
					animateCarouselMovedFlg = false;
				}, 200);
	          $(selector + next_btn_wrap).addClass(hidden_cls)
			}
        } else {
          $(selector + next_btn_wrap).removeClass(hidden_cls)
        }
      },
    },
    // breakpoints: breakpoints,
  });
}

function destroy_swiper(cls){
  swipers[cls].destroy(false, true);
}

$(document).ready(function(){
  let breakpoints = {
    320: {
      slidesPerView : 1.5,
      slidesPerGroup: 1,
    },
    520: {
      slidesPerView : 2.5,
      slidesPerGroup: 2,
    },
    812: {
      slidesPerView : 3.5,
      slidesPerGroup: 3,
    },
    1024: {
      slidesPerView : 4.5,
      slidesPerGroup: 4,
    },
    1282: {
      slidesPerView : 5.5,
      slidesPerGroup: 5,
    },
  };
  set_swiper('swiper', null, breakpoints, 60);
  set_swiper('swiper-stories', null, breakpoints, 60);
})