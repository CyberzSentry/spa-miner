$j1111 = $.noConflict(true);
var supportTouch = 'ontouchend' in document;
var EVENT_CLICK = supportTouch ? 'click' : 'click';
var EVENT_TOUCHSTART = supportTouch ? 'touchstart' : 'mousedown';
var EVENT_TOUCHMOVE = supportTouch ? 'touchmove' : 'mousemove';
var EVENT_TOUCHEND = supportTouch ? 'touchend' : 'mouseup';
var isIe8 = (checkBrowser() == 'ie8')? true: false;
(function($){
function uuid(len, radix){
var chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split(''), uuid = [], i;
radix = radix || chars.length;
if(len){
for(i = 0; i < len; i++){
uuid[i] = chars[0 | Math.random()*radix]
};
}else{
var r;
uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
uuid[14] = '4';
for(i = 0; i < 36; i++){
if(!uuid[i]){
r = 0 | Math.random()*16;
uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8 : r];
};
};
};
return uuid.join('');
}
$(function(){
$('a.js-preventDoubleClick').click(function(){
if(!$(this).hasClass('is-secondClick')){
$(this).addClass('is-secondClick');
location.href = $(this).attr('href');
}
return false;
});
});
$(function(){
$(".popWin").on('click',function(){
window.open(this.href, "","width=610,height=650,resizable=yes,scrollbars=yes");
return false;
});
});
$(function(){
var domain = location.hostname;
var path = location.pathname;
if(domain == 'cart2.starbucks.co.jp'||domain == 'cart.starbucks.co.jp'){
var character = 'sjis';
}else{
var character = 'utf8';
}

// cookieでログイン・ログアウト判定追加
function getCookie(c_name){
    var st="";
    var ed="";
    if(document.cookie.length>0){
        // クッキーの値を取り出す
        st=document.cookie.indexOf(c_name + "=");
        if(st!=-1){
            st=st+c_name.length+1;
            ed=document.cookie.indexOf(";",st);
            if(ed==-1) ed=document.cookie.length;
            // 値をデコードして返す
            return unescape(document.cookie.substring(st,ed));
        }
    }
    return "";
}

$(function checkCookie(){
    var cookieflag = getCookie('5e81a41e977d37ba4a7770fc0a16ca1a')
    if (cookieflag == ''){
        $('.js-login').removeClass('hide');
    } else {
        $('.js-megaNav .serviceAndLogin').addClass('login');
        var login = $('.js-login');
        login.find('.topics').addClass('name').addClass('js-name');
        login.find('.topics .question,.topics a').remove();
        login.find('.login').remove();
        login.find('.logout').removeClass('hide');
        login.find('.signUp').remove();
    }
})

/*　getNickNameにてログイン判定
$.ajax({
url: '/api/getNickName.php',
timeout: 30000,
dataType: 'json',
success: $.proxy(function(res){
if(res.loginStatus == 1){
var userNameRes = res.userName.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

if($('.megaNav.min').size() == 0){
$('.js-megaNav .serviceAndLogin').addClass('login');
var userName = 'Hello, '+userNameRes+'<span>さん</span>';
var login = $('.js-login');
login.find('.topics').addClass('name').addClass('js-name');
login.find('.topics .question,.topics a').remove();
login.find('.js-name').html(userName);
login.find('.login').remove();
login.find('.logout').removeClass('hide');
login.find('.signUp').remove();
}else{
$('.js-login').removeClass('hide');
var userName = userNameRes+'さん';
$('.megaNav .js-name').html(userName);
}
}
}, this),
error: $.proxy(function(XMLHttpRequest, textStatus, errorThrown) {
console.log("error");
console.log(XMLHttpRequest.status);
console.log(textStatus);
console.log(errorThrown.message);
}, this)
});*/
});

$(function() {
    $('body').on(EVENT_CLICK, function($ev) {
        $('.js-open').parent('li').each(function() {
            if ($.contains(this, $ev.target) || $.contains(this, $ev.target.firstElementChild)) {
                var isActive = $(this).hasClass('active');
                $('.overlay').css('display', 'none');
                $('.js-open').parent('li').removeClass('active');
                $('.refine').removeClass('is-opened');
                if (!isActive) {
                    var overlayClass = $(this).attr('data-obj');
                    $(this).addClass('active');
                    var ov = $('header.global .overlay.' + overlayClass);
                    ov.css('display', 'block');
                    if (overlayClass != 'serviceAndLogin') setMegaNavSlide(ov);
                }
                return false;
            }
        });
    });
    $('body').on(EVENT_CLICK, '.js-close', function() {
        $('.overlay').css('display', 'none');
        $('.js-megaNav li').removeClass('active');
        return false;
    });
    var timer = false;
    var isDefaultDevice = checkDevice();
    $(window).resize(function() {
        if (timer !== false) {
            clearTimeout(timer);
        }
        timer = setTimeout(function() {
            var isNowDevice = checkDevice();
            if (isDefaultDevice != isNowDevice || isNowDevice != 'pc') {
                isDefaultDevice = isNowDevice;
                $('header.global .overlay:visible').each(function() {
                    if (!isIe8) setMegaNavSlide($(this));
                });
            }
        }, 200);
    });
    var flipsnap = new Array();
    var defaultPoint = new Array();
    var defaultCol = new Array();
    var newPoint = new Array();
    var newCol = new Array();
    var changeCol = new Array();
    if (!isIe8) {
        $('header.global .overlay').not('.serviceAndLogin').each(function() {
            var ovClass = $(this).attr('data-obj');
            var newsContainer = $(this);
            flipsnap[ovClass] = Flipsnap('.' + ovClass + ' .newsSnap');
            flipsnap[ovClass].element.addEventListener('fstouchend', function(ev) {
                newPoint[ovClass] = ev.newPoint;
                if (defaultPoint[ovClass] != newPoint[ovClass]) {
                    defaultPoint[ovClass] = newPoint[ovClass];
                }
            }, false);
            var $pointer = newsContainer.find('.indicator li');
            flipsnap[ovClass].element.addEventListener('fspointmove', function() {
                $pointer.filter('.active').removeClass('active');
                $pointer.eq(flipsnap[ovClass].currentPoint).addClass('active');
            }, false);
            var $next = newsContainer.find('.next').on('click', function() {
                flipsnap[ovClass].toNext();
            });
            var $prev = newsContainer.find('.prev').on('click', function() {
                flipsnap[ovClass].toPrev();
            });
            flipsnap[ovClass].element.addEventListener('fspointmove', function() {
                if (!flipsnap[ovClass].hasNext()) {
                    $next.addClass('disable');
                } else {
                    $next.removeClass('disable');
                }
                if (!flipsnap[ovClass].hasPrev()) {
                    $prev.addClass('disable');
                } else {
                    $prev.removeClass('disable');
                }
            }, false);
        });
    }

    function setMegaNavSlide(obj) {
        var colWidth = 300;
        var padding = 20;
        var ovClass = obj.attr('data-obj');
        var newsContainer = obj;
        var newsContainerItemWidth = newsContainer.find('.news').innerWidth();
        var newsItem = newsContainer.find('.newsSnap li');
        var newsItemNum = newsItem.size();
        var newsContainerWidth = newsContainerItemWidth * newsItemNum;
        var distance = newsContainerItemWidth;
        defaultCol[ovClass] = (newsContainer.innerWidth() / colWidth > 2 && checkDevice() != "sp") ? 2 : 1;
        if (newCol[ovClass] == undefined) newCol[ovClass] = 0;
        if (defaultCol[ovClass] != newCol[ovClass]) {
            changeCol[ovClass] = defaultCol[ovClass] - newCol[ovClass];
            newCol[ovClass] = defaultCol[ovClass];
        } else {
            changeCol[ovClass] = 0;
        }
        if (defaultCol[ovClass] == 2) {
            var maxPoint = Math.ceil((newsItemNum - 2) / 2);
            var maxPoint2 = Math.ceil((newsItemNum) / 2) + 1;
            newsContainerItemWidth = newsContainerItemWidth / 2;
        } else {
            var maxPoint = (newsItemNum - 1);
            var maxPoint2 = (newsItemNum + 1);
        }
        newsContainer.find('.newsView').width(newsContainerWidth);
        newsItem.width(newsContainerItemWidth - padding);
        flipsnap[ovClass] = Flipsnap('.' + ovClass + ' .newsSnap', {
            distance: distance,
            maxPoint: maxPoint
        });
        if (defaultPoint[ovClass] != undefined) {
            if (changeCol[ovClass] == -1) {
                defaultPoint[ovClass] = (defaultPoint[ovClass] * 2);
            } else if (changeCol[ovClass] == 1) {
                defaultPoint[ovClass] = Math.floor((defaultPoint[ovClass] / 2));
            }
            flipsnap[ovClass].moveToPoint(defaultPoint[ovClass]);
        }
        newsContainer.find('.indicator li').css('display', '')
        newsContainer.find('.indicator li:nth-child(n+' + maxPoint2 + ')').css('display', 'none')
        if (defaultPoint[ovClass] == 0) {
            newsContainer.find('.indicator li').removeClass()
            newsContainer.find('.indicator li:first-child').addClass('active')
            newsContainer.find('.controls li.prev').addClass('disable')
        }
    }
});

$(function(){
setUtilityNavPosition();
setUtilityNavWithFooter();
});
var timer = false;
$(window).resize(function(){
if (timer !== false) {
clearTimeout(timer);
}
timer = setTimeout(function() {
setUtilityNavPosition();
setUtilityNavWithFooter();
}, 200);
});
$(function (){
$('.js-shareFb,.js-shareTw,.js-shareLn').on('click',function(){
var sys = $(this).attr('class');
var url = $(this).attr('data-url');
var ttl = $("title").text().replace(" | ", "｜");
var via = ' @Starbucks_Jさんから';

if ((navigator.userAgent.indexOf('iPhone') > 0 && navigator.userAgent.indexOf('iPad') == -1) || navigator.userAgent.indexOf('iPod') > 0 || navigator.userAgent.indexOf('Android') > 0) {
if(sys == 'js-shareFb'){
window.open('https://www.facebook.com/sharer.php?u='+url);
}else if(sys == 'js-shareTw'){
var enc_text = encodeURI(ttl).replace('#', '%23').replace('&', '%26');
window.open('https://twitter.com/intent/tweet?url='+url+'&text='+enc_text+encodeURI(via));
}else if(sys == 'js-shareLn'){
window.location.href='https://line.naver.jp/R/msg/text/?'+ttl+'%0D%0A'+url;
}
}else{
if(sys == 'js-shareFb'){
window.open('https://www.facebook.com/sharer.php?u='+url,'share','width=632,height=456,location=yes,resizable=yes,toolbar=no,menubar=no,scrollbars=no,status=no');
}else if(sys == 'js-shareTw'){
var enc_text = encodeURI(ttl).replace('#', '%23').replace('&', '%26');
window.open('https://twitter.com/intent/tweet?url='+url+'&text='+enc_text+encodeURI(via),'share','width=632,height=456,location=yes,resizable=yes,toolbar=no,menubar=no,scrollbars=no,status=no');
}
}
return false;
});
$('.js-pulldown').on('click',function(){
var obj = $(this).next();
if(obj.is(':visible')){
obj.removeClass('is-opened')
}else{
$('.global .overlay').css('display','none');
$('.megaNav li').removeClass('active');
$('.refine').removeClass('is-opened');
obj.addClass('is-opened')
}
return false;
});
$('.js-toggleButton').on('click',function(){
$('.js-pulldown').next().removeClass('is-opened');
});
$('.sns .js-closeButton').on('click',function(){
$(this).parent('.pulldown').removeClass('is-opened');
});
});
$(function(){
$(document).on('click touchend',function(e){
if($(e.target).parents('header.global').length < 1 && $('.global .overlay').is(':visible')) {
if(checkDevice() == 'pc'){
$('.global .overlay').css('display','none');
$('.megaNav li').removeClass('active');
}
}else{
if($('.refine').size() > 0){
	var eventClass = e.target.className;
	var eventSrc = e.target.src;
	if(typeof eventSrc != 'undefined'){
		eventSrc = eventSrc.split('/');
		eventSrc = eventSrc[eventSrc.length -1];
		eventSrc = eventSrc.indexOf('img-icon-question-store.png');
	}else{
		eventSrc = -1;
	}
	if(typeof eventClass === 'string'){
		if(eventClass.indexOf('refine') < 0 && eventClass.indexOf('js-toggleButton') < 0 && eventSrc < 0){
			for(var i = 0; i < $('.refine').size(); i++){
				if(!$.contains($('.refine')[i], e.target)){
					$('.refine').eq(i).removeClass('is-opened');
				}
			}
		}
	}
}
}
});
});



$(function Meganavi() {
  // cookieでログイン・ログアウト判定追加
  function getCookie(c_name){
      var st="";
      var ed="";
      if(document.cookie.length>0){
          // クッキーの値を取り出す
          st=document.cookie.indexOf(c_name + "=");
          if(st!=-1){
              st=st+c_name.length+1;
              ed=document.cookie.indexOf(";",st);
              if(ed==-1) ed=document.cookie.length;
              // 値をデコードして返す
              return unescape(document.cookie.substring(st,ed));
          }
      }
      return "";
  }

  function enter() {
    var $e = $(this);
    var $caret = $e.find('> .nav-item-content > .caret');
    var $subnav = $e.find('.subnav');

    if (window.innerWidth <= 599) {
      $subnav.slideDown();
    } else {
      var poff = $e.offset();
      var off = $caret.position();

      $subnav.css({
        left: off.left,
        top: off.top
      }).show();
    }

    $e.addClass('expanded');
  }

  function exit() {
    var $e = $(this);
    var $subnav = $e.find('.subnav');

    if (window.innerWidth <= 599) {
      $subnav.slideUp();
    } else {
      $subnav.hide();
    }

    $e.removeClass('expanded');
  }

  if (window.innerWidth <= 599) {
    $('.nav-item.has-sub')
      .on('click', '> .nav-item-content', function($ev) {
        console.log($ev);
        var $e = $($ev.delegateTarget);
        if ($e.hasClass('expanded')) {
          exit.apply($ev.delegateTarget);
        }
        else {
          enter.apply($ev.delegateTarget);
        }
      });
      $('#meganav2018 .parent .nav-item').eq(1).addClass('expanded');
      $('#meganav2018 .parent .nav-item:eq(1) .subnav').show();
  } else {
    $('.nav-item.has-sub')
      .on('mouseenter', '> .nav-item-content, > .subnav', function($ev) {
        enter.apply($ev.delegateTarget)
      })
      .on('mouseleave', '> .nav-item-content, > .subnav', function($ev) {
        exit.apply($ev.delegateTarget)
      })
  }

  (function() {
    function getMode() {
      return window.innerWidth <= 599 ? 'mobile' : 'desktop';
    }

    function onBreak() {
      console.log('onBreak');
      $('.nav-item.expanded').removeClass('expanded').css({display: 'none'});
    }

    var mode = getMode();

    $(window).on('resize', function() {
      var nmode = getMode();

      if (nmode != mode) {
        mode = nmode;
        onBreak();
      }
    });

  })();

  var member = getCookie('5e81a41e977d37ba4a7770fc0a16ca1a') ? {nickname: ''} : null;

  $('#meganav2018').addClass(member ? 'is-member' : 'is-guest');
});



$(function (){
$('.js-pinterest').on('click',function(){
var url = location.href;
var text = $("meta[name=description]").attr("content");
var imgIndex = $('.slide li.thumbnailList .thumbnails li.is-selected').index();
var img = $('.js-enlargerMouseArea li').eq(imgIndex).children('img').attr('src');
if(img.indexOf('cloudfront.net')<0){
	img = '//' + location.hostname + img;
}
window.open('https://www.pinterest.com/pin/create/button/?url=' + url + '&media=' + img + '&description=' + encodeURIComponent(text));
return false;
});
});
$(function(){
if($("#forPosOverlay").length>0){
$("#forPosOverlay").colorbox({
inline: true,
width: "auto"
});
}
});
$(function (){
$('aside.welcome .js-closeButton').on('click',function(){
var welcomeH = $('aside.welcome').outerHeight();
$('aside.welcome').animate({"marginTop": -(welcomeH)}, "slow", function(){
$(this).hide();
});
});
});
$(function (){
var scroll_start_x = 0;
var agent = navigator.userAgent;
if(agent.indexOf('Android 2.3') > 0){
$('.tableWrap, .highlight .graph').each(function() {
$(this).on({
'touchstart'	: function(e) {
scroll_start_x = e.originalEvent.touches[0].pageX;
},
'touchmove'	: function(e) {
var scroll_end_x = e.originalEvent.touches[0].pageX;
$(this).scrollLeft($(this).scrollLeft() - (scroll_end_x - scroll_start_x));
}
});
});
}
});
$(function (){
$(window).on("load", function(){
if(location.pathname.match(/^\/customize\//)) {
$("a").hover(function(){
$(this).find('img').each(function(){
$(this).attr('src', $(this).attr('src').replace('-ovoff', '-ovon'));
});
}, function(){
if (!$(this).hasClass('current') && $(this).find('img').length) {
$(this).find('img').each(function(){
$(this).attr('src', $(this).attr('src').replace('-ovon', '-ovoff'));
});
}
});
}
});
});
$(function(){
var $setElm = $('.sideBar .navListThumbnail li .textArea p.heading');
var cutFigureCSR = '35';
var cutFigurePR = '37';
var afterTxt = '...';
$setElm.each(function(){
var textLength = $(this).text().length;
var textTrimCSR = $(this).text().substr(0,(cutFigureCSR))
var textTrimPR = $(this).text().substr(0,(cutFigurePR))
if(document.URL.match('/csr/csrnews/')) {
if(cutFigureCSR < textLength) {
$(this).html(textTrimCSR + afterTxt).css({visibility:'visible'});
} else if(cutFigureCSR >= textLength) {
$(this).css({visibility:'visible'});
}
}else if(document.URL.match('/press_release/')) {
if(cutFigurePR < textLength) {
$(this).html(textTrimPR + afterTxt).css({visibility:'visible'});
} else if(cutFigurePR >= textLength) {
$(this).css({visibility:'visible'});
}
}
});
});
$(function (){
$(".isSoldout .check").remove();
});
$(function (){
$("article.forCms .newContents").find('img').wrap('<div class="imgWrap"></div>');
});
$(function (){
var winW = $(window).width();
$('.enlargedVisual img').css('min-width',winW);
});
function setUtilityNavWithFooter(){
var winW = $(window).width();
if(0 < $("nav.utility.os, nav.utility.dyf, nav.utility.is-cartActive").size()){
var navH = $('nav.utility').height();
$('footer.global').css('margin-bottom', navH);
}
}
$(function (){
if(0 < $("aside.welcome").size()){
var contents = $('.mainContents');
if(contents.hasClass('notExNav')||contents.hasClass('withLocalNav')){
$('aside.welcome').addClass('align');
}
}
});
$(function(){
$("a[href $= '_sp'], a[href $= '_pc']").each(function(){
if ((navigator.userAgent.indexOf('iPhone') > 0 && navigator.userAgent.indexOf('iPad') == -1) || navigator.userAgent.indexOf('iPod') > 0 || (navigator.userAgent.indexOf('Android') > 0 && navigator.userAgent.indexOf('Mobile') > 0 && navigator.userAgent.indexOf('A1_07') == -1 && navigator.userAgent.indexOf('SC-01C') == -1)){
var $href = $(this).attr('href').replace('_pc', '_sp');
}else{
var $href = $(this).attr('href').replace('_sp', '_pc');
}
$(this).attr('href', $href);
});
});
$(function(){
if( navigator.userAgent.match(/MSIE 8/) ) {
$('nav.utility.os .js-expandableContent, nav.utility.cart .js-expandableContent').addClass('forIe8');
$('.productDetail .js-gallery .enlargedVisual').addClass('forIe8');
$('.productDetail .js-gallery .zoomContents .zoom').css('display', 'none');
$('.productDetail .js-gallery .slide,.js-gallery .slide LI.thumbnailList').css('overflow', 'visible');
$('.productDetail .js-gallery .slide LI.thumbnailList .thumbnails').css('max-width', '230px');
$('.productDetail .js-gallery .slide LI.thumbnailList .thumbnails li').css('margin-bottom', '5px');
$('.productDetail .visibleArea').remove();
$('.slide li.thumbnailList .thumbnails li').on('click',function(){
var imgIndex = $(this).index();
var imgW = 290;
$('.productDetail .visualContainer .images').css('left', -imgW*imgIndex);
});
}
});
function setUtilityNavPosition(){
var utility = $('.utility');
if(checkDevice() == 'pc'){
var utilityH = utility.outerHeight(true);
var winH = $(window).height();
if(winH < utilityH){
$(utility).css('position','absolute');
}else{
$(utility).css('position','fixed');
}
}else{
$(utility).css('position','fixed');
}
}
})($j1111);
function checkDevice(){
var pcMin = 910;
var tabMin = 600;
var width = window.innerWidth;
if((width > pcMin)||(navigator.userAgent.indexOf('MSIE 8') != -1)){
return 'pc';
}else if(pcMin > width && width >= tabMin){
return 'tab';
}else{
return 'sp';
}
}
function checkBrowser(){
var userAgent = window.navigator.userAgent.toLowerCase();
var appVersion = window.navigator.appVersion.toLowerCase();
if(userAgent.indexOf('opera') != -1) {
return 'opera';
}else if(userAgent.indexOf('msie') != -1) {
if(appVersion.indexOf("msie 6.") != -1) {
return 'ie6';
}else if(appVersion.indexOf("msie 7.") != -1) {
return 'ie7';
}else if(appVersion.indexOf("msie 8.") != -1) {
return 'ie8';
}else if(appVersion.indexOf("msie 9.") != -1) {
return 'ie9';
}else{
return 'ie';
}
}else if(userAgent.indexOf('chrome') != -1) {
return 'chrome';
}else if(userAgent.indexOf('safari') != -1) {
return 'safari';
}else if(userAgent.indexOf('gecko') != -1) {
return 'gecko';
}else{
return false;
}
}
(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({1:[function(require,module,exports){
(function (global){
var $, AdjustFontSize, Carousel, ColorBox, Expandable, FlexImage, HrefSelect, NavList, PageTop, TitleScroll, WelcomeGallery, _;
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
_ = require("./../../../../bower_components/lodash/dist/lodash.compat.js");
require("./../../../../bower_components/pencil/models/easing").jquerize($);
PageTop = require('../../../component/page-top');
Expandable = require('../../../component/expandable');
TitleScroll = require('../../../component/title-scroll');
ColorBox = require('../../../component/color-box');
NavList = require('../../../component/nav-list');
AdjustFontSize = require('../../../component/adjust-font-size');
HrefSelect = require('../../../component/href-select');
Carousel = require('../../../component/carousel');
WelcomeGallery = require('../../../component/welcome-gallery');
FlexImage = require('../../../component/flex-image');
$(document).one('ready', function() {
$('.js-pageTop').each(function(_arg, el) {
_arg;
return new PageTop(el);
});
$('.js-expandable').each(function(_arg, el) {
_arg;
return new Expandable(el);

});
$('.js-titleScroll').each(function(_arg, el) {
_arg;
return new TitleScroll(el);
});
new ColorBox;
new NavList('.js-navList');
new AdjustFontSize;
new HrefSelect;
$('.js-carousel').each(function(_arg, el) {
_arg;
return new Carousel(el);
});
$('.js-welcomeGallery').each(function(_arg, el) {
_arg;
return new WelcomeGallery(el);
});
return $('.js-flexImage').each(function(_arg, el) {
_arg;
return new FlexImage(el);
});
});
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"../../../component/adjust-font-size":8,"../../../component/carousel":9,"../../../component/color-box":10,"../../../component/expandable":11,"../../../component/flex-image":12,"../../../component/href-select":13,"../../../component/nav-list":14,"../../../component/page-top":15,"../../../component/title-scroll":16,"../../../component/welcome-gallery":17,"./../../../../bower_components/lodash/dist/lodash.compat.js":2,"./../../../../bower_components/pencil/models/easing":4}],2:[function(require,module,exports){
(function (global){
;(function() {
var undefined;
var arrayPool = [],
objectPool = [];
var idCounter = 0;
var indicatorObject = {};
var keyPrefix = +new Date + '';
var largeArraySize = 75;
var maxPoolSize = 40;
var whitespace = (
' \t\x0B\f\xA0\ufeff' +
'\n\r\u2028\u2029' +
'\u1680\u180e\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000'
);
var reEmptyStringLeading = /\b__p \+= '';/g,
reEmptyStringMiddle = /\b(__p \+=) '' \+/g,
reEmptyStringTrailing = /(__e\(.*?\)|\b__t\)) \+\n'';/g;
var reEsTemplate = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g;
var reFlags = /\w*$/;
var reFuncName = /^\s*function[ \n\r\t]+\w/;
var reInterpolate = /<%=([\s\S]+?)%>/g;
var reLeadingSpacesAndZeros = RegExp('^[' + whitespace + ']*0+(?=.$)');
var reNoMatch = /($^)/;
var reThis = /\bthis\b/;
var reUnescapedString = /['\n\r\t\u2028\u2029\\]/g;
var contextProps = [
'Array', 'Boolean', 'Date', 'Error', 'Function', 'Math', 'Number', 'Object',
'RegExp', 'String', '_', 'attachEvent', 'clearTimeout', 'isFinite', 'isNaN',
'parseInt', 'setTimeout'
];
var shadowedProps = [
'constructor', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable',
'toLocaleString', 'toString', 'valueOf'
];
var templateCounter = 0;
var argsClass = '[object Arguments]',
arrayClass = '[object Array]',
boolClass = '[object Boolean]',
dateClass = '[object Date]',
errorClass = '[object Error]',
funcClass = '[object Function]',
numberClass = '[object Number]',
objectClass = '[object Object]',
regexpClass = '[object RegExp]',
stringClass = '[object String]';
var cloneableClasses = {};
cloneableClasses[funcClass] = false;
cloneableClasses[argsClass] = cloneableClasses[arrayClass] =
cloneableClasses[boolClass] = cloneableClasses[dateClass] =
cloneableClasses[numberClass] = cloneableClasses[objectClass] =
cloneableClasses[regexpClass] = cloneableClasses[stringClass] = true;
var debounceOptions = {
'leading': false,
'maxWait': 0,
'trailing': false
};
var descriptor = {
'configurable': false,
'enumerable': false,
'value': null,
'writable': false
};
var iteratorData = {
'args': '',
'array': null,
'bottom': '',
'firstArg': '',
'init': '',
'keys': null,
'loop': '',
'shadowedProps': null,
'support': null,
'top': '',
'useHas': false
};
var objectTypes = {
'boolean': false,
'function': true,
'object': true,
'number': false,
'string': false,
'undefined': false
};
var stringEscapes = {
'\\': '\\',
"'": "'",
'\n': 'n',
'\r': 'r',
'\t': 't',
'\u2028': 'u2028',
'\u2029': 'u2029'
};
var root = (objectTypes[typeof window] && window) || this;
var freeExports = objectTypes[typeof exports] && exports && !exports.nodeType && exports;
var freeModule = objectTypes[typeof module] && module && !module.nodeType && module;
var moduleExports = freeModule && freeModule.exports === freeExports && freeExports;
var freeGlobal = objectTypes[typeof global] && global;
if (freeGlobal && (freeGlobal.global === freeGlobal || freeGlobal.window === freeGlobal)) {
root = freeGlobal;
}
function baseIndexOf(array, value, fromIndex) {
var index = (fromIndex || 0) - 1,
length = array ? array.length : 0;
while (++index < length) {
if (array[index] === value) {
return index;
}
}
return -1;
}
function cacheIndexOf(cache, value) {
var type = typeof value;
cache = cache.cache;
if (type == 'boolean' || value == null) {
return cache[value] ? 0 : -1;
}
if (type != 'number' && type != 'string') {
type = 'object';
}
var key = type == 'number' ? value : keyPrefix + value;
cache = (cache = cache[type]) && cache[key];
return type == 'object'
? (cache && baseIndexOf(cache, value) > -1 ? 0 : -1)
: (cache ? 0 : -1);
}
function cachePush(value) {
var cache = this.cache,
type = typeof value;
if (type == 'boolean' || value == null) {
cache[value] = true;
} else {
if (type != 'number' && type != 'string') {
type = 'object';
}
var key = type == 'number' ? value : keyPrefix + value,
typeCache = cache[type] || (cache[type] = {});
if (type == 'object') {
(typeCache[key] || (typeCache[key] = [])).push(value);
} else {
typeCache[key] = true;
}
}
}
function charAtCallback(value) {
return value.charCodeAt(0);
}
function compareAscending(a, b) {
var ac = a.criteria,
bc = b.criteria,
index = -1,
length = ac.length;
while (++index < length) {
var value = ac[index],
other = bc[index];
if (value !== other) {
if (value > other || typeof value == 'undefined') {
return 1;
}
if (value < other || typeof other == 'undefined') {
return -1;
}
}
}
return a.index - b.index;
}
function createCache(array) {
var index = -1,
length = array.length,
first = array[0],
mid = array[(length / 2) | 0],
last = array[length - 1];
if (first && typeof first == 'object' &&
mid && typeof mid == 'object' && last && typeof last == 'object') {
return false;
}
var cache = getObject();
cache['false'] = cache['null'] = cache['true'] = cache['undefined'] = false;
var result = getObject();
result.array = array;
result.cache = cache;
result.push = cachePush;
while (++index < length) {
result.push(array[index]);
}
return result;
}
function escapeStringChar(match) {
return '\\' + stringEscapes[match];
}
function getArray() {
return arrayPool.pop() || [];
}
function getObject() {
return objectPool.pop() || {
'array': null,
'cache': null,
'criteria': null,
'false': false,
'index': 0,
'null': false,
'number': null,
'object': null,
'push': null,
'string': null,
'true': false,
'undefined': false,
'value': null
};
}
function isNode(value) {
return typeof value.toString != 'function' && typeof (value + '') == 'string';
}
function releaseArray(array) {
array.length = 0;
if (arrayPool.length < maxPoolSize) {
arrayPool.push(array);
}
}
function releaseObject(object) {
var cache = object.cache;
if (cache) {
releaseObject(cache);
}
object.array = object.cache = object.criteria = object.object = object.number = object.string = object.value = null;
if (objectPool.length < maxPoolSize) {
objectPool.push(object);
}
}
function slice(array, start, end) {
start || (start = 0);
if (typeof end == 'undefined') {
end = array ? array.length : 0;
}
var index = -1,
length = end - start || 0,
result = Array(length < 0 ? 0 : length);
while (++index < length) {
result[index] = array[start + index];
}
return result;
}
function runInContext(context) {
context = context ? _.defaults(root.Object(), context, _.pick(root, contextProps)) : root;
var Array = context.Array,
Boolean = context.Boolean,
Date = context.Date,
Error = context.Error,
Function = context.Function,
Math = context.Math,
Number = context.Number,
Object = context.Object,
RegExp = context.RegExp,
String = context.String,
TypeError = context.TypeError;
var arrayRef = [];
var errorProto = Error.prototype,
objectProto = Object.prototype,
stringProto = String.prototype;
var oldDash = context._;
var toString = objectProto.toString;
var reNative = RegExp('^' +
String(toString)
.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
.replace(/toString| for [^\]]+/g, '.*?') + '$'
);
var ceil = Math.ceil,
clearTimeout = context.clearTimeout,
floor = Math.floor,
fnToString = Function.prototype.toString,
getPrototypeOf = isNative(getPrototypeOf = Object.getPrototypeOf) && getPrototypeOf,
hasOwnProperty = objectProto.hasOwnProperty,
push = arrayRef.push,
propertyIsEnumerable = objectProto.propertyIsEnumerable,
setTimeout = context.setTimeout,
splice = arrayRef.splice,
unshift = arrayRef.unshift;
var defineProperty = (function() {
try {
var o = {},
func = isNative(func = Object.defineProperty) && func,
result = func(o, o, o) && func;
} catch(e) { }
return result;
}());
var nativeCreate = isNative(nativeCreate = Object.create) && nativeCreate,
nativeIsArray = isNative(nativeIsArray = Array.isArray) && nativeIsArray,
nativeIsFinite = context.isFinite,
nativeIsNaN = context.isNaN,
nativeKeys = isNative(nativeKeys = Object.keys) && nativeKeys,
nativeMax = Math.max,
nativeMin = Math.min,
nativeParseInt = context.parseInt,
nativeRandom = Math.random;
var ctorByClass = {};
ctorByClass[arrayClass] = Array;
ctorByClass[boolClass] = Boolean;
ctorByClass[dateClass] = Date;
ctorByClass[funcClass] = Function;
ctorByClass[objectClass] = Object;
ctorByClass[numberClass] = Number;
ctorByClass[regexpClass] = RegExp;
ctorByClass[stringClass] = String;
var nonEnumProps = {};
nonEnumProps[arrayClass] = nonEnumProps[dateClass] = nonEnumProps[numberClass] = { 'constructor': true, 'toLocaleString': true, 'toString': true, 'valueOf': true };
nonEnumProps[boolClass] = nonEnumProps[stringClass] = { 'constructor': true, 'toString': true, 'valueOf': true };
nonEnumProps[errorClass] = nonEnumProps[funcClass] = nonEnumProps[regexpClass] = { 'constructor': true, 'toString': true };
nonEnumProps[objectClass] = { 'constructor': true };
(function() {
var length = shadowedProps.length;
while (length--) {
var key = shadowedProps[length];
for (var className in nonEnumProps) {
if (hasOwnProperty.call(nonEnumProps, className) && !hasOwnProperty.call(nonEnumProps[className], key)) {
nonEnumProps[className][key] = false;
}
}
}
}());
function lodash(value) {
return (value && typeof value == 'object' && !isArray(value) && hasOwnProperty.call(value, '__wrapped__'))
? value
: new lodashWrapper(value);
}
function lodashWrapper(value, chainAll) {
this.__chain__ = !!chainAll;
this.__wrapped__ = value;
}
lodashWrapper.prototype = lodash.prototype;
var support = lodash.support = {};
(function() {
var ctor = function() { this.x = 1; },
object = { '0': 1, 'length': 1 },
props = [];
ctor.prototype = { 'valueOf': 1, 'y': 1 };
for (var key in new ctor) { props.push(key); }
for (key in arguments) { }
support.argsClass = toString.call(arguments) == argsClass;
support.argsObject = arguments.constructor == Object && !(arguments instanceof Array);
support.enumErrorProps = propertyIsEnumerable.call(errorProto, 'message') || propertyIsEnumerable.call(errorProto, 'name');
support.enumPrototypes = propertyIsEnumerable.call(ctor, 'prototype');
support.funcDecomp = !isNative(context.WinRTError) && reThis.test(runInContext);
support.funcNames = typeof Function.name == 'string';
support.nonEnumArgs = key != 0;
support.nonEnumShadows = !/valueOf/.test(props);
support.ownLast = props[0] != 'x';
support.spliceObjects = (arrayRef.splice.call(object, 0, 1), !object[0]);
support.unindexedChars = ('x'[0] + Object('x')[0]) != 'xx';
try {
support.nodeClass = !(toString.call(document) == objectClass && !({ 'toString': 0 } + ''));
} catch(e) {
support.nodeClass = true;
}
}(1));
lodash.templateSettings = {
'escape': /<%-([\s\S]+?)%>/g,
'evaluate': /<%([\s\S]+?)%>/g,
'interpolate': reInterpolate,
'variable': '',
'imports': {
'_': lodash
}
};
var iteratorTemplate = function(obj) {
var __p = 'var index, iterable = ' +
(obj.firstArg) +
', result = ' +
(obj.init) +
';\nif (!iterable) return result;\n' +
(obj.top) +
';';
if (obj.array) {
__p += '\nvar length = iterable.length; index = -1;\nif (' +
(obj.array) +
') {	';
if (support.unindexedChars) {
__p += '\n	if (isString(iterable)) {\n	iterable = iterable.split(\'\')\n	}	';
}
__p += '\n	while (++index < length) {\n	' +
(obj.loop) +
';\n	}\n}\nelse {	';
} else if (support.nonEnumArgs) {
__p += '\n	var length = iterable.length; index = -1;\n	if (length && isArguments(iterable)) {\n	while (++index < length) {\n	index += \'\';\n	' +
(obj.loop) +
';\n	}\n	} else {	';
}
if (support.enumPrototypes) {
__p += '\n	var skipProto = typeof iterable == \'function\';\n	';
}
if (support.enumErrorProps) {
__p += '\n	var skipErrorProps = iterable === errorProto || iterable instanceof Error;\n	';
}
var conditions = [];	if (support.enumPrototypes) { conditions.push('!(skipProto && index == "prototype")'); }	if (support.enumErrorProps)	{ conditions.push('!(skipErrorProps && (index == "message" || index == "name"))'); }
if (obj.useHas && obj.keys) {
__p += '\n	var ownIndex = -1,\n	ownProps = objectTypes[typeof iterable] && keys(iterable),\n	length = ownProps ? ownProps.length : 0;\n\n	while (++ownIndex < length) {\n	index = ownProps[ownIndex];\n';
if (conditions.length) {
__p += '	if (' +
(conditions.join(' && ')) +
') {\n	';
}
__p +=
(obj.loop) +
';	';
if (conditions.length) {
__p += '\n	}';
}
__p += '\n	}	';
} else {
__p += '\n	for (index in iterable) {\n';
if (obj.useHas) { conditions.push("hasOwnProperty.call(iterable, index)"); }	if (conditions.length) {
__p += '	if (' +
(conditions.join(' && ')) +
') {\n	';
}
__p +=
(obj.loop) +
';	';
if (conditions.length) {
__p += '\n	}';
}
__p += '\n	}	';
if (support.nonEnumShadows) {
__p += '\n\n	if (iterable !== objectProto) {\n	var ctor = iterable.constructor,\n	isProto = iterable === (ctor && ctor.prototype),\n	className = iterable === stringProto ? stringClass : iterable === errorProto ? errorClass : toString.call(iterable),\n	nonEnum = nonEnumProps[className];\n	';
for (k = 0; k < 7; k++) {
__p += '\n	index = \'' +
(obj.shadowedProps[k]) +
'\';\n	if ((!(isProto && nonEnum[index]) && hasOwnProperty.call(iterable, index))';
if (!obj.useHas) {
__p += ' || (!nonEnum[index] && iterable[index] !== objectProto[index])';
}
__p += ') {\n	' +
(obj.loop) +
';\n	}	';
}
__p += '\n	}	';
}
}
if (obj.array || support.nonEnumArgs) {
__p += '\n}';
}
__p +=
(obj.bottom) +
';\nreturn result';
return __p
};
function baseBind(bindData) {
var func = bindData[0],
partialArgs = bindData[2],
thisArg = bindData[4];
function bound() {
if (partialArgs) {
var args = slice(partialArgs);
push.apply(args, arguments);
}
if (this instanceof bound) {
var thisBinding = baseCreate(func.prototype),
result = func.apply(thisBinding, args || arguments);
return isObject(result) ? result : thisBinding;
}
return func.apply(thisArg, args || arguments);
}
setBindData(bound, bindData);
return bound;
}
function baseClone(value, isDeep, callback, stackA, stackB) {
if (callback) {
var result = callback(value);
if (typeof result != 'undefined') {
return result;
}
}
var isObj = isObject(value);
if (isObj) {
var className = toString.call(value);
if (!cloneableClasses[className] || (!support.nodeClass && isNode(value))) {
return value;
}
var ctor = ctorByClass[className];
switch (className) {
case boolClass:
case dateClass:
return new ctor(+value);
case numberClass:
case stringClass:
return new ctor(value);
case regexpClass:
result = ctor(value.source, reFlags.exec(value));
result.lastIndex = value.lastIndex;
return result;
}
} else {
return value;
}
var isArr = isArray(value);
if (isDeep) {
var initedStack = !stackA;
stackA || (stackA = getArray());
stackB || (stackB = getArray());
var length = stackA.length;
while (length--) {
if (stackA[length] == value) {
return stackB[length];
}
}
result = isArr ? ctor(value.length) : {};
}
else {
result = isArr ? slice(value) : assign({}, value);
}
if (isArr) {
if (hasOwnProperty.call(value, 'index')) {
result.index = value.index;
}
if (hasOwnProperty.call(value, 'input')) {
result.input = value.input;
}
}
if (!isDeep) {
return result;
}
stackA.push(value);
stackB.push(result);
(isArr ? baseEach : forOwn)(value, function(objValue, key) {
result[key] = baseClone(objValue, isDeep, callback, stackA, stackB);
});
if (initedStack) {
releaseArray(stackA);
releaseArray(stackB);
}
return result;
}
function baseCreate(prototype, properties) {
return isObject(prototype) ? nativeCreate(prototype) : {};
}
if (!nativeCreate) {
baseCreate = (function() {
function Object() {}
return function(prototype) {
if (isObject(prototype)) {
Object.prototype = prototype;
var result = new Object;
Object.prototype = null;
}
return result || context.Object();
};
}());
}
function baseCreateCallback(func, thisArg, argCount) {
if (typeof func != 'function') {
return identity;
}
if (typeof thisArg == 'undefined' || !('prototype' in func)) {
return func;
}
var bindData = func.__bindData__;
if (typeof bindData == 'undefined') {
if (support.funcNames) {
bindData = !func.name;
}
bindData = bindData || !support.funcDecomp;
if (!bindData) {
var source = fnToString.call(func);
if (!support.funcNames) {
bindData = !reFuncName.test(source);
}
if (!bindData) {
bindData = reThis.test(source);
setBindData(func, bindData);
}
}
}
if (bindData === false || (bindData !== true && bindData[1] & 1)) {
return func;
}
switch (argCount) {
case 1: return function(value) {
return func.call(thisArg, value);
};
case 2: return function(a, b) {
return func.call(thisArg, a, b);
};
case 3: return function(value, index, collection) {
return func.call(thisArg, value, index, collection);
};
case 4: return function(accumulator, value, index, collection) {
return func.call(thisArg, accumulator, value, index, collection);
};
}
return bind(func, thisArg);
}
function baseCreateWrapper(bindData) {
var func = bindData[0],
bitmask = bindData[1],
partialArgs = bindData[2],
partialRightArgs = bindData[3],
thisArg = bindData[4],
arity = bindData[5];
var isBind = bitmask & 1,
isBindKey = bitmask & 2,
isCurry = bitmask & 4,
isCurryBound = bitmask & 8,
key = func;
function bound() {
var thisBinding = isBind ? thisArg : this;
if (partialArgs) {
var args = slice(partialArgs);
push.apply(args, arguments);
}
if (partialRightArgs || isCurry) {
args || (args = slice(arguments));
if (partialRightArgs) {
push.apply(args, partialRightArgs);
}
if (isCurry && args.length < arity) {
bitmask |= 16 & ~32;
return baseCreateWrapper([func, (isCurryBound ? bitmask : bitmask & ~3), args, null, thisArg, arity]);
}
}
args || (args = arguments);
if (isBindKey) {
func = thisBinding[key];
}
if (this instanceof bound) {
thisBinding = baseCreate(func.prototype);
var result = func.apply(thisBinding, args);
return isObject(result) ? result : thisBinding;
}
return func.apply(thisBinding, args);
}
setBindData(bound, bindData);
return bound;
}
function baseDifference(array, values) {
var index = -1,
indexOf = getIndexOf(),
length = array ? array.length : 0,
isLarge = length >= largeArraySize && indexOf === baseIndexOf,
result = [];
if (isLarge) {
var cache = createCache(values);
if (cache) {
indexOf = cacheIndexOf;
values = cache;
} else {
isLarge = false;
}
}
while (++index < length) {
var value = array[index];
if (indexOf(values, value) < 0) {
result.push(value);
}
}
if (isLarge) {
releaseObject(values);
}
return result;
}
function baseFlatten(array, isShallow, isStrict, fromIndex) {
var index = (fromIndex || 0) - 1,
length = array ? array.length : 0,
result = [];
while (++index < length) {
var value = array[index];
if (value && typeof value == 'object' && typeof value.length == 'number'
&& (isArray(value) || isArguments(value))) {
if (!isShallow) {
value = baseFlatten(value, isShallow, isStrict);
}
var valIndex = -1,
valLength = value.length,
resIndex = result.length;
result.length += valLength;
while (++valIndex < valLength) {
result[resIndex++] = value[valIndex];
}
} else if (!isStrict) {
result.push(value);
}
}
return result;
}
function baseIsEqual(a, b, callback, isWhere, stackA, stackB) {
if (callback) {
var result = callback(a, b);
if (typeof result != 'undefined') {
return !!result;
}
}
if (a === b) {
return a !== 0 || (1 / a == 1 / b);
}
var type = typeof a,
otherType = typeof b;
if (a === a &&
!(a && objectTypes[type]) &&
!(b && objectTypes[otherType])) {
return false;
}
if (a == null || b == null) {
return a === b;
}
var className = toString.call(a),
otherClass = toString.call(b);
if (className == argsClass) {
className = objectClass;
}
if (otherClass == argsClass) {
otherClass = objectClass;
}
if (className != otherClass) {
return false;
}
switch (className) {
case boolClass:
case dateClass:
return +a == +b;
case numberClass:
return (a != +a)
? b != +b
: (a == 0 ? (1 / a == 1 / b) : a == +b);
case regexpClass:
case stringClass:
return a == String(b);
}
var isArr = className == arrayClass;
if (!isArr) {
var aWrapped = hasOwnProperty.call(a, '__wrapped__'),
bWrapped = hasOwnProperty.call(b, '__wrapped__');
if (aWrapped || bWrapped) {
return baseIsEqual(aWrapped ? a.__wrapped__ : a, bWrapped ? b.__wrapped__ : b, callback, isWhere, stackA, stackB);
}
if (className != objectClass || (!support.nodeClass && (isNode(a) || isNode(b)))) {
return false;
}
var ctorA = !support.argsObject && isArguments(a) ? Object : a.constructor,
ctorB = !support.argsObject && isArguments(b) ? Object : b.constructor;
if (ctorA != ctorB &&
!(isFunction(ctorA) && ctorA instanceof ctorA && isFunction(ctorB) && ctorB instanceof ctorB) &&
('constructor' in a && 'constructor' in b)
) {
return false;
}
}
var initedStack = !stackA;
stackA || (stackA = getArray());
stackB || (stackB = getArray());
var length = stackA.length;
while (length--) {
if (stackA[length] == a) {
return stackB[length] == b;
}
}
var size = 0;
result = true;
stackA.push(a);
stackB.push(b);
if (isArr) {
length = a.length;
size = b.length;
result = size == length;
if (result || isWhere) {
while (size--) {
var index = length,
value = b[size];
if (isWhere) {
while (index--) {
if ((result = baseIsEqual(a[index], value, callback, isWhere, stackA, stackB))) {
break;
}
}
} else if (!(result = baseIsEqual(a[size], value, callback, isWhere, stackA, stackB))) {
break;
}
}
}
}
else {
forIn(b, function(value, key, b) {
if (hasOwnProperty.call(b, key)) {
size++;
return (result = hasOwnProperty.call(a, key) && baseIsEqual(a[key], value, callback, isWhere, stackA, stackB));
}
});
if (result && !isWhere) {
forIn(a, function(value, key, a) {
if (hasOwnProperty.call(a, key)) {
return (result = --size > -1);
}
});
}
}
stackA.pop();
stackB.pop();
if (initedStack) {
releaseArray(stackA);
releaseArray(stackB);
}
return result;
}
function baseMerge(object, source, callback, stackA, stackB) {
(isArray(source) ? forEach : forOwn)(source, function(source, key) {
var found,
isArr,
result = source,
value = object[key];
if (source && ((isArr = isArray(source)) || isPlainObject(source))) {
var stackLength = stackA.length;
while (stackLength--) {
if ((found = stackA[stackLength] == source)) {
value = stackB[stackLength];
break;
}
}
if (!found) {
var isShallow;
if (callback) {
result = callback(value, source);
if ((isShallow = typeof result != 'undefined')) {
value = result;
}
}
if (!isShallow) {
value = isArr
? (isArray(value) ? value : [])
: (isPlainObject(value) ? value : {});
}
stackA.push(source);
stackB.push(value);
if (!isShallow) {
baseMerge(value, source, callback, stackA, stackB);
}
}
}
else {
if (callback) {
result = callback(value, source);
if (typeof result == 'undefined') {
result = source;
}
}
if (typeof result != 'undefined') {
value = result;
}
}
object[key] = value;
});
}
function baseRandom(min, max) {
return min + floor(nativeRandom() * (max - min + 1));
}
function baseUniq(array, isSorted, callback) {
var index = -1,
indexOf = getIndexOf(),
length = array ? array.length : 0,
result = [];
var isLarge = !isSorted && length >= largeArraySize && indexOf === baseIndexOf,
seen = (callback || isLarge) ? getArray() : result;
if (isLarge) {
var cache = createCache(seen);
indexOf = cacheIndexOf;
seen = cache;
}
while (++index < length) {
var value = array[index],
computed = callback ? callback(value, index, array) : value;
if (isSorted
? !index || seen[seen.length - 1] !== computed
: indexOf(seen, computed) < 0
) {
if (callback || isLarge) {
seen.push(computed);
}
result.push(value);
}
}
if (isLarge) {
releaseArray(seen.array);
releaseObject(seen);
} else if (callback) {
releaseArray(seen);
}
return result;
}
function createAggregator(setter) {
return function(collection, callback, thisArg) {
var result = {};
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
var value = collection[index];
setter(result, value, callback(value, index, collection), collection);
}
} else {
baseEach(collection, function(value, key, collection) {
setter(result, value, callback(value, key, collection), collection);
});
}
return result;
};
}
function createWrapper(func, bitmask, partialArgs, partialRightArgs, thisArg, arity) {
var isBind = bitmask & 1,
isBindKey = bitmask & 2,
isCurry = bitmask & 4,
isCurryBound = bitmask & 8,
isPartial = bitmask & 16,
isPartialRight = bitmask & 32;
if (!isBindKey && !isFunction(func)) {
throw new TypeError;
}
if (isPartial && !partialArgs.length) {
bitmask &= ~16;
isPartial = partialArgs = false;
}
if (isPartialRight && !partialRightArgs.length) {
bitmask &= ~32;
isPartialRight = partialRightArgs = false;
}
var bindData = func && func.__bindData__;
if (bindData && bindData !== true) {
bindData = slice(bindData);
if (bindData[2]) {
bindData[2] = slice(bindData[2]);
}
if (bindData[3]) {
bindData[3] = slice(bindData[3]);
}
if (isBind && !(bindData[1] & 1)) {
bindData[4] = thisArg;
}
if (!isBind && bindData[1] & 1) {
bitmask |= 8;
}
if (isCurry && !(bindData[1] & 4)) {
bindData[5] = arity;
}
if (isPartial) {
push.apply(bindData[2] || (bindData[2] = []), partialArgs);
}
if (isPartialRight) {
unshift.apply(bindData[3] || (bindData[3] = []), partialRightArgs);
}
bindData[1] |= bitmask;
return createWrapper.apply(null, bindData);
}
var creater = (bitmask == 1 || bitmask === 17) ? baseBind : baseCreateWrapper;
return creater([func, bitmask, partialArgs, partialRightArgs, thisArg, arity]);
}
function createIterator() {
iteratorData.shadowedProps = shadowedProps;
iteratorData.array = iteratorData.bottom = iteratorData.loop = iteratorData.top = '';
iteratorData.init = 'iterable';
iteratorData.useHas = true;
for (var object, index = 0; object = arguments[index]; index++) {
for (var key in object) {
iteratorData[key] = object[key];
}
}
var args = iteratorData.args;
iteratorData.firstArg = /^[^,]+/.exec(args)[0];
var factory = Function(
'baseCreateCallback, errorClass, errorProto, hasOwnProperty, ' +
'indicatorObject, isArguments, isArray, isString, keys, objectProto, ' +
'objectTypes, nonEnumProps, stringClass, stringProto, toString',
'return function(' + args + ') {\n' + iteratorTemplate(iteratorData) + '\n}'
);
return factory(
baseCreateCallback, errorClass, errorProto, hasOwnProperty,
indicatorObject, isArguments, isArray, isString, iteratorData.keys, objectProto,
objectTypes, nonEnumProps, stringClass, stringProto, toString
);
}
function escapeHtmlChar(match) {
return htmlEscapes[match];
}
function getIndexOf() {
var result = (result = lodash.indexOf) === indexOf ? baseIndexOf : result;
return result;
}
function isNative(value) {
return typeof value == 'function' && reNative.test(value);
}
var setBindData = !defineProperty ? noop : function(func, value) {
descriptor.value = value;
defineProperty(func, '__bindData__', descriptor);
};
function shimIsPlainObject(value) {
var ctor,
result;
if (!(value && toString.call(value) == objectClass) ||
(ctor = value.constructor, isFunction(ctor) && !(ctor instanceof ctor)) ||
(!support.argsClass && isArguments(value)) ||
(!support.nodeClass && isNode(value))) {
return false;
}
if (support.ownLast) {
forIn(value, function(value, key, object) {
result = hasOwnProperty.call(object, key);
return false;
});
return result !== false;
}
forIn(value, function(value, key) {
result = key;
});
return typeof result == 'undefined' || hasOwnProperty.call(value, result);
}
function unescapeHtmlChar(match) {
return htmlUnescapes[match];
}
function isArguments(value) {
return value && typeof value == 'object' && typeof value.length == 'number' &&
toString.call(value) == argsClass || false;
}
if (!support.argsClass) {
isArguments = function(value) {
return value && typeof value == 'object' && typeof value.length == 'number' &&
hasOwnProperty.call(value, 'callee') && !propertyIsEnumerable.call(value, 'callee') || false;
};
}
var isArray = nativeIsArray || function(value) {
return value && typeof value == 'object' && typeof value.length == 'number' &&
toString.call(value) == arrayClass || false;
};
var shimKeys = createIterator({
'args': 'object',
'init': '[]',
'top': 'if (!(objectTypes[typeof object])) return result',
'loop': 'result.push(index)'
});
var keys = !nativeKeys ? shimKeys : function(object) {
if (!isObject(object)) {
return [];
}
if ((support.enumPrototypes && typeof object == 'function') ||
(support.nonEnumArgs && object.length && isArguments(object))) {
return shimKeys(object);
}
return nativeKeys(object);
};
var eachIteratorOptions = {
'args': 'collection, callback, thisArg',
'top': "callback = callback && typeof thisArg == 'undefined' ? callback : baseCreateCallback(callback, thisArg, 3)",
'array': "typeof length == 'number'",
'keys': keys,
'loop': 'if (callback(iterable[index], index, collection) === false) return result'
};
var defaultsIteratorOptions = {
'args': 'object, source, guard',
'top':
'var args = arguments,\n' +
'	argsIndex = 0,\n' +
"	argsLength = typeof guard == 'number' ? 2 : args.length;\n" +
'while (++argsIndex < argsLength) {\n' +
'	iterable = args[argsIndex];\n' +
'	if (iterable && objectTypes[typeof iterable]) {',
'keys': keys,
'loop': "if (typeof result[index] == 'undefined') result[index] = iterable[index]",
'bottom': '	}\n}'
};
var forOwnIteratorOptions = {
'top': 'if (!objectTypes[typeof iterable]) return result;\n' + eachIteratorOptions.top,
'array': false
};
var htmlEscapes = {
'&': '&amp;',
'<': '&lt;',
'>': '&gt;',
'"': '&quot;',
"'": '&#39;'
};
var htmlUnescapes = invert(htmlEscapes);
var reEscapedHtml = RegExp('(' + keys(htmlUnescapes).join('|') + ')', 'g'),
reUnescapedHtml = RegExp('[' + keys(htmlEscapes).join('') + ']', 'g');
var baseEach = createIterator(eachIteratorOptions);
var assign = createIterator(defaultsIteratorOptions, {
'top':
defaultsIteratorOptions.top.replace(';',
';\n' +
"if (argsLength > 3 && typeof args[argsLength - 2] == 'function') {\n" +
'	var callback = baseCreateCallback(args[--argsLength - 1], args[argsLength--], 2);\n' +
"} else if (argsLength > 2 && typeof args[argsLength - 1] == 'function') {\n" +
'	callback = args[--argsLength];\n' +
'}'
),
'loop': 'result[index] = callback ? callback(result[index], iterable[index]) : iterable[index]'
});
function clone(value, isDeep, callback, thisArg) {
if (typeof isDeep != 'boolean' && isDeep != null) {
thisArg = callback;
callback = isDeep;
isDeep = false;
}
return baseClone(value, isDeep, typeof callback == 'function' && baseCreateCallback(callback, thisArg, 1));
}
function cloneDeep(value, callback, thisArg) {
return baseClone(value, true, typeof callback == 'function' && baseCreateCallback(callback, thisArg, 1));
}
function create(prototype, properties) {
var result = baseCreate(prototype);
return properties ? assign(result, properties) : result;
}
var defaults = createIterator(defaultsIteratorOptions);
function findKey(object, callback, thisArg) {
var result;
callback = lodash.createCallback(callback, thisArg, 3);
forOwn(object, function(value, key, object) {
if (callback(value, key, object)) {
result = key;
return false;
}
});
return result;
}
function findLastKey(object, callback, thisArg) {
var result;
callback = lodash.createCallback(callback, thisArg, 3);
forOwnRight(object, function(value, key, object) {
if (callback(value, key, object)) {
result = key;
return false;
}
});
return result;
}
var forIn = createIterator(eachIteratorOptions, forOwnIteratorOptions, {
'useHas': false
});
function forInRight(object, callback, thisArg) {
var pairs = [];
forIn(object, function(value, key) {
pairs.push(key, value);
});
var length = pairs.length;
callback = baseCreateCallback(callback, thisArg, 3);
while (length--) {
if (callback(pairs[length--], pairs[length], object) === false) {
break;
}
}
return object;
}
var forOwn = createIterator(eachIteratorOptions, forOwnIteratorOptions);
function forOwnRight(object, callback, thisArg) {
var props = keys(object),
length = props.length;
callback = baseCreateCallback(callback, thisArg, 3);
while (length--) {
var key = props[length];
if (callback(object[key], key, object) === false) {
break;
}
}
return object;
}
function functions(object) {
var result = [];
forIn(object, function(value, key) {
if (isFunction(value)) {
result.push(key);
}
});
return result.sort();
}
function has(object, key) {
return object ? hasOwnProperty.call(object, key) : false;
}
function invert(object) {
var index = -1,
props = keys(object),
length = props.length,
result = {};
while (++index < length) {
var key = props[index];
result[object[key]] = key;
}
return result;
}
function isBoolean(value) {
return value === true || value === false ||
value && typeof value == 'object' && toString.call(value) == boolClass || false;
}
function isDate(value) {
return value && typeof value == 'object' && toString.call(value) == dateClass || false;
}
function isElement(value) {
return value && value.nodeType === 1 || false;
}
function isEmpty(value) {
var result = true;
if (!value) {
return result;
}
var className = toString.call(value),
length = value.length;
if ((className == arrayClass || className == stringClass ||
(support.argsClass ? className == argsClass : isArguments(value))) ||
(className == objectClass && typeof length == 'number' && isFunction(value.splice))) {
return !length;
}
forOwn(value, function() {
return (result = false);
});
return result;
}
function isEqual(a, b, callback, thisArg) {
return baseIsEqual(a, b, typeof callback == 'function' && baseCreateCallback(callback, thisArg, 2));
}
function isFinite(value) {
return nativeIsFinite(value) && !nativeIsNaN(parseFloat(value));
}
function isFunction(value) {
return typeof value == 'function';
}
if (isFunction(/x/)) {
isFunction = function(value) {
return typeof value == 'function' && toString.call(value) == funcClass;
};
}
function isObject(value) {
return !!(value && objectTypes[typeof value]);
}
function isNaN(value) {
return isNumber(value) && value != +value;
}
function isNull(value) {
return value === null;
}
function isNumber(value) {
return typeof value == 'number' ||
value && typeof value == 'object' && toString.call(value) == numberClass || false;
}
var isPlainObject = !getPrototypeOf ? shimIsPlainObject : function(value) {
if (!(value && toString.call(value) == objectClass) || (!support.argsClass && isArguments(value))) {
return false;
}
var valueOf = value.valueOf,
objProto = isNative(valueOf) && (objProto = getPrototypeOf(valueOf)) && getPrototypeOf(objProto);
return objProto
? (value == objProto || getPrototypeOf(value) == objProto)
: shimIsPlainObject(value);
};
function isRegExp(value) {
return value && objectTypes[typeof value] && toString.call(value) == regexpClass || false;
}
function isString(value) {
return typeof value == 'string' ||
value && typeof value == 'object' && toString.call(value) == stringClass || false;
}
function isUndefined(value) {
return typeof value == 'undefined';
}
function mapValues(object, callback, thisArg) {
var result = {};
callback = lodash.createCallback(callback, thisArg, 3);
forOwn(object, function(value, key, object) {
result[key] = callback(value, key, object);
});
return result;
}
function merge(object) {
var args = arguments,
length = 2;
if (!isObject(object)) {
return object;
}
if (typeof args[2] != 'number') {
length = args.length;
}
if (length > 3 && typeof args[length - 2] == 'function') {
var callback = baseCreateCallback(args[--length - 1], args[length--], 2);
} else if (length > 2 && typeof args[length - 1] == 'function') {
callback = args[--length];
}
var sources = slice(arguments, 1, length),
index = -1,
stackA = getArray(),
stackB = getArray();
while (++index < length) {
baseMerge(object, sources[index], callback, stackA, stackB);
}
releaseArray(stackA);
releaseArray(stackB);
return object;
}
function omit(object, callback, thisArg) {
var result = {};
if (typeof callback != 'function') {
var props = [];
forIn(object, function(value, key) {
props.push(key);
});
props = baseDifference(props, baseFlatten(arguments, true, false, 1));
var index = -1,
length = props.length;
while (++index < length) {
var key = props[index];
result[key] = object[key];
}
} else {
callback = lodash.createCallback(callback, thisArg, 3);
forIn(object, function(value, key, object) {
if (!callback(value, key, object)) {
result[key] = value;
}
});
}
return result;
}
function pairs(object) {
var index = -1,
props = keys(object),
length = props.length,
result = Array(length);
while (++index < length) {
var key = props[index];
result[index] = [key, object[key]];
}
return result;
}
function pick(object, callback, thisArg) {
var result = {};
if (typeof callback != 'function') {
var index = -1,
props = baseFlatten(arguments, true, false, 1),
length = isObject(object) ? props.length : 0;
while (++index < length) {
var key = props[index];
if (key in object) {
result[key] = object[key];
}
}
} else {
callback = lodash.createCallback(callback, thisArg, 3);
forIn(object, function(value, key, object) {
if (callback(value, key, object)) {
result[key] = value;
}
});
}
return result;
}
function transform(object, callback, accumulator, thisArg) {
var isArr = isArray(object);
if (accumulator == null) {
if (isArr) {
accumulator = [];
} else {
var ctor = object && object.constructor,
proto = ctor && ctor.prototype;
accumulator = baseCreate(proto);
}
}
if (callback) {
callback = lodash.createCallback(callback, thisArg, 4);
(isArr ? baseEach : forOwn)(object, function(value, index, object) {
return callback(accumulator, value, index, object);
});
}
return accumulator;
}
function values(object) {
var index = -1,
props = keys(object),
length = props.length,
result = Array(length);
while (++index < length) {
result[index] = object[props[index]];
}
return result;
}
function at(collection) {
var args = arguments,
index = -1,
props = baseFlatten(args, true, false, 1),
length = (args[2] && args[2][args[1]] === collection) ? 1 : props.length,
result = Array(length);
if (support.unindexedChars && isString(collection)) {
collection = collection.split('');
}
while(++index < length) {
result[index] = collection[props[index]];
}
return result;
}
function contains(collection, target, fromIndex) {
var index = -1,
indexOf = getIndexOf(),
length = collection ? collection.length : 0,
result = false;
fromIndex = (fromIndex < 0 ? nativeMax(0, length + fromIndex) : fromIndex) || 0;
if (isArray(collection)) {
result = indexOf(collection, target, fromIndex) > -1;
} else if (typeof length == 'number') {
result = (isString(collection) ? collection.indexOf(target, fromIndex) : indexOf(collection, target, fromIndex)) > -1;
} else {
baseEach(collection, function(value) {
if (++index >= fromIndex) {
return !(result = value === target);
}
});
}
return result;
}
var countBy = createAggregator(function(result, value, key) {
(hasOwnProperty.call(result, key) ? result[key]++ : result[key] = 1);
});
function every(collection, callback, thisArg) {
var result = true;
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
if (!(result = !!callback(collection[index], index, collection))) {
break;
}
}
} else {
baseEach(collection, function(value, index, collection) {
return (result = !!callback(value, index, collection));
});
}
return result;
}
function filter(collection, callback, thisArg) {
var result = [];
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
var value = collection[index];
if (callback(value, index, collection)) {
result.push(value);
}
}
} else {
baseEach(collection, function(value, index, collection) {
if (callback(value, index, collection)) {
result.push(value);
}
});
}
return result;
}
function find(collection, callback, thisArg) {
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
var value = collection[index];
if (callback(value, index, collection)) {
return value;
}
}
} else {
var result;
baseEach(collection, function(value, index, collection) {
if (callback(value, index, collection)) {
result = value;
return false;
}
});
return result;
}
}
function findLast(collection, callback, thisArg) {
var result;
callback = lodash.createCallback(callback, thisArg, 3);
forEachRight(collection, function(value, index, collection) {
if (callback(value, index, collection)) {
result = value;
return false;
}
});
return result;
}
function forEach(collection, callback, thisArg) {
if (callback && typeof thisArg == 'undefined' && isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
if (callback(collection[index], index, collection) === false) {
break;
}
}
} else {
baseEach(collection, callback, thisArg);
}
return collection;
}
function forEachRight(collection, callback, thisArg) {
var iterable = collection,
length = collection ? collection.length : 0;
callback = callback && typeof thisArg == 'undefined' ? callback : baseCreateCallback(callback, thisArg, 3);
if (isArray(collection)) {
while (length--) {
if (callback(collection[length], length, collection) === false) {
break;
}
}
} else {
if (typeof length != 'number') {
var props = keys(collection);
length = props.length;
} else if (support.unindexedChars && isString(collection)) {
iterable = collection.split('');
}
baseEach(collection, function(value, key, collection) {
key = props ? props[--length] : --length;
return callback(iterable[key], key, collection);
});
}
return collection;
}
var groupBy = createAggregator(function(result, value, key) {
(hasOwnProperty.call(result, key) ? result[key] : result[key] = []).push(value);
});
var indexBy = createAggregator(function(result, value, key) {
result[key] = value;
});
function invoke(collection, methodName) {
var args = slice(arguments, 2),
index = -1,
isFunc = typeof methodName == 'function',
length = collection ? collection.length : 0,
result = Array(typeof length == 'number' ? length : 0);
forEach(collection, function(value) {
result[++index] = (isFunc ? methodName : value[methodName]).apply(value, args);
});
return result;
}
function map(collection, callback, thisArg) {
var index = -1,
length = collection ? collection.length : 0,
result = Array(typeof length == 'number' ? length : 0);
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
while (++index < length) {
result[index] = callback(collection[index], index, collection);
}
} else {
baseEach(collection, function(value, key, collection) {
result[++index] = callback(value, key, collection);
});
}
return result;
}
function max(collection, callback, thisArg) {
var computed = -Infinity,
result = computed;
if (typeof callback != 'function' && thisArg && thisArg[callback] === collection) {
callback = null;
}
if (callback == null && isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
var value = collection[index];
if (value > result) {
result = value;
}
}
} else {
callback = (callback == null && isString(collection))
? charAtCallback
: lodash.createCallback(callback, thisArg, 3);
baseEach(collection, function(value, index, collection) {
var current = callback(value, index, collection);
if (current > computed) {
computed = current;
result = value;
}
});
}
return result;
}
function min(collection, callback, thisArg) {
var computed = Infinity,
result = computed;
if (typeof callback != 'function' && thisArg && thisArg[callback] === collection) {
callback = null;
}
if (callback == null && isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
var value = collection[index];
if (value < result) {
result = value;
}
}
} else {
callback = (callback == null && isString(collection))
? charAtCallback
: lodash.createCallback(callback, thisArg, 3);
baseEach(collection, function(value, index, collection) {
var current = callback(value, index, collection);
if (current < computed) {
computed = current;
result = value;
}
});
}
return result;
}
var pluck = map;
function reduce(collection, callback, accumulator, thisArg) {
var noaccum = arguments.length < 3;
callback = lodash.createCallback(callback, thisArg, 4);
if (isArray(collection)) {
var index = -1,
length = collection.length;
if (noaccum) {
accumulator = collection[++index];
}
while (++index < length) {
accumulator = callback(accumulator, collection[index], index, collection);
}
} else {
baseEach(collection, function(value, index, collection) {
accumulator = noaccum
? (noaccum = false, value)
: callback(accumulator, value, index, collection)
});
}
return accumulator;
}
function reduceRight(collection, callback, accumulator, thisArg) {
var noaccum = arguments.length < 3;
callback = lodash.createCallback(callback, thisArg, 4);
forEachRight(collection, function(value, index, collection) {
accumulator = noaccum
? (noaccum = false, value)
: callback(accumulator, value, index, collection);
});
return accumulator;
}
function reject(collection, callback, thisArg) {
callback = lodash.createCallback(callback, thisArg, 3);
return filter(collection, function(value, index, collection) {
return !callback(value, index, collection);
});
}
function sample(collection, n, guard) {
if (collection && typeof collection.length != 'number') {
collection = values(collection);
} else if (support.unindexedChars && isString(collection)) {
collection = collection.split('');
}
if (n == null || guard) {
return collection ? collection[baseRandom(0, collection.length - 1)] : undefined;
}
var result = shuffle(collection);
result.length = nativeMin(nativeMax(0, n), result.length);
return result;
}
function shuffle(collection) {
var index = -1,
length = collection ? collection.length : 0,
result = Array(typeof length == 'number' ? length : 0);
forEach(collection, function(value) {
var rand = baseRandom(0, ++index);
result[index] = result[rand];
result[rand] = value;
});
return result;
}
function size(collection) {
var length = collection ? collection.length : 0;
return typeof length == 'number' ? length : keys(collection).length;
}
function some(collection, callback, thisArg) {
var result;
callback = lodash.createCallback(callback, thisArg, 3);
if (isArray(collection)) {
var index = -1,
length = collection.length;
while (++index < length) {
if ((result = callback(collection[index], index, collection))) {
break;
}
}
} else {
baseEach(collection, function(value, index, collection) {
return !(result = callback(value, index, collection));
});
}
return !!result;
}
function sortBy(collection, callback, thisArg) {
var index = -1,
isArr = isArray(callback),
length = collection ? collection.length : 0,
result = Array(typeof length == 'number' ? length : 0);
if (!isArr) {
callback = lodash.createCallback(callback, thisArg, 3);
}
forEach(collection, function(value, key, collection) {
var object = result[++index] = getObject();
if (isArr) {
object.criteria = map(callback, function(key) { return value[key]; });
} else {
(object.criteria = getArray())[0] = callback(value, key, collection);
}
object.index = index;
object.value = value;
});
length = result.length;
result.sort(compareAscending);
while (length--) {
var object = result[length];
result[length] = object.value;
if (!isArr) {
releaseArray(object.criteria);
}
releaseObject(object);
}
return result;
}
function toArray(collection) {
if (collection && typeof collection.length == 'number') {
return (support.unindexedChars && isString(collection))
? collection.split('')
: slice(collection);
}
return values(collection);
}
var where = filter;
function compact(array) {
var index = -1,
length = array ? array.length : 0,
result = [];
while (++index < length) {
var value = array[index];
if (value) {
result.push(value);
}
}
return result;
}
function difference(array) {
return baseDifference(array, baseFlatten(arguments, true, true, 1));
}
function findIndex(array, callback, thisArg) {
var index = -1,
length = array ? array.length : 0;
callback = lodash.createCallback(callback, thisArg, 3);
while (++index < length) {
if (callback(array[index], index, array)) {
return index;
}
}
return -1;
}
function findLastIndex(array, callback, thisArg) {
var length = array ? array.length : 0;
callback = lodash.createCallback(callback, thisArg, 3);
while (length--) {
if (callback(array[length], length, array)) {
return length;
}
}
return -1;
}
function first(array, callback, thisArg) {
var n = 0,
length = array ? array.length : 0;
if (typeof callback != 'number' && callback != null) {
var index = -1;
callback = lodash.createCallback(callback, thisArg, 3);
while (++index < length && callback(array[index], index, array)) {
n++;
}
} else {
n = callback;
if (n == null || thisArg) {
return array ? array[0] : undefined;
}
}
return slice(array, 0, nativeMin(nativeMax(0, n), length));
}
function flatten(array, isShallow, callback, thisArg) {
if (typeof isShallow != 'boolean' && isShallow != null) {
thisArg = callback;
callback = (typeof isShallow != 'function' && thisArg && thisArg[isShallow] === array) ? null : isShallow;
isShallow = false;
}
if (callback != null) {
array = map(array, callback, thisArg);
}
return baseFlatten(array, isShallow);
}
function indexOf(array, value, fromIndex) {
if (typeof fromIndex == 'number') {
var length = array ? array.length : 0;
fromIndex = (fromIndex < 0 ? nativeMax(0, length + fromIndex) : fromIndex || 0);
} else if (fromIndex) {
var index = sortedIndex(array, value);
return array[index] === value ? index : -1;
}
return baseIndexOf(array, value, fromIndex);
}
function initial(array, callback, thisArg) {
var n = 0,
length = array ? array.length : 0;
if (typeof callback != 'number' && callback != null) {
var index = length;
callback = lodash.createCallback(callback, thisArg, 3);
while (index-- && callback(array[index], index, array)) {
n++;
}
} else {
n = (callback == null || thisArg) ? 1 : callback || n;
}
return slice(array, 0, nativeMin(nativeMax(0, length - n), length));
}
function intersection() {
var args = [],
argsIndex = -1,
argsLength = arguments.length,
caches = getArray(),
indexOf = getIndexOf(),
trustIndexOf = indexOf === baseIndexOf,
seen = getArray();
while (++argsIndex < argsLength) {
var value = arguments[argsIndex];
if (isArray(value) || isArguments(value)) {
args.push(value);
caches.push(trustIndexOf && value.length >= largeArraySize &&
createCache(argsIndex ? args[argsIndex] : seen));
}
}
var array = args[0],
index = -1,
length = array ? array.length : 0,
result = [];
outer:
while (++index < length) {
var cache = caches[0];
value = array[index];
if ((cache ? cacheIndexOf(cache, value) : indexOf(seen, value)) < 0) {
argsIndex = argsLength;
(cache || seen).push(value);
while (--argsIndex) {
cache = caches[argsIndex];
if ((cache ? cacheIndexOf(cache, value) : indexOf(args[argsIndex], value)) < 0) {
continue outer;
}
}
result.push(value);
}
}
while (argsLength--) {
cache = caches[argsLength];
if (cache) {
releaseObject(cache);
}
}
releaseArray(caches);
releaseArray(seen);
return result;
}
function last(array, callback, thisArg) {
var n = 0,
length = array ? array.length : 0;
if (typeof callback != 'number' && callback != null) {
var index = length;
callback = lodash.createCallback(callback, thisArg, 3);
while (index-- && callback(array[index], index, array)) {
n++;
}
} else {
n = callback;
if (n == null || thisArg) {
return array ? array[length - 1] : undefined;
}
}
return slice(array, nativeMax(0, length - n));
}
function lastIndexOf(array, value, fromIndex) {
var index = array ? array.length : 0;
if (typeof fromIndex == 'number') {
index = (fromIndex < 0 ? nativeMax(0, index + fromIndex) : nativeMin(fromIndex, index - 1)) + 1;
}
while (index--) {
if (array[index] === value) {
return index;
}
}
return -1;
}
function pull(array) {
var args = arguments,
argsIndex = 0,
argsLength = args.length,
length = array ? array.length : 0;
while (++argsIndex < argsLength) {
var index = -1,
value = args[argsIndex];
while (++index < length) {
if (array[index] === value) {
splice.call(array, index--, 1);
length--;
}
}
}
return array;
}
function range(start, end, step) {
start = +start || 0;
step = typeof step == 'number' ? step : (+step || 1);
if (end == null) {
end = start;
start = 0;
}
var index = -1,
length = nativeMax(0, ceil((end - start) / (step || 1))),
result = Array(length);
while (++index < length) {
result[index] = start;
start += step;
}
return result;
}
function remove(array, callback, thisArg) {
var index = -1,
length = array ? array.length : 0,
result = [];
callback = lodash.createCallback(callback, thisArg, 3);
while (++index < length) {
var value = array[index];
if (callback(value, index, array)) {
result.push(value);
splice.call(array, index--, 1);
length--;
}
}
return result;
}
function rest(array, callback, thisArg) {
if (typeof callback != 'number' && callback != null) {
var n = 0,
index = -1,
length = array ? array.length : 0;
callback = lodash.createCallback(callback, thisArg, 3);
while (++index < length && callback(array[index], index, array)) {
n++;
}
} else {
n = (callback == null || thisArg) ? 1 : nativeMax(0, callback);
}
return slice(array, n);
}
function sortedIndex(array, value, callback, thisArg) {
var low = 0,
high = array ? array.length : low;
callback = callback ? lodash.createCallback(callback, thisArg, 1) : identity;
value = callback(value);
while (low < high) {
var mid = (low + high) >>> 1;
(callback(array[mid]) < value)
? low = mid + 1
: high = mid;
}
return low;
}
function union() {
return baseUniq(baseFlatten(arguments, true, true));
}
function uniq(array, isSorted, callback, thisArg) {
if (typeof isSorted != 'boolean' && isSorted != null) {
thisArg = callback;
callback = (typeof isSorted != 'function' && thisArg && thisArg[isSorted] === array) ? null : isSorted;
isSorted = false;
}
if (callback != null) {
callback = lodash.createCallback(callback, thisArg, 3);
}
return baseUniq(array, isSorted, callback);
}
function without(array) {
return baseDifference(array, slice(arguments, 1));
}
function xor() {
var index = -1,
length = arguments.length;
while (++index < length) {
var array = arguments[index];
if (isArray(array) || isArguments(array)) {
var result = result
? baseUniq(baseDifference(result, array).concat(baseDifference(array, result)))
: array;
}
}
return result || [];
}
function zip() {
var array = arguments.length > 1 ? arguments : arguments[0],
index = -1,
length = array ? max(pluck(array, 'length')) : 0,
result = Array(length < 0 ? 0 : length);
while (++index < length) {
result[index] = pluck(array, index);
}
return result;
}
function zipObject(keys, values) {
var index = -1,
length = keys ? keys.length : 0,
result = {};
if (!values && length && !isArray(keys[0])) {
values = [];
}
while (++index < length) {
var key = keys[index];
if (values) {
result[key] = values[index];
} else if (key) {
result[key[0]] = key[1];
}
}
return result;
}
function after(n, func) {
if (!isFunction(func)) {
throw new TypeError;
}
return function() {
if (--n < 1) {
return func.apply(this, arguments);
}
};
}
function bind(func, thisArg) {
return arguments.length > 2
? createWrapper(func, 17, slice(arguments, 2), null, thisArg)
: createWrapper(func, 1, null, null, thisArg);
}
function bindAll(object) {
var funcs = arguments.length > 1 ? baseFlatten(arguments, true, false, 1) : functions(object),
index = -1,
length = funcs.length;
while (++index < length) {
var key = funcs[index];
object[key] = createWrapper(object[key], 1, null, null, object);
}
return object;
}
function bindKey(object, key) {
return arguments.length > 2
? createWrapper(key, 19, slice(arguments, 2), null, object)
: createWrapper(key, 3, null, null, object);
}
function compose() {
var funcs = arguments,
length = funcs.length;
while (length--) {
if (!isFunction(funcs[length])) {
throw new TypeError;
}
}
return function() {
var args = arguments,
length = funcs.length;
while (length--) {
args = [funcs[length].apply(this, args)];
}
return args[0];
};
}
function curry(func, arity) {
arity = typeof arity == 'number' ? arity : (+arity || func.length);
return createWrapper(func, 4, null, null, null, arity);
}
function debounce(func, wait, options) {
var args,
maxTimeoutId,
result,
stamp,
thisArg,
timeoutId,
trailingCall,
lastCalled = 0,
maxWait = false,
trailing = true;
if (!isFunction(func)) {
throw new TypeError;
}
wait = nativeMax(0, wait) || 0;
if (options === true) {
var leading = true;
trailing = false;
} else if (isObject(options)) {
leading = options.leading;
maxWait = 'maxWait' in options && (nativeMax(wait, options.maxWait) || 0);
trailing = 'trailing' in options ? options.trailing : trailing;
}
var delayed = function() {
var remaining = wait - (now() - stamp);
if (remaining <= 0) {
if (maxTimeoutId) {
clearTimeout(maxTimeoutId);
}
var isCalled = trailingCall;
maxTimeoutId = timeoutId = trailingCall = undefined;
if (isCalled) {
lastCalled = now();
result = func.apply(thisArg, args);
if (!timeoutId && !maxTimeoutId) {
args = thisArg = null;
}
}
} else {
timeoutId = setTimeout(delayed, remaining);
}
};
var maxDelayed = function() {
if (timeoutId) {
clearTimeout(timeoutId);
}
maxTimeoutId = timeoutId = trailingCall = undefined;
if (trailing || (maxWait !== wait)) {
lastCalled = now();
result = func.apply(thisArg, args);
if (!timeoutId && !maxTimeoutId) {
args = thisArg = null;
}
}
};
return function() {
args = arguments;
stamp = now();
thisArg = this;
trailingCall = trailing && (timeoutId || !leading);
if (maxWait === false) {
var leadingCall = leading && !timeoutId;
} else {
if (!maxTimeoutId && !leading) {
lastCalled = stamp;
}
var remaining = maxWait - (stamp - lastCalled),
isCalled = remaining <= 0;
if (isCalled) {
if (maxTimeoutId) {
maxTimeoutId = clearTimeout(maxTimeoutId);
}
lastCalled = stamp;
result = func.apply(thisArg, args);
}
else if (!maxTimeoutId) {
maxTimeoutId = setTimeout(maxDelayed, remaining);
}
}
if (isCalled && timeoutId) {
timeoutId = clearTimeout(timeoutId);
}
else if (!timeoutId && wait !== maxWait) {
timeoutId = setTimeout(delayed, wait);
}
if (leadingCall) {
isCalled = true;
result = func.apply(thisArg, args);
}
if (isCalled && !timeoutId && !maxTimeoutId) {
args = thisArg = null;
}
return result;
};
}
function defer(func) {
if (!isFunction(func)) {
throw new TypeError;
}
var args = slice(arguments, 1);
return setTimeout(function() { func.apply(undefined, args); }, 1);
}
function delay(func, wait) {
if (!isFunction(func)) {
throw new TypeError;
}
var args = slice(arguments, 2);
return setTimeout(function() { func.apply(undefined, args); }, wait);
}
function memoize(func, resolver) {
if (!isFunction(func)) {
throw new TypeError;
}
var memoized = function() {
var cache = memoized.cache,
key = resolver ? resolver.apply(this, arguments) : keyPrefix + arguments[0];
return hasOwnProperty.call(cache, key)
? cache[key]
: (cache[key] = func.apply(this, arguments));
}
memoized.cache = {};
return memoized;
}
function once(func) {
var ran,
result;
if (!isFunction(func)) {
throw new TypeError;
}
return function() {
if (ran) {
return result;
}
ran = true;
result = func.apply(this, arguments);
func = null;
return result;
};
}
function partial(func) {
return createWrapper(func, 16, slice(arguments, 1));
}
function partialRight(func) {
return createWrapper(func, 32, null, slice(arguments, 1));
}
function throttle(func, wait, options) {
var leading = true,
trailing = true;
if (!isFunction(func)) {
throw new TypeError;
}
if (options === false) {
leading = false;
} else if (isObject(options)) {
leading = 'leading' in options ? options.leading : leading;
trailing = 'trailing' in options ? options.trailing : trailing;
}
debounceOptions.leading = leading;
debounceOptions.maxWait = wait;
debounceOptions.trailing = trailing;
return debounce(func, wait, debounceOptions);
}
function wrap(value, wrapper) {
return createWrapper(wrapper, 16, [value]);
}
function constant(value) {
return function() {
return value;
};
}
function createCallback(func, thisArg, argCount) {
var type = typeof func;
if (func == null || type == 'function') {
return baseCreateCallback(func, thisArg, argCount);
}
if (type != 'object') {
return property(func);
}
var props = keys(func),
key = props[0],
a = func[key];
if (props.length == 1 && a === a && !isObject(a)) {
return function(object) {
var b = object[key];
return a === b && (a !== 0 || (1 / a == 1 / b));
};
}
return function(object) {
var length = props.length,
result = false;
while (length--) {
if (!(result = baseIsEqual(object[props[length]], func[props[length]], null, true))) {
break;
}
}
return result;
};
}
function escape(string) {
return string == null ? '' : String(string).replace(reUnescapedHtml, escapeHtmlChar);
}
function identity(value) {
return value;
}
function mixin(object, source, options) {
var chain = true,
methodNames = source && functions(source);
if (!source || (!options && !methodNames.length)) {
if (options == null) {
options = source;
}
ctor = lodashWrapper;
source = object;
object = lodash;
methodNames = functions(source);
}
if (options === false) {
chain = false;
} else if (isObject(options) && 'chain' in options) {
chain = options.chain;
}
var ctor = object,
isFunc = isFunction(ctor);
forEach(methodNames, function(methodName) {
var func = object[methodName] = source[methodName];
if (isFunc) {
ctor.prototype[methodName] = function() {
var chainAll = this.__chain__,
value = this.__wrapped__,
args = [value];
push.apply(args, arguments);
var result = func.apply(object, args);
if (chain || chainAll) {
if (value === result && isObject(result)) {
return this;
}
result = new ctor(result);
result.__chain__ = chainAll;
}
return result;
};
}
});
}
function noConflict() {
context._ = oldDash;
return this;
}
function noop() {
}
var now = isNative(now = Date.now) && now || function() {
return new Date().getTime();
};
var parseInt = nativeParseInt(whitespace + '08') == 8 ? nativeParseInt : function(value, radix) {
return nativeParseInt(isString(value) ? value.replace(reLeadingSpacesAndZeros, '') : value, radix || 0);
};
function property(key) {
return function(object) {
return object[key];
};
}
function random(min, max, floating) {
var noMin = min == null,
noMax = max == null;
if (floating == null) {
if (typeof min == 'boolean' && noMax) {
floating = min;
min = 1;
}
else if (!noMax && typeof max == 'boolean') {
floating = max;
noMax = true;
}
}
if (noMin && noMax) {
max = 1;
}
min = +min || 0;
if (noMax) {
max = min;
min = 0;
} else {
max = +max || 0;
}
if (floating || min % 1 || max % 1) {
var rand = nativeRandom();
return nativeMin(min + (rand * (max - min + parseFloat('1e-' + ((rand +'').length - 1)))), max);
}
return baseRandom(min, max);
}
function result(object, key) {
if (object) {
var value = object[key];
return isFunction(value) ? object[key]() : value;
}
}
function template(text, data, options) {
var settings = lodash.templateSettings;
text = String(text || '');
options = defaults({}, options, settings);
var imports = defaults({}, options.imports, settings.imports),
importsKeys = keys(imports),
importsValues = values(imports);
var isEvaluating,
index = 0,
interpolate = options.interpolate || reNoMatch,
source = "__p += '";
var reDelimiters = RegExp(
(options.escape || reNoMatch).source + '|' +
interpolate.source + '|' +
(interpolate === reInterpolate ? reEsTemplate : reNoMatch).source + '|' +
(options.evaluate || reNoMatch).source + '|$'
, 'g');
text.replace(reDelimiters, function(match, escapeValue, interpolateValue, esTemplateValue, evaluateValue, offset) {
interpolateValue || (interpolateValue = esTemplateValue);
source += text.slice(index, offset).replace(reUnescapedString, escapeStringChar);
if (escapeValue) {
source += "' +\n__e(" + escapeValue + ") +\n'";
}
if (evaluateValue) {
isEvaluating = true;
source += "';\n" + evaluateValue + ";\n__p += '";
}
if (interpolateValue) {
source += "' +\n((__t = (" + interpolateValue + ")) == null ? '' : __t) +\n'";
}
index = offset + match.length;
return match;
});
source += "';\n";
var variable = options.variable,
hasVariable = variable;
if (!hasVariable) {
variable = 'obj';
source = 'with (' + variable + ') {\n' + source + '\n}\n';
}
source = (isEvaluating ? source.replace(reEmptyStringLeading, '') : source)
.replace(reEmptyStringMiddle, '$1')
.replace(reEmptyStringTrailing, '$1;');
source = 'function(' + variable + ') {\n' +
(hasVariable ? '' : variable + ' || (' + variable + ' = {});\n') +
"var __t, __p = '', __e = _.escape" +
(isEvaluating
? ', __j = Array.prototype.join;\n' +
"function print() { __p += __j.call(arguments, '') }\n"
: ';\n'
) +
source +
'return __p\n}';
var sourceURL = '\n';
try {
var result = Function(importsKeys, 'return ' + source + sourceURL).apply(undefined, importsValues);
} catch(e) {
e.source = source;
throw e;
}
if (data) {
return result(data);
}
result.source = source;
return result;
}
function times(n, callback, thisArg) {
n = (n = +n) > -1 ? n : 0;
var index = -1,
result = Array(n);
callback = baseCreateCallback(callback, thisArg, 1);
while (++index < n) {
result[index] = callback(index);
}
return result;
}
function unescape(string) {
return string == null ? '' : String(string).replace(reEscapedHtml, unescapeHtmlChar);
}
function uniqueId(prefix) {
var id = ++idCounter;
return String(prefix == null ? '' : prefix) + id;
}
function chain(value) {
value = new lodashWrapper(value);
value.__chain__ = true;
return value;
}
function tap(value, interceptor) {
interceptor(value);
return value;
}
function wrapperChain() {
this.__chain__ = true;
return this;
}
function wrapperToString() {
return String(this.__wrapped__);
}
function wrapperValueOf() {
return this.__wrapped__;
}
lodash.after = after;
lodash.assign = assign;
lodash.at = at;
lodash.bind = bind;
lodash.bindAll = bindAll;
lodash.bindKey = bindKey;
lodash.chain = chain;
lodash.compact = compact;
lodash.compose = compose;
lodash.constant = constant;
lodash.countBy = countBy;
lodash.create = create;
lodash.createCallback = createCallback;
lodash.curry = curry;
lodash.debounce = debounce;
lodash.defaults = defaults;
lodash.defer = defer;
lodash.delay = delay;
lodash.difference = difference;
lodash.filter = filter;
lodash.flatten = flatten;
lodash.forEach = forEach;
lodash.forEachRight = forEachRight;
lodash.forIn = forIn;
lodash.forInRight = forInRight;
lodash.forOwn = forOwn;
lodash.forOwnRight = forOwnRight;
lodash.functions = functions;
lodash.groupBy = groupBy;
lodash.indexBy = indexBy;
lodash.initial = initial;
lodash.intersection = intersection;
lodash.invert = invert;
lodash.invoke = invoke;
lodash.keys = keys;
lodash.map = map;
lodash.mapValues = mapValues;
lodash.max = max;
lodash.memoize = memoize;
lodash.merge = merge;
lodash.min = min;
lodash.omit = omit;
lodash.once = once;
lodash.pairs = pairs;
lodash.partial = partial;
lodash.partialRight = partialRight;
lodash.pick = pick;
lodash.pluck = pluck;
lodash.property = property;
lodash.pull = pull;
lodash.range = range;
lodash.reject = reject;
lodash.remove = remove;
lodash.rest = rest;
lodash.shuffle = shuffle;
lodash.sortBy = sortBy;
lodash.tap = tap;
lodash.throttle = throttle;
lodash.times = times;
lodash.toArray = toArray;
lodash.transform = transform;
lodash.union = union;
lodash.uniq = uniq;
lodash.values = values;
lodash.where = where;
lodash.without = without;
lodash.wrap = wrap;
lodash.xor = xor;
lodash.zip = zip;
lodash.zipObject = zipObject;
lodash.collect = map;
lodash.drop = rest;
lodash.each = forEach;
lodash.eachRight = forEachRight;
lodash.extend = assign;
lodash.methods = functions;
lodash.object = zipObject;
lodash.select = filter;
lodash.tail = rest;
lodash.unique = uniq;
lodash.unzip = zip;
mixin(lodash);
lodash.clone = clone;
lodash.cloneDeep = cloneDeep;
lodash.contains = contains;
lodash.escape = escape;
lodash.every = every;
lodash.find = find;
lodash.findIndex = findIndex;
lodash.findKey = findKey;
lodash.findLast = findLast;
lodash.findLastIndex = findLastIndex;
lodash.findLastKey = findLastKey;
lodash.has = has;
lodash.identity = identity;
lodash.indexOf = indexOf;
lodash.isArguments = isArguments;
lodash.isArray = isArray;
lodash.isBoolean = isBoolean;
lodash.isDate = isDate;
lodash.isElement = isElement;
lodash.isEmpty = isEmpty;
lodash.isEqual = isEqual;
lodash.isFinite = isFinite;
lodash.isFunction = isFunction;
lodash.isNaN = isNaN;
lodash.isNull = isNull;
lodash.isNumber = isNumber;
lodash.isObject = isObject;
lodash.isPlainObject = isPlainObject;
lodash.isRegExp = isRegExp;
lodash.isString = isString;
lodash.isUndefined = isUndefined;
lodash.lastIndexOf = lastIndexOf;
lodash.mixin = mixin;
lodash.noConflict = noConflict;
lodash.noop = noop;
lodash.now = now;
lodash.parseInt = parseInt;
lodash.random = random;
lodash.reduce = reduce;
lodash.reduceRight = reduceRight;
lodash.result = result;
lodash.runInContext = runInContext;
lodash.size = size;
lodash.some = some;
lodash.sortedIndex = sortedIndex;
lodash.template = template;
lodash.unescape = unescape;
lodash.uniqueId = uniqueId;
lodash.all = every;
lodash.any = some;
lodash.detect = find;
lodash.findWhere = find;
lodash.foldl = reduce;
lodash.foldr = reduceRight;
lodash.include = contains;
lodash.inject = reduce;
mixin(function() {
var source = {}
forOwn(lodash, function(func, methodName) {
if (!lodash.prototype[methodName]) {
source[methodName] = func;
}
});
return source;
}(), false);
lodash.first = first;
lodash.last = last;
lodash.sample = sample;
lodash.take = first;
lodash.head = first;
forOwn(lodash, function(func, methodName) {
var callbackable = methodName !== 'sample';
if (!lodash.prototype[methodName]) {
lodash.prototype[methodName]= function(n, guard) {
var chainAll = this.__chain__,
result = func(this.__wrapped__, n, guard);
return !chainAll && (n == null || (guard && !(callbackable && typeof n == 'function')))
? result
: new lodashWrapper(result, chainAll);
};
}
});
lodash.VERSION = '2.4.1';
lodash.prototype.chain = wrapperChain;
lodash.prototype.toString = wrapperToString;
lodash.prototype.value = wrapperValueOf;
lodash.prototype.valueOf = wrapperValueOf;
baseEach(['join', 'pop', 'shift'], function(methodName) {
var func = arrayRef[methodName];
lodash.prototype[methodName] = function() {
var chainAll = this.__chain__,
result = func.apply(this.__wrapped__, arguments);
return chainAll
? new lodashWrapper(result, chainAll)
: result;
};
});
baseEach(['push', 'reverse', 'sort', 'unshift'], function(methodName) {
var func = arrayRef[methodName];
lodash.prototype[methodName] = function() {
func.apply(this.__wrapped__, arguments);
return this;
};
});
baseEach(['concat', 'slice', 'splice'], function(methodName) {
var func = arrayRef[methodName];
lodash.prototype[methodName] = function() {
return new lodashWrapper(func.apply(this.__wrapped__, arguments), this.__chain__);
};
});
if (!support.spliceObjects) {
baseEach(['pop', 'shift', 'splice'], function(methodName) {
var func = arrayRef[methodName],
isSplice = methodName == 'splice';
lodash.prototype[methodName] = function() {
var chainAll = this.__chain__,
value = this.__wrapped__,
result = func.apply(value, arguments);
if (value.length === 0) {
delete value[0];
}
return (chainAll || isSplice)
? new lodashWrapper(result, chainAll)
: result;
};
});
}
return lodash;
}
var _ = runInContext();
if (typeof define == 'function' && typeof define.amd == 'object' && define.amd) {
root._ = _;
define(function() {
return _;
});
}
else if (freeExports && freeModule) {
if (moduleExports) {
(freeModule.exports = _)._ = _;
}
else {
freeExports._ = _;
}
}
else {
root._ = _;
}
}.call(this));
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{}],3:[function(require,module,exports){
var R_CHROME, R_MOZILLA, R_MSIE, R_OPERA, R_WEBKIT, UA, browser, name, number, version, _ref;
UA = window.navigator.userAgent.toLowerCase();
R_CHROME = /(chrome)[ \/]([\w.]+)/;
R_WEBKIT = /(webkit)[ \/]([\w.]+)/;
R_OPERA = /(opera)(?:.*version|)[ \/]([\w.]+)/;
R_MSIE = /(msie) ([\w.]+)/;
R_MOZILLA = /(mozilla)(?:.*? rv:([\w.]+)|)/;
_ref = R_CHROME.exec(UA) || R_WEBKIT.exec(UA) || R_OPERA.exec(UA) || R_MSIE.exec(UA) || UA.indexOf("compatible") < 0 && R_MOZILLA.exec(UA) || [], _ref[0], name = _ref[1], version = _ref[2];
browser = {};
if (name) {
browser[name] = true;
browser.version = version;
number = parseInt(browser.version, 10);
if (!isNaN(number)) {
browser.versionNumber = number;
}
}
if (browser.chrome) {
browser.webkit = true;
} else if (browser.webkit) {
browser.safari = true;
}
module.exports = browser;
},{}],4:[function(require,module,exports){
var PI, PI_2, abs, asin, cos, factory, pow, round, roundSmall, sin, sqrt;
PI = Math.PI, abs = Math.abs, pow = Math.pow, sqrt = Math.sqrt, sin = Math.sin, cos = Math.cos, asin = Math.asin, round = Math.round;
PI_2 = PI / 2;
roundSmall = function(val) {
if (val >= 1e-6) {
return val;
}
return round(val * 1000000) / 1000000;
};
factory = {
linear: function() {
return function(x, t, b, c, d) {
return c * t / d + b;
};
},
easeInBack: function(s) {
s = s || 1.70158;
return function(x, t, b, c, d) {
return c * (t /= d) * t * ((s + 1) * t - s) + b;
};
},
easeInOutBack: function(s) {
s = s || 1.70158;
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return c / 2 * (t * t * (((s * 1.525) + 1) * t - s * 1.525)) + b;
}
return c / 2 * ((t -= 2) * t * (((s * 1.525) + 1) * t + s * 1.525) + 2) + b;
};
},
easeOutBack: function(s) {
s = s || 1.70158;
return function(x, t, b, c, d) {
return c * ((t = t / d - 1) * t * ((s + 1) * t + s) + 1) + b;
};
},
easeOutInBack: function(s) {
s = s || 1.70158;
return function(x, t, b, c, d) {
if (t < d / 2) {
return (c / 2) * ((t = (t * 2) / d - 1) * t * ((s + 1) * t + s) + 1) + b;
}
return (c / 2) * (t = (t * 2 - d) / d) * t * ((s + 1) * t - s) + (b + c / 2);
};
},
easeInBounce: function() {
return function(x, t, b, c, d) {
if ((t = (d - t) / d) < 0.36363636363636365) {
return c - (c * (7.5625 * t * t)) + b;
}
if (t < 0.7272727272727273) {
return c - (c * (7.5625 * (t -= 0.5454545454545454) * t + 0.75)) + b;
}
if (t < 0.9090909090909091) {
return c - (c * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375)) + b;
}
return c - (c * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375)) + b;
};
},
easeInOutBounce: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
if ((t = (d - t * 2) / d) < 0.36363636363636365) {
return (c - (c * (7.5625 * t * t))) * 0.5 + b;
}
if (t < 0.7272727272727273) {
return (c - (c * (7.5625 * (t -= 0.5454545454545454) * t + 0.75))) * 0.5 + b;
}
if (t < 0.9090909090909091) {
return (c - (c * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375))) * 0.5 + b;
}
return (c - (c * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375))) * 0.5 + b;
} else {
if ((t = (t * 2 - d) / d) < 0.36363636363636365) {
return (c * (7.5625 * t * t)) * 0.5 + c * 0.5 + b;
}
if (t < 0.7272727272727273) {
return (c * (7.5625 * (t -= 0.5454545454545454) * t + 0.75)) * 0.5 + c * 0.5 + b;
}
if (t < 0.9090909090909091) {
return (c * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375)) * 0.5 + c * 0.5 + b;
}
return (c * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375)) * 0.5 + c * 0.5 + b;
}
};
},
easeOutBounce: function() {
return function(x, t, b, c, d) {
if ((t /= d) < 0.36363636363636365) {
return c * (7.5625 * t * t) + b;
}
if (t < 0.7272727272727273) {
return c * (7.5625 * (t -= 0.5454545454545454) * t + 0.75) + b;
}
if (t < 0.9090909090909091) {
return c * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375) + b;
}
return c * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375) + b;
};
},
easeOutInBounce: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
if ((t = (t * 2) / d) < 0.36363636363636365) {
return (c / 2) * (7.5625 * t * t) + b;
}
if (t < 0.7272727272727273) {
return (c / 2) * (7.5625 * (t -= 0.5454545454545454) * t + 0.75) + b;
}
if (t < 0.9090909090909091) {
return (c / 2) * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375) + b;
}
return (c / 2) * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375) + b;
} else {
if ((t = (d - (t * 2 - d)) / d) < 0.36363636363636365) {
return (c / 2) - ((c / 2) * (7.5625 * t * t)) + (b + c / 2);
}
if (t < 0.7272727272727273) {
return (c / 2) - ((c / 2) * (7.5625 * (t -= 0.5454545454545454) * t + 0.75)) + (b + c / 2);
}
if (t < 0.9090909090909091) {
return (c / 2) - ((c / 2) * (7.5625 * (t -= 0.8181818181818182) * t + 0.9375)) + (b + c / 2);
}
return (c / 2) - ((c / 2) * (7.5625 * (t -= 0.9545454545454546) * t + 0.984375)) + (b + c / 2);
}
};
},
easeInCirc: function() {
return function(x, t, b, c, d) {
return -c * (sqrt(1 - (t /= d) * t) - 1) + b;
};
},
easeInOutCirc: function() {
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return -c / 2 * (sqrt(1 - t * t) - 1) + b;
}
return c / 2 * (sqrt(1 - (t -= 2) * t) + 1) + b;
};
},
easeOutCirc: function() {
return function(x, t, b, c, d) {
return c * sqrt(1 - (t = t / d - 1) * t) + b;
};
},
easeOutInCirc: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return (c / 2) * sqrt(1 - (t = (t * 2) / d - 1) * t) + b;
}
return -(c / 2) * (sqrt(1 - (t = (t * 2 - d) / d) * t) - 1) + (b + c / 2);
};
},
easeInCubic: function() {
return function(x, t, b, c, d) {
return c * (t /= d) * t * t + b;
};
},
easeInOutCubic: function() {
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return c / 2 * t * t * t + b;
} else {
return c / 2 * ((t -= 2) * t * t + 2) + b;
}
};
},
easeOutCubic: function() {
return function(x, t, b, c, d) {
return c * ((t = t / d - 1) * t * t + 1) + b;
};
},
easeOutInCubic: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return c / 2 * ((t = t * 2 / d - 1) * t * t + 1) + b;
} else {
return c / 2 * (t = (t * 2 - d) / d) * t * t + b + c / 2;
}
};
},
easeInElastic: function(a, p) {
a = a || 0;
p = p || 0;
return function(x, t, b, c, d) {
var s;
s = void 0;
if (t === 0) {
return b;
}
if ((t /= d) === 1) {
return b + c;
}
if (!p) {
p = d * 0.3;
}
if (!a || a < abs(c)) {
a = c;
s = p / 4;
} else {
s = p / (2 * PI) * asin(c / a);
}
return -(a * pow(2, 10 * (t -= 1)) * sin((t * d - s) * (2 * PI) / p)) + b;
};
},
easeInOutElastic: function(a, p) {
a = a || 0;
p = p || 0;
return function(x, t, b, c, d) {
var s;
s = void 0;
if (t === 0) {
return b;
}
if ((t /= d / 2) === 2) {
return b + c;
}
if (!p) {
p = d * (0.3 * 1.5);
}
if (!a || a < abs(c)) {
a = c;
s = p / 4;
} else {
s = p / (2 * PI) * asin(c / a);
}
if (t < 1) {
return -0.5 * (a * pow(2, 10 * (t -= 1)) * sin((t * d - s) * (2 * PI) / p)) + b;
}
return a * pow(2, -10 * (t -= 1)) * sin((t * d - s) * (2 * PI) / p) * 0.5 + c + b;
};
},
easeOutElastic: function(a, p) {
a = a || 0;
p = p || 0;
return function(x, t, b, c, d) {
var s;
s = void 0;
if (t === 0) {
return b;
}
if ((t /= d) === 1) {
return b + c;
}
if (!p) {
p = d * 0.3;
}
if (!a || a < abs(c)) {
a = c;
s = p / 4;
} else {
s = p / (2 * PI) * asin(c / a);
}
return a * pow(2, -10 * t) * sin((t * d - s) * (2 * PI) / p) + c + b;
};
},
easeOutInElastic: function(a, p) {
a = a || 0;
p = p || 0;
return function(x, t, b, c, d) {
var s;
s = void 0;
c /= 2;
if (t < d / 2) {
if ((t *= 2) === 0) {
return b;
}
if ((t /= d) === 1) {
return b + c;
}
if (!p) {
p = d * 0.3;
}
if (!a || a < abs(c)) {
a = c;
s = p / 4;
} else {
s = p / (2 * PI) * asin(c / a);
}
return a * pow(2, -10 * t) * sin((t * d - s) * (2 * PI) / p) + c + b;
} else {
if ((t = t * 2 - d) === 0) {
return b + c;
}
if ((t /= d) === 1) {
return (b + c) + c;
}
if (!p) {
p = d * 0.3;
}
if (!a || a < abs(c)) {
a = c;
s = p / 4;
} else {
s = p / (2 * PI) * asin(c / a);
}
return -(a * pow(2, 10 * (t -= 1)) * sin((t * d - s) * (2 * PI) / p)) + (b + c);
}
};
},
easeInExpo: function() {
return function(x, t, b, c, d) {
if (t === 0) {
return b;
} else {
return c * pow(2, 10 * (t / d - 1)) + b;
}
};
},
easeInOutExpo: function() {
return function(x, t, b, c, d) {
if (t === 0) {
return b;
}
if (t === d) {
return b + c;
}
if ((t /= d / 2) < 1) {
return c / 2 * pow(2, 10 * (t - 1)) + b;
}
return c / 2 * (2 - pow(2, -10 * --t)) + b;
};
},
easeOutExpo: function() {
return function(x, t, b, c, d) {
if (t === d) {
return b + c;
}
return c * (1 - pow(2, -10 * t / d)) + b;
};
},
easeOutInExpo: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return (t * 2 === d ? b + c / 2 : c / 2 * (1 - pow(2, -10 * t * 2 / d)) + b);
}
if ((t * 2 - d) === 0) {
return b + c / 2;
} else {
return c / 2 * pow(2, 10 * ((t * 2 - d) / d - 1)) + b + c / 2;
}
};
},
easeInQuad: function() {
return function(x, t, b, c, d) {
return c * (t /= d) * t + b;
};
},
easeInOutQuad: function() {
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return c / 2 * t * t + b;
}
return -c / 2 * ((--t) * (t - 2) - 1) + b;
};
},
easeOutQuad: function() {
return function(x, t, b, c, d) {
return -c * (t /= d) * (t - 2) + b;
};
},
easeOutInQuad: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return -(c / 2) * (t = t * 2 / d) * (t - 2) + b;
}
return (c / 2) * (t = (t * 2 - d) / d) * t + (b + c / 2);
};
},
easeInQuart: function() {
return function(x, t, b, c, d) {
return c * (t /= d) * t * t * t + b;
};
},
easeInOutQuart: function() {
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return c / 2 * t * t * t * t + b;
}
return -c / 2 * ((t -= 2) * t * t * t - 2) + b;
};
},
easeOutQuart: function() {
return function(x, t, b, c, d) {
return -c * ((t = t / d - 1) * t * t * t - 1) + b;
};
},
easeOutInQuart: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return -(c / 2) * ((t = (t * 2) / d - 1) * t * t * t - 1) + b;
}
return (c / 2) * (t = (t * 2 - d) / d) * t * t * t + (b + c / 2);
};
},
easeInQuint: function() {
return function(x, t, b, c, d) {
return c * (t /= d) * t * t * t * t + b;
};
},
easeInOutQuint: function() {
return function(x, t, b, c, d) {
if ((t /= d / 2) < 1) {
return c / 2 * t * t * t * t * t + b;
}
return c / 2 * ((t -= 2) * t * t * t * t + 2) + b;
};
},
easeOutQuint: function() {
return function(x, t, b, c, d) {
return c * ((t = t / d - 1) * t * t * t * t + 1) + b;
};
},
easeOutInQuint: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return (c / 2) * ((t = (t * 2) / d - 1) * t * t * t * t + 1) + b;
}
return (c / 2) * (t = (t * 2 - d) / d) * t * t * t * t + (b + c / 2);
};
},
easeInSine: function() {
return function(x, t, b, c, d) {
return -c * cos(t / d * PI_2) + c + b;
};
},
easeInOutSine: function() {
return function(x, t, b, c, d) {
return -c / 2 * (cos(PI * t / d) - 1) + b;
};
},
easeOutSine: function() {
return function(x, t, b, c, d) {
return c * sin(t / d * PI_2) + b;
};
},
easeOutInSine: function() {
return function(x, t, b, c, d) {
if (t < d / 2) {
return (c / 2) * sin((t * 2) / d * PI_2) + b;
}
return -(c / 2) * cos((t * 2 - d) / d * PI_2) + (c / 2) + (b + c / 2);
};
}
};
module.exports = {
factory: factory,
jquerize: function($) {
var _ref;
if ((_ref = $.jquerized) != null ? _ref['easing'] : void 0) {
return;
}
$.extend($.easing, (function() {
var ease, easing, func, name, _fn;
easing = {};
_fn = function(ease) {
return easing[name] = function() {
return roundSmall(ease.apply(this, arguments));
};
};
for (name in factory) {
func = factory[name];
ease = func();
_fn(ease);
}
easing.ease = easing.easeOutQuad;
return easing;
})());
if ($.jquerized == null) {
$.jquerized = {};
}
return $.jquerized['easing'] = true;
}
};
},{}],5:[function(require,module,exports){
var OS, R_ANDROID, R_I_PAD, R_I_PHONE, R_I_POD, R_LINUX, R_MAC, R_WINDOWS;
R_I_PHONE = /\((iphone).*?os ([\d_]+).*?\)/;
R_I_POD = /\((ipod).*?os ([\d_]+).*?\)/;
R_I_PAD = /\((ipad).*?os ([\d_]+).*?\)/;
R_ANDROID = /\(.*?(android) ([\d\.]+).*?\)/;
R_MAC = /\(.*?(mac) os .*?([\d_\.]+).*?\)/;
R_LINUX = /\(.*?(linux).*\)/;
R_WINDOWS = /\(.*?(windows).*?([\d_\.]+).*?\)/;
module.exports = OS = (function() {
OS.create = function(ua) {
if (this.cache == null) {
this.cache = {};
}
if (this.cache[ua] != null) {
return this.cache[ua];
} else {
return this.cache[ua] = new OS(ua);
}
};
function OS(ua) {
var name, number, version, _ref;
if (ua == null) {
ua = window.navigator.userAgent;
}
if (!(this instanceof OS)) {
return new OS(ua);
}
ua = ua.toLowerCase();
_ref = R_I_PHONE.exec(ua) || R_I_POD.exec(ua) || R_I_PAD.exec(ua) || R_ANDROID.exec(ua) || R_MAC.exec(ua) || R_WINDOWS.exec(ua) || R_LINUX.exec(ua) || [], _ref[0], name = _ref[1], version = _ref[2];
if (name != null) {
this[name] = true;
this.version = version.split('_').join('.');
}
if (this.iphone || this.ipod || this.ipad) {
this.ios = true;
}
if (this.ios || this.android) {
this.mobile = true;
}
if (this.version != null) {
number = parseFloat(this.version);
if (!isNaN(number)) {
this.versionNumber = number;
}
}
}
OS.prototype.jquerize = function(jQuery) {
return jQuery.os = this;
};
return OS;
})();
},{}],6:[function(require,module,exports){
var QueryString, assign, isArray, _ref;
_ref = require("./../../lodash/dist/lodash.compat.js"), isArray = _ref.isArray, assign = _ref.assign;
module.exports = QueryString = (function() {
function QueryString() {}
QueryString.stringify = function(obj, sep, eq) {
var key, queries, v, val, _i, _len;
if (sep == null) {
sep = '&';
}
if (eq == null) {
eq = '=';
}
queries = [];
for (key in obj) {
val = obj[key];
if (isArray(val)) {
for (_i = 0, _len = val.length; _i < _len; _i++) {
v = val[_i];
queries.push("" + key + eq + (encodeURIComponent(v != null ? v : '')));
}
} else {
queries.push("" + key + eq + (encodeURIComponent(val != null ? val : '')));
}
}
return queries.join(sep);
};
QueryString.parse = function(str, sep, eq, opts) {
var i, key, kv, maxKeys, obj, tmp, val, _i, _len, _ref1, _ref2;
if (sep == null) {
sep = '&';
}
if (eq == null) {
eq = '=';
}
if (opts == null) {
opts = {};
}
opts = assign({
maxKeys: 1000
}, opts);
maxKeys = opts.maxKeys;
obj = {};
_ref1 = str.split(sep);
for (i = _i = 0, _len = _ref1.length; _i < _len; i = ++_i) {
kv = _ref1[i];
if (!(maxKeys === 0 || i < maxKeys)) {
continue;
}
_ref2 = kv.split(eq), key = _ref2[0], val = _ref2[1];
val = decodeURIComponent(val);
if (obj[key] != null) {
if (isArray(obj[key])) {
obj[key].push(val);
} else {
tmp = obj[key];
obj[key] = [tmp, val];
}
} else {
obj[key] = val;
}
}
return obj;
};
return QueryString;
})();
},{"./../../lodash/dist/lodash.compat.js":2}],7:[function(require,module,exports){
(function (global){
var $document, $window, View, jQuery, template,
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
jQuery = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
template = require("./../../lodash/dist/lodash.compat.js").template;
$window = jQuery(window);
$document = jQuery(window.document);
jQuery.fn.emit = jQuery.fn.trigger;
jQuery.fn.once = jQuery.fn.one;
module.exports = View = (function(_super) {
__extends(View, _super);
View.$window = $window;
View.$document = $document;
View.template = null;
View.prototype.selector = null;
function View(arg0) {
var $el, context, data, prop, selector, val, _base;
if (this.constructor.template != null) {
if ((_base = this.constructor).templateFunc == null) {
_base.templateFunc = template(this.constructor.template);
}
$el = View.__super__.constructor.call(this, jQuery.parseHTML(this.constructor.templateFunc((data = arg0))));
} else if (this.selector != null) {
$el = View.__super__.constructor.call(this, this.selector, (context = arg0));
} else {
$el = View.__super__.constructor.call(this, (selector = arg0) || '<div>');
}
for (prop in $el) {
val = $el[prop];
if ($el.hasOwnProperty(prop)) {
this[prop] = val;
}
}
this.data('view', this);
}
View.prototype.$ = function() {
return jQuery.fn.find.apply(this, arguments);
};
View.prototype.pushStack = function(elems) {
var ret;
ret = jQuery.merge(jQuery(), elems);
ret.prevObject = this;
ret.context = this.context;
return ret;
};
View.prototype.end = function() {
var _ref;
return (_ref = this.prevObject) != null ? _ref : jQuery(null);
};
return View;
})(jQuery);
jQuery.fn.view = function() {
return this.data('view');
};
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../lodash/dist/lodash.compat.js":2}],8:[function(require,module,exports){
(function (global){
var $, AdjustFontSize, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = AdjustFontSize = (function(_super) {
__extends(AdjustFontSize, _super);
AdjustFontSize.prototype.sizeTable = {
"h2": "|	|24|22|20|18|16|14|12|\n|599 |	|	|	|	|15|17|20|\n|640 |21|23|26|29|32|	|	|\n|960 |34|37|41|46|52|	|	|\n|1280|47|51|56|63|72|	|	|\n|1600|60|65|71|80|92|	|	|",
"h3": "|	|20|18|16|14|\n|599 |	|	|	|20|\n|640 |14|16|18|20|\n|960 |30|33|38|43|\n|1280|46|50|58|66|\n|1600|62|67|78|89|"
};
AdjustFontSize.prototype.selector = 'body';
AdjustFontSize.prototype.h2Selector = 'header.local h1, header.local h2';
AdjustFontSize.prototype.h3Selector = 'h2.js-adjustFontSize, h3.js-adjustFontSize';
function AdjustFontSize() {
this.onWindowResized = __bind(this.onWindowResized, this);
AdjustFontSize.__super__.constructor.apply(this, arguments);
this.parseSizeTable();
this.article = this.$('article');
this.h2 = this.$(this.h2Selector).filter(function(i, el) {
return !$(el).hasClass('js-notAdjustFontSize');
});
this.h3 = this.$(this.h3Selector);
this.h2.add(this.h3).each(function(_arg, el) {
var $el, $icon, byte, i, iconLen, text, _i, _ref;
_arg;
$el = $(el);
$icon = $el.find('.icon');
iconLen = $icon.length;
text = $el.text().replace(/\n/g, '');
byte = iconLen * 1.5;
for (i = _i = 0, _ref = text.length; 0 <= _ref ? _i < _ref : _i > _ref; i = 0 <= _ref ? ++_i : --_i) {
if (3 < escape(text.charAt(i)).length) {
byte += 1;
} else {
byte += .5;
}
}
return $el.data('charLength', Math.ceil(byte));
});
this.onWindowResized();
this.constructor.$window.on('load, resize', this.onWindowResized);
}
AdjustFontSize.prototype.parseSizeTable = function() {
var csv, i, j, row, rows, type, value, values, _i, _j, _len, _len1, _ref, _results;
_ref = this.sizeTable;
_results = [];
for (type in _ref) {
csv = _ref[type];
rows = csv.split(/\r?\n/);
for (i = _i = 0, _len = rows.length; _i < _len; i = ++_i) {
row = rows[i];
values = row.split("|");
values.shift();
values.pop();
for (j = _j = 0, _len1 = values.length; _j < _len1; j = ++_j) {
value = values[j];
values[j] = parseFloat(value);
}
rows[i] = values;
}
_results.push(this.sizeTable[type] = rows);
}
return _results;
};
AdjustFontSize.prototype.onWindowResized = function() {
var articleWidth;
articleWidth = this.article.width();
this.h2.each((function(_this) {
return function(_arg, h2) {
var $h2, fontSize;
_arg;
$h2 = $(h2);
fontSize = _this.calculateFontSize('h2', articleWidth, $h2.data('charLength'));
return $h2.css({
'font-size': fontSize
});
};
})(this));
return this.h3.each((function(_this) {
return function(_arg, h3) {
var $h3, fontSize;
_arg;
$h3 = $(h3);
fontSize = _this.calculateFontSize('h3', articleWidth, $h3.data('charLength'));
return $h3.css({
'font-size': fontSize
});
};
})(this));
};
AdjustFontSize.prototype.calculateFontSize = function(type, articleWidth, charLength) {
var fontSize, i, iCol, iRow, j, row, rows, _i, _j, _ref, _ref1;
rows = this.sizeTable[type];
for (i = _i = 1, _ref = rows.length; _i < _ref; i = _i += 1) {
row = rows[i];
iRow = i;
if (articleWidth <= row[0]) {
break;
}
}
for (j = _j = 1, _ref1 = row.length; _j < _ref1; j = _j += 1) {
if (isNaN(row[j])) {
continue;
}
iCol = j;
if (charLength <= row[j]) {
break;
}
}
fontSize = rows[0][iCol];
return fontSize;
};
return AdjustFontSize;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/views/view":7}],9:[function(require,module,exports){
(function (global){
var $, Carousel, Flipsnap, View, ceil, max, msie, parse, versionNumber, _ref,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
parse = require("./../../bower_components/pencil/models/query-string").parse;
_ref = require("./../../bower_components/pencil/models/browser"), msie = _ref.msie, versionNumber = _ref.versionNumber;
Flipsnap = (typeof window !== "undefined" ? window.Flipsnap : typeof global !== "undefined" ? global.Flipsnap : null);
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
ceil = Math.ceil, max = Math.max;
module.exports = Carousel = (function(_super) {
__extends(Carousel, _super);
Carousel.prototype.selectorViewport = '.js-carouselViewport';
Carousel.prototype.selectorContent = '.js-carouselContent';
Carousel.prototype.selectorThumbnail = '.js-carouselThumbnail';
Carousel.prototype.selectorController = '.js-carouselController';
Carousel.prototype.selectorPrevButton = '.js-carouselPrevButton';
Carousel.prototype.selectorNextButton = '.js-carouselNextButton';
function Carousel() {
this.onMoved = __bind(this.onMoved, this);
this.next = __bind(this.next, this);
this.prev = __bind(this.prev, this);
this.onWindowResized = __bind(this.onWindowResized, this);
var el, options;
Carousel.__super__.constructor.apply(this, arguments);
this.$viewport = this.$(this.selectorViewport);
this.$content = this.$(this.selectorContent);
this.$thumbnail = this.$(this.selectorThumbnail);
this.children = (function() {
var _i, _len, _ref1, _results;
_ref1 = this.$content.children();
_results = [];
for (_i = 0, _len = _ref1.length; _i < _len; _i++) {
el = _ref1[_i];
_results.push($(el));
}
return _results;
}).call(this);
this.$controller = this.$(this.selectorController);
this.$prevButton = this.$(this.selectorPrevButton);
this.$nextButton = this.$(this.selectorNextButton);
options = parse(this.attr('data-carousel') || '');
this.isFullWidth = options['fullWidth'] === 'true';
this.isAdjustControllerWithThumbnail = options['adjustControllerWithThumbnail'] === 'true';
this.length = options['length'] != null ? parseInt(options['length'], 10) : 3;
this.isPoorBrowser = msie && versionNumber < 9;
if (!this.isPoorBrowser) {
this.flipsnap = Flipsnap(this.$content[0], {
disable3d: true
});
this.$content.on('fspointmove', this.onMoved);
}
this.onWindowResized();
this.constructor.$window.on('load resize', this.onWindowResized);
this.$prevButton.on('click', this.prev);
this.$nextButton.on('click', this.next);
}
Carousel.prototype.onWindowResized = function(e) {
var $child, childWidth, height, pad, prop, width, _i, _j, _len, _len1, _ref1, _ref2;
if (this.isFullWidth) {
pad = 0;
_ref1 = ['margin-left', 'margin-right', 'padding-left', 'padding-right'];
for (_i = 0, _len = _ref1.length; _i < _len; _i++) {
prop = _ref1[_i];
pad += parseFloat(this.$viewport.css(prop));
}
width = this.constructor.$window.width() - pad;
this.$viewport.width(width);
} else {
width = this.$viewport.width();
}
childWidth = ceil(width / this.length);
height = 0;
_ref2 = this.children;
for (_j = 0, _len1 = _ref2.length; _j < _len1; _j++) {
$child = _ref2[_j];
$child.width(childWidth);
height = max(height, $child.height());
}
this.$viewport.css({
width: width,
height: height
});
this.$content.width(childWidth * this.children.length);
if (this.isAdjustControllerWithThumbnail) {
this.$prevButton.height(this.$thumbnail.height());
this.$nextButton.height(this.$thumbnail.height());
}
if (!this.isPoorBrowser) {
this.flipsnap.refresh();
this.flipsnap._maxPoint -= this.length - 1;
return this.updateController();
}
};
Carousel.prototype.prev = function(e) {
if (!this.isPoorBrowser) {
return this.flipsnap.toPrev();
}
};
Carousel.prototype.next = function(e) {
if (!this.isPoorBrowser) {
return this.flipsnap.toNext();
}
};
Carousel.prototype.onMoved = function(e) {
return this.updateController();
};
Carousel.prototype.updateController = function() {
if (this.flipsnap.hasPrev()) {
this.$prevButton.show();
} else {
this.$prevButton.hide();
}
if (this.flipsnap.hasNext()) {
return this.$nextButton.show();
} else {
return this.$nextButton.hide();
}
};
return Carousel;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/models/browser":3,"./../../bower_components/pencil/models/query-string":6,"./../../bower_components/pencil/views/view":7}],10:[function(require,module,exports){
(function (global){
var $, ColorBox, View,
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = ColorBox = (function(_super) {
__extends(ColorBox, _super);
ColorBox.prototype.selector = 'body';
ColorBox.prototype.selectorColorBox = '.js-colorBox';
function ColorBox() {
ColorBox.__super__.constructor.apply(this, arguments);
this.$(this.selectorColorBox).each(function(_arg, el) {
var $button;
_arg;
$button = $(el);
return $button.colorbox({
rel: $button.attr('data-colorBoxGroup'),
current: false
});
});
this.constructor.$document.on('click', '#colorbox .js-colorBoxCloseButton', function() {
return $.colorbox.close();
});
}
return ColorBox;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/views/view":7}],11:[function(require,module,exports){
var Expandable, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
module.exports = Expandable = (function(_super) {
__extends(Expandable, _super);
Expandable.prototype.classOpened = 'is-opened';
Expandable.prototype.selectorButton = '.js-expandableButton';
Expandable.prototype.selectorContent = '.js-expandableContent';
function Expandable() {
this.onButtonClicked = __bind(this.onButtonClicked, this);
Expandable.__super__.constructor.apply(this, arguments);
this.button = this.$(this.selectorButton).on('click', this.onButtonClicked);
this.content = this.$(this.selectorContent);
if (!this.hasClass(this.classOpened)) {
this.content.hide();
}
}
Expandable.prototype.onButtonClicked = function(e) {
e.preventDefault();
if (this.content.css('display') === 'none') {
this.addClass(this.classOpened);
} else {
this.removeClass(this.classOpened);
}
return this.content.stop(true, false).slideToggle({
duration: 400,
easing: 'easeOutQuad'
});
};
return Expandable;
})(View);
},{"./../../bower_components/pencil/views/view":7}],12:[function(require,module,exports){
(function (global){
var $, FlexImage, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = FlexImage = (function(_super) {
__extends(FlexImage, _super);
function FlexImage() {
this.setBoxPosition = __bind(this.setBoxPosition, this);
this.onClockWelcomeClose = __bind(this.onClockWelcomeClose, this);
this.onScrollWindow = __bind(this.onScrollWindow, this);
this.onResizeWindow = __bind(this.onResizeWindow, this);
this.onLoadWindow = __bind(this.onLoadWindow, this);
FlexImage.__super__.constructor.apply(this, arguments);
this.window = window;
this.$window = this.constructor.$window.on('load', this.onLoadWindow).on('resize', this.onResizeWindow);
this.$box = this.$('p');
this.$img = this.$('img');
this.$container = $('.contentContainer');
this.$content = $('.contentArea');
this.$footer = $('footer.global');
this.$welcome = $('.welcome');
this.$welcomeClose = this.$welcome.find('.js-closeButton').on('click', this.onClockWelcomeClose);
this.windowHeight = 0;
this.welcomeViewHeight = 0;
this.isWelcomeView = false;
}
FlexImage.prototype.onLoadWindow = function() {
this.css({
position: 'relative'
});
this.welcomeHeight = this.$welcome.height();
this.setWindowHeight();
this.checkWelcomeView();
this.setWelcomeViewHeight();
this.setImgSize();
this.setBoxPosition();
return this.$window.on('scroll', this.onScrollWindow);
};
FlexImage.prototype.onResizeWindow = function() {
this.setWindowHeight();
return this.setImgSize();
};
FlexImage.prototype.onScrollWindow = function() {
this.setWelcomeViewHeight();
return this.setBoxPosition();
};
FlexImage.prototype.onClockWelcomeClose = function() {
return setTimeout((function(_this) {
return function() {
_this.checkWelcomeView();
_this.setWelcomeViewHeight();
return _this.setImgSize();
};
})(this), 1000);
};
FlexImage.prototype.setBoxPosition = function() {
this.footerPositionY = this.$footer.offset().top;
if (0 < this.welcomeViewHeight) {
return this.$box.css({
position: 'absolute',
top: 0
});
} else if (this.footerPositionY > this.$window.scrollTop() + this.windowHeight || this.$window.height() > this.$img.height()) {
return this.$box.css({
position: 'fixed',
top: 0
});
} else {
return this.$box.css({
position: 'absolute',
top: Math.ceil(this.footerPositionY - this.$img.height() - this.welcomeHeight)
});
}
};
FlexImage.prototype.setWindowHeight = function() {
return this.windowHeight = this.$window.height();
};
FlexImage.prototype.setImgSize = function() {
if (1229 < this.window.innerWidth) {
this.$img.height(this.$window.height());
this.width(this.$img.width());
return this.$content.width(this.$container.width() - this.width());
} else {
return this.$content.width('');
}
};
FlexImage.prototype.setWelcomeViewHeight = function() {
var welcomeViewHeight;
if (this.isWelcomeView) {
welcomeViewHeight = this.welcomeHeight - this.$window.scrollTop();
if (0 < welcomeViewHeight) {
return this.welcomeViewHeight = welcomeViewHeight;
} else {
return this.welcomeViewHeight = 0;
}
} else {
return this.welcomeViewHeight = 0;
}
};
FlexImage.prototype.checkWelcomeView = function() {
return this.isWelcomeView = this.$welcome.is(':visible') ? true : (this.welcomeHeight = 0, false);
};
return FlexImage;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/views/view":7}],13:[function(require,module,exports){
(function (global){
var $, HrefSelect, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = HrefSelect = (function(_super) {
__extends(HrefSelect, _super);
HrefSelect.prototype.selector = 'body';
function HrefSelect() {
this.onHrefSelectChanged = __bind(this.onHrefSelectChanged, this);
HrefSelect.__super__.constructor.apply(this, arguments);
this.constructor.$document.on('change', '.js-hrefSelect', this.onHrefSelectChanged);
}
HrefSelect.prototype.onHrefSelectChanged = function(e) {
var $option, $select, href;
$select = $(e.currentTarget);
$option = $select.find('option:selected');
href = $option.attr('data-href');
if ((href == null) || href === '') {
return;
}
return location.href = href;
};
return HrefSelect;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/views/view":7}],14:[function(require,module,exports){
(function (global){
var $, NavList, View, abs, ceil, floor, mac, max, min, round,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
mac = require("./../../bower_components/pencil/models/os")().mac;
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
abs = Math.abs, round = Math.round, floor = Math.floor, ceil = Math.ceil, min = Math.min, max = Math.max;
module.exports = NavList = (function(_super) {
__extends(NavList, _super);
function NavList() {
this.setBtns = __bind(this.setBtns, this);
this.moveNext = __bind(this.moveNext, this);
this.movePrev = __bind(this.movePrev, this);
this.moveContent = __bind(this.moveContent, this);
this.moveContentToEdge = __bind(this.moveContentToEdge, this);
this.onMouseWheel = __bind(this.onMouseWheel, this);
this.onClickBoxes = __bind(this.onClickBoxes, this);
this.onWindowResized = __bind(this.onWindowResized, this);
var locatedY, maxPoint, top, wrapY;
NavList.__super__.constructor.apply(this, arguments);
this.dummy = $('<div>').css({
potision: 'absolute',
top: 0
});
this.width(this.width());
this.others = this.parent().prev();
this.prevBtn = this.next('.js-prevButton');
this.nextBtn = this.prevBtn.next('.js-nextButton');
this.parentPadding = parseFloat(this.parent().parent().css('padding-top'));
this.viewport = this.wrap('<div>').parent().css({
overflow: 'hidden',
position: 'relative',
width: this.width()
});
this.css({
position: 'absolute',
top: 0,
left: 0
});
this.index = 0;
this.boxes = this.$('li').on('click', 'a', this.onClickBoxes);
this.locatedBox = this.$('.is-located');
this.prevBtn.on('click', this.movePrev);
this.nextBtn.on('click', this.moveNext);
this.on('mousewheel', this.onMouseWheel);
this.constructor.$window.on('load', this.onWindowLoad).on('resize', this.onWindowResized);
this.onWindowResized();
if (this.locatedBox.length && this.viewport.height() < this.height()) {
wrapY = this.offset().top;
locatedY = this.locatedBox.offset().top;
maxPoint = -(this.height() - this.viewport.height());
top = -(locatedY - wrapY);
if (maxPoint > top) {
top = maxPoint;
}
this.animate({
top: top
}, {
duration: 1000,
easing: 'easeOutQuad'
});
this.dummy.css({
top: top
});
this.index = Math.floor(top / this.getBoxHeight());
this.setBtns(true);
}
}
NavList.prototype.onWindowResized = function() {
var viewportHeight;
viewportHeight = this.constructor.$window.height() - this.parentPadding - this.others.outerHeight(true);
this.viewport.height(viewportHeight - this.nextBtn.outerHeight(true));
this.minY = viewportHeight - this.nextBtn.outerHeight(true) - this.height();
if (0 > this.minY) {
return this.setBtns(true);
} else {
return this.setBtns(false);
}
};
NavList.prototype.onClickBoxes = function() {
return setTimeout((function(_this) {
return function() {
return _this.onWindowResized();
};
})(this), 500);
};
NavList.prototype.onMouseWheel = function(e) {
var boxHeight, deltaY, minY, targetTop;
e.preventDefault();
e.stopPropagation();
deltaY = e.deltaY;
if (!(mac && e.deltaFactor === 1)) {
if (deltaY < 0) {
this.moveNext();
} else {
this.movePrev();
}
return;
}
if (abs(deltaY) < 10) {
if (this.isFitting) {
return;
}
this.moveContentToEdge();
return;
}
boxHeight = this.getBoxHeight();
minY = boxHeight * floor(this.minY / boxHeight);
targetTop = this.getContentTop() + deltaY;
targetTop = max(minY - 30, targetTop);
targetTop = min(30, targetTop);
this.isFitting = false;
this.dummy.stop(true, false).animate({
top: targetTop
}, {
duration: 100,
easing: 'easeOutQuad'
});
this.startContent();
clearTimeout(this.completeId);
return this.completeId = setTimeout(this.moveContentToEdge, 30);
};
NavList.prototype.moveContentToEdge = function(delta) {
var boxHeight, contentTop, diff, minIndex, minY, targetTop;
if (delta == null) {
delta = 0;
}
if (this.isFitting) {
return;
}
this.isFitting = true;
contentTop = this.getContentTop();
boxHeight = this.getBoxHeight();
this.index = round((contentTop + delta) / boxHeight);
if (this.index < (minIndex = this.calculateMinIndex())) {
this.index = minIndex;
}
if (this.index > 0) {
this.index = 0;
}
targetTop = boxHeight * this.index;
minY = boxHeight * floor(this.minY / boxHeight);
targetTop = max(minY, targetTop);
targetTop = min(0, targetTop);
diff = abs(targetTop - contentTop);
this.dummy.stop(true, false).animate({
top: targetTop
}, {
duration: min(500, diff * 30),
easing: 'easeOutQuad',
complete: (function(_this) {
return function() {
return _this.isFitting = false;
};
})(this)
});
return this.startContent();
};
NavList.prototype.stopContent = function() {
return clearInterval(this.contentIntervalId);
};
NavList.prototype.startContent = function() {
this.stopContent();
this.moveContent();
this.contentIntervalId = setInterval(this.moveContent, 33);
return this.setBtns(true);
};
NavList.prototype.moveContent = function() {
var current, delta, target;
target = parseFloat(this.dummy.css('top'));
current = parseFloat(this.css('top'));
delta = target - current;
if (abs(delta) < 0.1) {
this.stopContent();
return this.css({
top: round(target)
});
} else {
return this.css({
top: round(current + delta / 3)
});
}
};
NavList.prototype.movePrev = function() {
return this.move(+1);
};
NavList.prototype.moveNext = function() {
return this.move(-1);
};
NavList.prototype.move = function(delta) {
var index, minIndex;
index = this.index + delta;
if (index < (minIndex = this.calculateMinIndex())) {
index = minIndex;
}
if (index > 0) {
index = 0;
}
if (index === this.index) {
return;
}
this.index = index;
this.isFitting = true;
this.dummy.stop(true, false).animate({
top: this.getBoxHeight() * this.index
}, {
duration: 500,
easing: 'easeOutQuad',
complete: (function(_this) {
return function() {
return _this.isFitting = false;
};
})(this)
});
return this.startContent();
};
NavList.prototype.setBtns = function(shown) {
if (shown) {
if (0 > this.index) {
this.prevBtn.fadeIn(300);
} else {
this.prevBtn.fadeOut(300);
}
if (this.calculateMinIndex() < this.index) {
return this.nextBtn.fadeIn(300);
} else {
return this.nextBtn.fadeOut(300);
}
} else {
this.prevBtn.fadeOut(300);
return this.nextBtn.fadeOut(300);
}
};
NavList.prototype.calculateMinIndex = function() {
return floor((this.viewport.height() - this.height()) / this.getBoxHeight());
};
NavList.prototype.getContentTop = function() {
return parseFloat(this.css('top'));
};
NavList.prototype.getBoxHeight = function() {
var boxesBorderBottomWidth, boxesChildHeight;
if (this.boxes.length === 0) {
return 0;
} else {
boxesChildHeight = this.boxes.eq(0).children(':first-child').outerHeight();
boxesBorderBottomWidth = 1;
return boxesChildHeight + boxesBorderBottomWidth;
}
};
return NavList;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/models/os":5,"./../../bower_components/pencil/views/view":7}],15:[function(require,module,exports){
(function (global){
var $, PageTop, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require('../../bower_components/pencil/views/view');
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = PageTop = (function(_super) {
__extends(PageTop, _super);
function PageTop() {
this.onWindowScrolled = __bind(this.onWindowScrolled, this);
this.onClicked = __bind(this.onClicked, this);
PageTop.__super__.constructor.apply(this, arguments);
this.isFade = this.parents('.js-titleScroll').length === 0;
this.on('click', this.onClicked);
this.constructor.$window.on('scroll', this.onWindowScrolled);
this.onWindowScrolled();
}
PageTop.prototype.onClicked = function() {
return $('html, body').stop(true, false).animate({
scrollTop: 0
}, {
duration: 500,
easing: 'easeOutQuad'
});
};
PageTop.prototype.onWindowScrolled = function() {
if (this.constructor.$window.scrollTop() > 100) {
if (this.isFade) {
return this.stop(true, false).fadeIn(300, 'easeOutSine');
}
} else {
if (this.isFade) {
return this.stop(true, false).fadeOut(300, 'easeInSine');
}
}
};
return PageTop;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"../../bower_components/pencil/views/view":7}],16:[function(require,module,exports){
(function (global){
var $, TitleScroll, View,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
module.exports = TitleScroll = (function(_super) {
__extends(TitleScroll, _super);
TitleScroll.prototype.REPLACE_TARGET_SELECTORS = ['header.local', 'header.global'];
function TitleScroll() {
this.onWindowResized = __bind(this.onWindowResized, this);
var $el, selector, _i, _len, _ref;
TitleScroll.__super__.constructor.apply(this, arguments);
_ref = this.REPLACE_TARGET_SELECTORS;
for (_i = 0, _len = _ref.length; _i < _len; _i++) {
selector = _ref[_i];
$el = $(selector);
if ($el.length !== 0) {
this.replaceTarget = $el;
break;
}
}
if (this.replaceTarget == null) {
return;
}
this.content = this.wrapInner('<div>').children().css({
backgroundColor: this.css('backgroundColor'),
borderBottom: this.css('borderBottom'),
boxShadow: this.css('boxShadow')
});
this.css({
backgroundColor: 'none',
borderBottom: 'none',
boxShadow: 'none'
});
this.constructor.$window.on('load resized scroll touchmove', this.onWindowResized);
this.onWindowResized();
}
TitleScroll.prototype.onWindowResized = function() {
if (this.shouldBeShown()) {
if ((this.isShown != null) && this.isShown) {
return;
}
this.isShown = true;
return this.content.show();
} else {
if ((this.isShown != null) && !this.isShown) {
return;
}
this.isShown = false;
return this.content.hide();
}
};
TitleScroll.prototype.shouldBeShown = function() {
return this.constructor.$window.scrollTop() > this.replaceTarget.offset().top + this.replaceTarget.outerHeight(false);
};
return TitleScroll;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"./../../bower_components/pencil/views/view":7}],17:[function(require,module,exports){
(function (global){
var $, Browser, View, WelcomeGallery,
__bind = function(fn, me){ return function(){ return fn.apply(me, arguments); }; },
__hasProp = {}.hasOwnProperty,
__extends = function(child, parent) { for (var key in parent) { if (__hasProp.call(parent, key)) child[key] = parent[key]; } function ctor() { this.constructor = child; } ctor.prototype = parent.prototype; child.prototype = new ctor(); child.__super__ = parent.prototype; return child; };
View = require("./../../bower_components/pencil/views/view");
Browser = require("./../../bower_components/pencil/models/browser");
$ = (typeof window !== "undefined" ? window.$j1111 : typeof global !== "undefined" ? global.$j1111 : null);
require('../vendor/flipsnap.min');
module.exports = WelcomeGallery = (function(_super) {
__extends(WelcomeGallery, _super);
function WelcomeGallery() {
this.onClickNext = __bind(this.onClickNext, this);
this.onClickPrev = __bind(this.onClickPrev, this);
this.onFspointmove = __bind(this.onFspointmove, this);
this.onResizeWindow = __bind(this.onResizeWindow, this);
this.onLoadWindow = __bind(this.onLoadWindow, this);
WelcomeGallery.__super__.constructor.apply(this, arguments);
this.$wrap = $(this);
this.$viewport = this.$('.viewport');
this.$info = this.$('.info');
this.$col = this.$('.col1');
this.$prev = this.$('.buttonPrev');
this.$next = this.$('.buttonNext');
this.$indicator = this.$('.indicator');
if (Browser.msie && Browser.version === '8.0') {
this.$info.width('auto');
this.$prev.remove();
this.$next.remove();
this.$indicator.remove();
return;
}
this.window = window;
this.$window = this.constructor.$window.on('load', this.onLoadWindow).on('resize', this.onResizeWindow);
this.$prev.on('click', this.onClickPrev);
this.$next.on('click', this.onClickNext);
this.breakPoint = 910;
this.disableClass = 'is-disable';
this.selectedClass = 'is-selected';
this.oldViewColsNum = 0;
this.colsNum = this.$col.length;
this.colWidth = this.$col.width();
}
WelcomeGallery.prototype.onLoadWindow = function() {
var disableTouch;
if (this.breakPoint > this.window.innerWidth) {
disableTouch = true;
} else {
this.setInfoWidth();
disableTouch = false;
}
this.oldViewColsNum = this.getViewColsNum();
this.setViewportWidth(this.getViewColsNum());
this.flipsnap = Flipsnap(this.$info.get(0), {
distance: this.colWidth * this.getViewColsNum(),
maxPoint: this.getSlideNum() - 1,
disableTouch: disableTouch
});
$(this.flipsnap.element).on('fspointmove', this.onFspointmove);
this.setBtnClass();
this.createIndicator();
return this.setIndicator();
};
WelcomeGallery.prototype.onResizeWindow = function() {
if (this.breakPoint > this.window.innerWidth) {
this.flipsnap.moveToPoint(0);
this.flipsnap.disableTouch = true;
this.flipsnap.refresh();
this.oldViewColsNum = 0;
return;
}
if (this.oldViewColsNum === this.getViewColsNum()) {
return;
} else {
this.setInfoWidth();
this.colWidth = this.$col.width();
this.oldViewColsNum = this.getViewColsNum();
}
this.setViewportWidth(this.getViewColsNum());
this.flipsnap.distance = this.colWidth * this.getViewColsNum();
this.flipsnap.maxPoint = this.getSlideNum() - 1;
this.flipsnap.disableTouch = false;
this.flipsnap.refresh();
this.setBtnClass();
this.createIndicator();
return this.setIndicator();
};
WelcomeGallery.prototype.onFspointmove = function() {
this.setBtnClass();
return this.setIndicator();
};
WelcomeGallery.prototype.onClickPrev = function() {
return this.flipsnap.toPrev();
};
WelcomeGallery.prototype.onClickNext = function() {
return this.flipsnap.toNext();
};
WelcomeGallery.prototype.createIndicator = function() {
var $col, getSlideNum, i, _i, _results;
this.$indicator.find('li').remove();
getSlideNum = this.getSlideNum();
$col = '';
_results = [];
for (i = _i = 0; 0 <= getSlideNum ? _i < getSlideNum : _i > getSlideNum; i = 0 <= getSlideNum ? ++_i : --_i) {
$col += '<li></li>';
if (getSlideNum - 1 <= i) {
_results.push(this.$indicator.append($col));
} else {
_results.push(void 0);
}
}
return _results;
};
WelcomeGallery.prototype.getViewColsNum = function() {
return Math.floor(this.$wrap.width() / this.colWidth);
};
WelcomeGallery.prototype.getSlideNum = function() {
return Math.ceil(this.colsNum / this.getViewColsNum());
};
WelcomeGallery.prototype.setInfoWidth = function() {
return this.$info.width(this.colWidth * this.colsNum);
};
WelcomeGallery.prototype.setViewportWidth = function(num) {
return this.$viewport.width(this.colWidth * num);
};
WelcomeGallery.prototype.setBtnClass = function() {
if (this.flipsnap.hasPrev()) {
this.$prev.removeClass(this.disableClass);
} else {
this.$prev.addClass(this.disableClass);
}
if (this.flipsnap.hasNext()) {
return this.$next.removeClass(this.disableClass);
} else {
return this.$next.addClass(this.disableClass);
}
};
WelcomeGallery.prototype.setIndicator = function() {
return this.$indicator.find('li').removeClass(this.selectedClass).eq(this.flipsnap.currentPoint).addClass(this.selectedClass);
};
return WelcomeGallery;
})(View);
}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"../vendor/flipsnap.min":18,"./../../bower_components/pencil/models/browser":3,"./../../bower_components/pencil/views/view":7}],18:[function(require,module,exports){
(function(e,t,n){function h(e,t){return this instanceof h?this.init(e,t):new h(e,t)}function p(e,t){return e.changedTouches?e.changedTouches[0][t]:e[t]}function d(e){return y(e,function(e){return r.style[e]!==n})}function v(e,t,r){var o=s[t];o?e[o]=r:e[t]!==n?(s[t]=t,e[t]=r):y(i,function(i){var o=g(i)+g(t);if(e[o]!==n)return s[t]=o,e[o]=r,!0})}function m(e){if(r.style[e]!==n)return e;var t;return y(i,function(i){var s=g(i)+g(e);if(r.style[s]!==n)return t="-"+i+"-"+e,!0}),t}function g(e){return e.charAt(0).toUpperCase()+e.substr(1)}function y(e,t){for(var n=0,r=e.length;n<r;n++)if(t(e[n],n))return!0;return!1}function b(e,t,n,r){var i=Math.abs(e-n),s=Math.abs(t-r),o=Math.sqrt(Math.pow(i,2)+Math.pow(s,2));return{x:i,y:s,z:o}}function w(e){var t=e.y/e.z,n=Math.acos(t);return 180/(Math.PI/n)}var r=t.createElement("div"),i=["webkit","moz","o","ms"],s={},o=h.support={},u=!1,a=5,f=55;o.transform3d=d(["perspectiveProperty","WebkitPerspective","MozPerspective","OPerspective","msPerspective"]),o.transform=d(["transformProperty","WebkitTransform","MozTransform","OTransform","msTransform"]),o.transition=d(["transitionProperty","WebkitTransitionProperty","MozTransitionProperty","OTransitionProperty","msTransitionProperty"]),o.addEventListener="addEventListener"in e,o.mspointer=e.navigator.msPointerEnabled,o.cssAnimation=(o.transform3d||o.transform)&&o.transition;var l=["touch","mouse"],c={start:{touch:"touchstart",mouse:"mousedown"},move:{touch:"touchmove",mouse:"mousemove"},end:{touch:"touchend",mouse:"mouseup"}};o.addEventListener&&(t.addEventListener("gesturestart",function(){u=!0}),t.addEventListener("gestureend",function(){u=!1})),h.prototype.init=function(e,r){var i=this;i.element=e,typeof e=="string"&&(i.element=t.querySelector(e));if(!i.element)throw new Error("element not found");return o.mspointer&&(i.element.style.msTouchAction="pan-y"),r=r||{},i.distance=r.distance,i.maxPoint=r.maxPoint,i.disableTouch=r.disableTouch===n?!1:r.disableTouch,i.disable3d=r.disable3d===n?!1:r.disable3d,i.transitionDuration=r.transitionDuration===n?"350ms":r.transitionDuration+"ms",i.currentPoint=0,i.currentX=0,i.animation=!1,i.use3d=o.transform3d,i.disable3d===!0&&(i.use3d=!1),o.cssAnimation?i._setStyle({transitionProperty:m("transform"),transitionTimingFunction:"cubic-bezier(0,0,0.25,1)",transitionDuration:"0ms",transform:i._getTranslate(0)}):i._setStyle({position:"relative",left:"0px"}),i.refresh(),l.forEach(function(e){i.element.addEventListener(c.start[e],i,!1)}),i},h.prototype.handleEvent=function(e){var t=this;switch(e.type){case c.start.touch:t._touchStart(e,"touch");break;case c.start.mouse:t._touchStart(e,"mouse");break;case c.move.touch:t._touchMove(e,"touch");break;case c.move.mouse:t._touchMove(e,"mouse");break;case c.end.touch:t._touchEnd(e,"touch");break;case c.end.mouse:t._touchEnd(e,"mouse");break;case"click":t._click(e)}},h.prototype.refresh=function(){var e=this;e._maxPoint=e.maxPoint===n?function(){var t=e.element.childNodes,n=-1,r=0,i=t.length,s;for(;r<i;r++)s=t[r],s.nodeType===1&&n++;return n}():e.maxPoint,e.distance===n?e._maxPoint<0?e._distance=0:e._distance=e.element.scrollWidth/(e._maxPoint+1):e._distance=e.distance,e._maxX=-e._distance*e._maxPoint,e.moveToPoint()},h.prototype.hasNext=function(){var e=this;return e.currentPoint<e._maxPoint},h.prototype.hasPrev=function(){var e=this;return e.currentPoint>0},h.prototype.toNext=function(e){var t=this;if(!t.hasNext())return;t.moveToPoint(t.currentPoint+1,e)},h.prototype.toPrev=function(e){var t=this;if(!t.hasPrev())return;t.moveToPoint(t.currentPoint-1,e)},h.prototype.moveToPoint=function(e,t){var r=this;t=t===n?r.transitionDuration:t+"ms";var i=r.currentPoint;e===n&&(e=r.currentPoint),e<0?r.currentPoint=0:e>r._maxPoint?r.currentPoint=r._maxPoint:r.currentPoint=parseInt(e,10),o.cssAnimation?r._setStyle({transitionDuration:t}):r.animation=!0,r._setX(-r.currentPoint*r._distance,t),i!==r.currentPoint&&(r._triggerEvent("fsmoveend",!0,!1),r._triggerEvent("fspointmove",!0,!1))},h.prototype._setX=function(e,t){var n=this;n.currentX=e,o.cssAnimation?n.element.style[s.transform]=n._getTranslate(e):n.animation?n._animate(e,t||n.transitionDuration):n.element.style.left=e+"px"},h.prototype._touchStart=function(e,n){var r=this;if(r.disableTouch||r.scrolling||u)return;r.element.addEventListener(c.move[n],r,!1),t.addEventListener(c.end[n],r,!1);var i=e.target.tagName;n==="mouse"&&i!=="SELECT"&&i!=="INPUT"&&i!=="TEXTAREA"&&i!=="BUTTON"&&e.preventDefault(),o.cssAnimation?r._setStyle({transitionDuration:"0ms"}):r.animation=!1,r.scrolling=!0,r.moveReady=!1,r.startPageX=p(e,"pageX"),r.startPageY=p(e,"pageY"),r.basePageX=r.startPageX,r.directionX=0,r.startTime=e.timeStamp,r._triggerEvent("fstouchstart",!0,!1)},h.prototype._touchMove=function(e,t){var n=this;if(!n.scrolling||u)return;var r=p(e,"pageX"),i=p(e,"pageY"),s,o;if(n.moveReady){e.preventDefault(),s=r-n.basePageX,o=n.currentX+s;if(o>=0||o<n._maxX)o=Math.round(n.currentX+s/3);n.directionX=s===0?n.directionX:s>0?-1:1;var l=!n._triggerEvent("fstouchmove",!0,!0,{delta:s,direction:n.directionX});l?n._touchAfter({moved:!1,originalPoint:n.currentPoint,newPoint:n.currentPoint,cancelled:!0}):n._setX(o)}else{var c=b(n.startPageX,n.startPageY,r,i);c.z>a&&(w(c)>f?(e.preventDefault(),n.moveReady=!0,n.element.addEventListener("click",n,!0)):n.scrolling=!1)}n.basePageX=r},h.prototype._touchEnd=function(e,n){var r=this;r.element.removeEventListener(c.move[n],r,!1),t.removeEventListener(c.end[n],r,!1);if(!r.scrolling)return;var i=-r.currentX/r._distance;i=r.directionX>0?Math.ceil(i):r.directionX<0?Math.floor(i):Math.round(i),i<0?i=0:i>r._maxPoint&&(i=r._maxPoint),r._touchAfter({moved:i!==r.currentPoint,originalPoint:r.currentPoint,newPoint:i,cancelled:!1}),r.moveToPoint(i)},h.prototype._click=function(e){var t=this;e.stopPropagation(),e.preventDefault()},h.prototype._touchAfter=function(e){var t=this;t.scrolling=!1,t.moveReady=!1,setTimeout(function(){t.element.removeEventListener("click",t,!0)},200),t._triggerEvent("fstouchend",!0,!1,e)},h.prototype._setStyle=function(e){var t=this,n=t.element.style;for(var r in e)v(n,r,e[r])},h.prototype._animate=function(e,t){var n=this,r=n.element,i=+(new Date),s=parseInt(r.style.left,10),o=e,u=parseInt(t,10),a=function(e,t){return-(e/=t)*(e-2)},f=setInterval(function(){var e=new Date-i,t,n;e>u?(clearInterval(f),n=o):(t=a(e,u),n=t*(o-s)+s),r.style.left=n+"px"},10)},h.prototype.destroy=function(){var e=this;l.forEach(function(t){e.element.removeEventListener(c.start[t],e,!1)})},h.prototype._getTranslate=function(e){var t=this;return t.use3d?"translate3d("+e+"px, 0, 0)":"translate("+e+"px, 0)"},h.prototype._triggerEvent=function(e,n,r,i){var s=this,o=t.createEvent("Event");o.initEvent(e,n,r);if(i)for(var u in i)i.hasOwnProperty(u)&&(o[u]=i[u]);return s.element.dispatchEvent(o)},typeof exports=="object"?module.exports=h:typeof define=="function"&&define.amd?define(function(){return h}):e.Flipsnap=h})(window,window.document);
},{}]},{},[1]);
(function($){
$(window).on('load', function() {
var $stickyFooter = $('.js-stickyFooter');
if($stickyFooter.size() > 0) {
stickyFooter($stickyFooter);
}
});
function stickyFooter($footer){
var footHeight = 0,
footTop = 0,
$header = $('header.global'),
$footer = $footer || $('.js-stickyFooter');
$footer.css({
'overflow-x': 'hidden',
'box-sizing': 'border-box',
'right': 0,
'min-width': '320px'
});
function positionFooter() {
var _sideMode = "default",
footWidth,
hdWidth = $header.outerWidth(),
$exNav = $('.mainContents .exNav');
exNavW = ($exNav.length > 0)? $exNav.outerWidth() : 0;
windowWidth = $(window).width();
if (windowWidth < 320) {
$footer.css({'right': 'auto'});
} else if (windowWidth < 909) {
$footer.css({'right': 0});
_sideMode = "under909";
} else if ( windowWidth >- 909 && windowWidth <= 1229) {
_sideMode = "over910";
} else if (windowWidth > 1229) {
_sideMode = "over1230";
}
footHeight = $footer.innerHeight();
footTop = ($(window).scrollTop()+$(window).height()-footHeight);
footWidth = windowWidth - hdWidth;
var wH = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
var bodyH = $("body").height();
var fixW;
switch (_sideMode) {
case "under909":
fixW = windowWidth;
break;
case "over910":
fixW = footWidth;
break;
case "over1230":
fixW = footWidth - exNavW;
break;
default:
fixW = windowWidth;
break;
}
if(isIe8) {
fixW = footWidth;
}
if (bodyH< wH-footHeight) {
$footer.css({
'position':'absolute',
'top': footTop+"px",
'width': fixW,
'margin-left': 0
});
} else if (bodyH< wH) {
$footer.css({
'position':'absolute',
'top': footTop+footHeight+"px",
'width': fixW,
'margin-left': 'auto'
});
}else{
$footer.css({
'position':'relative',
'top': '',
'width': '',
'margin-left': ''
});
}
}
positionFooter();
$(window).resize(positionFooter);
}

})($j1111);

// GA4 gtag関数初期化
window.dataLayer = window.dataLayer || [];
function gtag(){}
window.ga = function(){};
window.td = {
  trackEvent: function(){},
  trackPageview: function(){},
};
// クリックイベント取得ラッパー関数
function trackingWrapper() {}

// GETパラメータによる出し分け処理
window.addEventListener("load",function() {
    //get params
    var params = {};
    var query = window.location.href.split("?")[1];
    if(query){
        var query = query.split("#")[0];
        var rawParams = query.split('&');
        rawParams.forEach(function(prm,i){
            var kv = prm.split('=');
            params[kv[0]] = kv[1];
        });
    }
    // mode=lwaのとき、lwa_noneクラスを非表示
    if (params.mode == 'lwa') {
        var lwaDisableElements = document.getElementsByClassName('lwa_none');
        var lwaDisableElements = Array.prototype.filter.call(lwaDisableElements, function(lwaDisableElement){
            lwaDisableElement.style.display ="none";
        });
    }
    // mode=lineのとき、line_noneクラスを非表示など
    if (params.mode == 'line') {
        var lineDisableElements = document.getElementsByClassName('line_none');
        var lineDisableElements = Array.prototype.filter.call(lineDisableElements, function(lineDisableElement){
            lineDisableElement.style.display ="none";
        });
        $('header.global').hide();
        var allergyHref = $('.links a[href*="/allergy/"]').attr('href');
        $('.links a[href*="/allergy/"]').attr('href', allergyHref + '?mode=line' )
    }
}, false)

// フッターのFAQへどのドメインからかのパラメータを付与する
document.addEventListener('DOMContentLoaded', function(){
    var domain = window.location.hostname.split('.',1)[0].replace('product','prd');
    var target = document.querySelector('footer .faq a');
    if(target == null) return;
    var resUrl = target.href.split('#');
    var anchor = resUrl.length > 1 ? '#'+resUrl[1]:'';
    var et = resUrl[0].match(/\?/)? '&': '?';
    if ( !resUrl[0].match(/nid\=/)) {
        target.href = resUrl[0] + et +'nid=' + domain + '_f' + anchor;
    }
});

window.addEventListener('DOMContentLoaded', function(){
    if(!location.pathname.match('/mystarbucks/')) {
        return;
    }
    
    let rewardTrackingCategory = '';
    if(location.pathname.match('/mystarbucks/reward/')){
        rewardTrackingCategory = 'Rewards';
    }else if(location.pathname.match('/mystarbucks/ticket/')){
        rewardTrackingCategory = 'eTicket';
    }else{
        rewardTrackingCategory = 'My page';
    }
    let rewardTracking = document.querySelectorAll('[data-reward-tracking]');
    rewardTracking.forEach(rewardElement => {
        rewardElement.addEventListener('click', 
        function() {
            let rewardTrackingLabel = rewardElement.dataset.rewardTracking;
            let rewardTrackingValue = rewardElement.dataset.rewardTrackingValue;
            // 「交換する」ボタン押下時、モーダルにdata-reward-trackingパラメータを付与
            if (location.pathname.match('/mystarbucks/reward/exchange/') && rewardElement.getAttribute('id') === 'modalOpen' && !rewardElement.disabled) {
                document.getElementById('modalCancel').dataset.rewardTrackingValue = rewardTrackingValue;
                document.getElementById('modalChange').dataset.rewardTrackingValue = rewardTrackingValue;
            }
        }, false);
    });
});
