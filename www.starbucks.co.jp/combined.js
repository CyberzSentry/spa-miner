// ════ https://www.starbucks.co.jp/common/js/html5shiv-printshiv.js?ver=20141001 ════
/*
 HTML5 Shiv v3.6.2 | @afarkas @jdalton @jon_neal @rem | MIT/GPL2 Licensed
*/
(function(j,f){function s(a,b){var c=a.createElement("p"),m=a.getElementsByTagName("head")[0]||a.documentElement;c.innerHTML="x<style>"+b+"</style>";return m.insertBefore(c.lastChild,m.firstChild)}function o(){var a=d.elements;return"string"==typeof a?a.split(" "):a}function n(a){var b=t[a[u]];b||(b={},p++,a[u]=p,t[p]=b);return b}function v(a,b,c){b||(b=f);if(e)return b.createElement(a);c||(c=n(b));b=c.cache[a]?c.cache[a].cloneNode():y.test(a)?(c.cache[a]=c.createElem(a)).cloneNode():c.createElem(a);
return b.canHaveChildren&&!z.test(a)?c.frag.appendChild(b):b}function A(a,b){if(!b.cache)b.cache={},b.createElem=a.createElement,b.createFrag=a.createDocumentFragment,b.frag=b.createFrag();a.createElement=function(c){return!d.shivMethods?b.createElem(c):v(c,a,b)};a.createDocumentFragment=Function("h,f","return function(){var n=f.cloneNode(),c=n.createElement;h.shivMethods&&("+o().join().replace(/\w+/g,function(a){b.createElem(a);b.frag.createElement(a);return'c("'+a+'")'})+");return n}")(d,b.frag)}
function w(a){a||(a=f);var b=n(a);if(d.shivCSS&&!q&&!b.hasCSS)b.hasCSS=!!s(a,"article,aside,figcaption,figure,footer,header,hgroup,main,nav,section{display:block}mark{background:#FF0;color:#000}");e||A(a,b);return a}function B(a){for(var b,c=a.attributes,m=c.length,f=a.ownerDocument.createElement(l+":"+a.nodeName);m--;)b=c[m],b.specified&&f.setAttribute(b.nodeName,b.nodeValue);f.style.cssText=a.style.cssText;return f}function x(a){function b(){clearTimeout(d._removeSheetTimer);c&&c.removeNode(!0);
c=null}var c,f,d=n(a),e=a.namespaces,j=a.parentWindow;if(!C||a.printShived)return a;"undefined"==typeof e[l]&&e.add(l);j.attachEvent("onbeforeprint",function(){b();var g,i,d;d=a.styleSheets;for(var e=[],h=d.length,k=Array(h);h--;)k[h]=d[h];for(;d=k.pop();)if(!d.disabled&&D.test(d.media)){try{g=d.imports,i=g.length}catch(j){i=0}for(h=0;h<i;h++)k.push(g[h]);try{e.push(d.cssText)}catch(n){}}g=e.reverse().join("").split("{");i=g.length;h=RegExp("(^|[\\s,>+~])("+o().join("|")+")(?=[[\\s,>+~#.:]|$)","gi");
for(k="$1"+l+"\\:$2";i--;)e=g[i]=g[i].split("}"),e[e.length-1]=e[e.length-1].replace(h,k),g[i]=e.join("}");e=g.join("{");i=a.getElementsByTagName("*");h=i.length;k=RegExp("^(?:"+o().join("|")+")$","i");for(d=[];h--;)g=i[h],k.test(g.nodeName)&&d.push(g.applyElement(B(g)));f=d;c=s(a,e)});j.attachEvent("onafterprint",function(){for(var a=f,c=a.length;c--;)a[c].removeNode();clearTimeout(d._removeSheetTimer);d._removeSheetTimer=setTimeout(b,500)});a.printShived=!0;return a}var r=j.html5||{},z=/^<|^(?:button|map|select|textarea|object|iframe|option|optgroup)$/i,
y=/^(?:a|b|code|div|fieldset|h1|h2|h3|h4|h5|h6|i|label|li|ol|p|q|span|strong|style|table|tbody|td|th|tr|ul)$/i,q,u="_html5shiv",p=0,t={},e;(function(){try{var a=f.createElement("a");a.innerHTML="<xyz></xyz>";q="hidden"in a;var b;if(!(b=1==a.childNodes.length)){f.createElement("a");var c=f.createDocumentFragment();b="undefined"==typeof c.cloneNode||"undefined"==typeof c.createDocumentFragment||"undefined"==typeof c.createElement}e=b}catch(d){e=q=!0}})();var d={elements:r.elements||"abbr article aside audio bdi canvas data datalist details figcaption figure footer header hgroup main mark meter nav output progress section summary time video",
version:"3.6.2",shivCSS:!1!==r.shivCSS,supportsUnknownElements:e,shivMethods:!1!==r.shivMethods,type:"default",shivDocument:w,createElement:v,createDocumentFragment:function(a,b){a||(a=f);if(e)return a.createDocumentFragment();for(var b=b||n(a),c=b.frag.cloneNode(),d=0,j=o(),l=j.length;d<l;d++)c.createElement(j[d]);return c}};j.html5=d;w(f);var D=/^$|\b(?:all|print)\b/,l="html5shiv",C=!e&&function(){var a=f.documentElement;return!("undefined"==typeof f.namespaces||"undefined"==typeof f.parentWindow||
"undefined"==typeof a.applyElement||"undefined"==typeof a.removeNode||"undefined"==typeof j.attachEvent)}();d.type+=" print";d.shivPrint=x;x(f)})(this,document);


// ════ https://www.starbucks.co.jp/common/js/colorbox/jquery.colorbox.js?ver=20141001 ════
/*!
	Colorbox 1.5.14
	license: MIT
	http://www.jacklmoore.com/colorbox
*/
(function ($, document, window) {
	var
	// Default settings object.
	// See http://jacklmoore.com/colorbox for details.
	defaults = {
		// data sources
		html: false,
		photo: false,
		iframe: false,
		inline: false,

		// behavior and appearance
		transition: "elastic",
		speed: 300,
		fadeOut: 300,
		width: false,
		initialWidth: "600",
		innerWidth: false,
		maxWidth: false,
		height: false,
		initialHeight: "450",
		innerHeight: false,
		maxHeight: false,
		scalePhotos: true,
		scrolling: true,
		opacity: 0.9,
		preloading: true,
		className: false,
		overlayClose: true,
		escKey: true,
		arrowKey: true,
		top: true,
		bottom: false,
		left: false,
		right: false,
		fixed: false,
		data: undefined,
		closeButton: true,
		fastIframe: true,
		open: false,
		reposition: true,
		loop: false,
		slideshow: false,
		slideshowAuto: true,
		slideshowSpeed: 2500,
		slideshowStart: "start slideshow",
		slideshowStop: "stop slideshow",
		photoRegex: /\.(gif|png|jp(e|g|eg)|bmp|ico|webp|jxr|svg)((#|\?).*)?$/i,

		// alternate image paths for high-res displays
		retinaImage: false,
		retinaUrl: false,
		retinaSuffix: '@2x.$1',

		// internationalization
		current: "image {current} of {total}",
		previous: "previous",
		next: "next",
		close: "close",
		xhrError: "This content failed to load.",
		imgError: "This image failed to load.",

		// accessbility
		returnFocus: true,
		trapFocus: true,

		// callbacks
		onOpen: false,
		onLoad: false,
		onComplete: false,
		onCleanup: false,
		onClosed: false,

		rel: function() {
			return this.rel;
		},
		href: function() {
			// using this.href would give the absolute url, when the href may have been inteded as a selector (e.g. '#container')
			return $(this).attr('href');
		},
		title: function() {
			return this.title;
		}
	},

	// Abstracting the HTML and event identifiers for easy rebranding
	colorbox = 'colorbox',
	prefix = 'cbox',
	boxElement = prefix + 'Element',
	
	// Events
	event_open = prefix + '_open',
	event_load = prefix + '_load',
	event_complete = prefix + '_complete',
	event_cleanup = prefix + '_cleanup',
	event_closed = prefix + '_closed',
	event_purge = prefix + '_purge',

	// Cached jQuery Object Variables
	$overlay,
	$box,
	$wrap,
	$content,
	$topBorder,
	$leftBorder,
	$rightBorder,
	$bottomBorder,
	$related,
	$window,
	$loaded,
	$loadingBay,
	$loadingOverlay,
	$title,
	$current,
	$slideshow,
	$next,
	$prev,
	$close,
	$groupControls,
	$events = $('<a/>'), // $({}) would be prefered, but there is an issue with jQuery 1.4.2
	
	// Variables for cached values or use across multiple functions
	settings,
	interfaceHeight,
	interfaceWidth,
	loadedHeight,
	loadedWidth,
	index,
	photo,
	open,
	active,
	closing,
	loadingTimer,
	publicMethod,
	div = "div",
	requests = 0,
	previousCSS = {},
	init;

	// ****************
	// HELPER FUNCTIONS
	// ****************
	
	// Convenience function for creating new jQuery objects
	function $tag(tag, id, css) {
		var element = document.createElement(tag);

		if (id) {
			element.id = prefix + id;
		}

		if (css) {
			element.style.cssText = css;
		}

		return $(element);
	}
	
	// Get the window height using innerHeight when available to avoid an issue with iOS
	// http://bugs.jquery.com/ticket/6724
	function winheight() {
		return window.innerHeight ? window.innerHeight : $(window).height();
	}

	function Settings(element, options) {
		if (options !== Object(options)) {
			options = {};
		}

		this.cache = {};
		this.el = element;

		this.value = function(key) {
			var dataAttr;

			if (this.cache[key] === undefined) {
				dataAttr = $(this.el).attr('data-cbox-'+key);

				if (dataAttr !== undefined) {
					this.cache[key] = dataAttr;
				} else if (options[key] !== undefined) {
					this.cache[key] = options[key];
				} else if (defaults[key] !== undefined) {
					this.cache[key] = defaults[key];
				}
			}

			return this.cache[key];
		};

		this.get = function(key) {
			var value = this.value(key);
			return $.isFunction(value) ? value.call(this.el, this) : value;
		};
	}

	// Determine the next and previous members in a group.
	function getIndex(increment) {
		var
		max = $related.length,
		newIndex = (index + increment) % max;
		
		return (newIndex < 0) ? max + newIndex : newIndex;
	}

	// Convert '%' and 'px' values to integers
	function setSize(size, dimension) {
		return Math.round((/%/.test(size) ? ((dimension === 'x' ? $window.width() : winheight()) / 100) : 1) * parseInt(size, 10));
	}
	
	// Checks an href to see if it is a photo.
	// There is a force photo option (photo: true) for hrefs that cannot be matched by the regex.
	function isImage(settings, url) {
		return settings.get('photo') || settings.get('photoRegex').test(url);
	}

	function retinaUrl(settings, url) {
		return settings.get('retinaUrl') && window.devicePixelRatio > 1 ? url.replace(settings.get('photoRegex'), settings.get('retinaSuffix')) : url;
	}

	function trapFocus(e) {
		if ('contains' in $box[0] && !$box[0].contains(e.target) && e.target !== $overlay[0]) {
			e.stopPropagation();
			$box.focus();
		}
	}

	function setClass(str) {
		if (setClass.str !== str) {
			$box.add($overlay).removeClass(setClass.str).addClass(str);
			setClass.str = str;
		}
	}

	function getRelated(rel) {
		index = 0;
		
		if (rel && rel !== false && rel !== 'nofollow') {
			$related = $('.' + boxElement).filter(function () {
				var options = $.data(this, colorbox);
				var settings = new Settings(this, options);
				return (settings.get('rel') === rel);
			});
			index = $related.index(settings.el);
			
			// Check direct calls to Colorbox.
			if (index === -1) {
				$related = $related.add(settings.el);
				index = $related.length - 1;
			}
		} else {
			$related = $(settings.el);
		}
	}

	function trigger(event) {
		// for external use
		$(document).trigger(event);
		// for internal use
		$events.triggerHandler(event);
	}

	var slideshow = (function(){
		var active,
			className = prefix + "Slideshow_",
			click = "click." + prefix,
			timeOut;

		function clear () {
			clearTimeout(timeOut);
		}

		function set() {
			if (settings.get('loop') || $related[index + 1]) {
				clear();
				timeOut = setTimeout(publicMethod.next, settings.get('slideshowSpeed'));
			}
		}

		function start() {
			$slideshow
				.html(settings.get('slideshowStop'))
				.unbind(click)
				.one(click, stop);

			$events
				.bind(event_complete, set)
				.bind(event_load, clear);

			$box.removeClass(className + "off").addClass(className + "on");
		}

		function stop() {
			clear();
			
			$events
				.unbind(event_complete, set)
				.unbind(event_load, clear);

			$slideshow
				.html(settings.get('slideshowStart'))
				.unbind(click)
				.one(click, function () {
					publicMethod.next();
					start();
				});

			$box.removeClass(className + "on").addClass(className + "off");
		}

		function reset() {
			active = false;
			$slideshow.hide();
			clear();
			$events
				.unbind(event_complete, set)
				.unbind(event_load, clear);
			$box.removeClass(className + "off " + className + "on");
		}

		return function(){
			if (active) {
				if (!settings.get('slideshow')) {
					$events.unbind(event_cleanup, reset);
					reset();
				}
			} else {
				if (settings.get('slideshow') && $related[1]) {
					active = true;
					$events.one(event_cleanup, reset);
					if (settings.get('slideshowAuto')) {
						start();
					} else {
						stop();
					}
					$slideshow.show();
				}
			}
		};

	}());


	function launch(element) {
		var options;

		if (!closing) {

			options = $(element).data(colorbox);

			settings = new Settings(element, options);
			
			getRelated(settings.get('rel'));

			if (!open) {
				open = active = true; // Prevents the page-change action from queuing up if the visitor holds down the left or right keys.

				setClass(settings.get('className'));
				
				// Show colorbox so the sizes can be calculated in older versions of jQuery
				$box.css({visibility:'hidden', display:'block', opacity:''});
				
				$loaded = $tag(div, 'LoadedContent', 'width:0; height:0; overflow:hidden; visibility:hidden');
				$content.css({width:'', height:''}).append($loaded);

				// Cache values needed for size calculations
				interfaceHeight = $topBorder.height() + $bottomBorder.height() + $content.outerHeight(true) - $content.height();
				interfaceWidth = $leftBorder.width() + $rightBorder.width() + $content.outerWidth(true) - $content.width();
				loadedHeight = $loaded.outerHeight(true);
				loadedWidth = $loaded.outerWidth(true);

				// Opens inital empty Colorbox prior to content being loaded.
				var initialWidth = setSize(settings.get('initialWidth'), 'x');
				var initialHeight = setSize(settings.get('initialHeight'), 'y');
				var maxWidth = settings.get('maxWidth');
				var maxHeight = settings.get('maxHeight');

				settings.w = (maxWidth !== false ? Math.min(initialWidth, setSize(maxWidth, 'x')) : initialWidth) - loadedWidth - interfaceWidth;
				settings.h = (maxHeight !== false ? Math.min(initialHeight, setSize(maxHeight, 'y')) : initialHeight) - loadedHeight - interfaceHeight;

				$loaded.css({width:'', height:settings.h});
				publicMethod.position();

				trigger(event_open);
				settings.get('onOpen');

				$groupControls.add($title).hide();

				$box.focus();
				
				if (settings.get('trapFocus')) {
					// Confine focus to the modal
					// Uses event capturing that is not supported in IE8-
					if (document.addEventListener) {

						document.addEventListener('focus', trapFocus, true);
						
						$events.one(event_closed, function () {
							document.removeEventListener('focus', trapFocus, true);
						});
					}
				}

				// Return focus on closing
				if (settings.get('returnFocus')) {
					$events.one(event_closed, function () {
						$(settings.el).focus();
					});
				}
			}

			var opacity = parseFloat(settings.get('opacity'));
			$overlay.css({
				opacity: opacity === opacity ? opacity : '',
				cursor: settings.get('overlayClose') ? 'pointer' : '',
				visibility: 'visible'
			}).show();
			
			if (settings.get('closeButton')) {
				$close.html(settings.get('close')).appendTo($content);
			} else {
				$close.appendTo('<div/>'); // replace with .detach() when dropping jQuery < 1.4
			}

			load();
		}
	}

	// Colorbox's markup needs to be added to the DOM prior to being called
	// so that the browser will go ahead and load the CSS background images.
	function appendHTML() {
		if (!$box) {
			init = false;
			$window = $(window);
			$box = $tag(div).attr({
				id: colorbox,
				'class': $.support.opacity === false ? prefix + 'IE' : '', // class for optional IE8 & lower targeted CSS.
				role: 'dialog',
				tabindex: '-1'
			}).hide();
			$overlay = $tag(div, "Overlay").hide();
			$loadingOverlay = $([$tag(div, "LoadingOverlay")[0],$tag(div, "LoadingGraphic")[0]]);
			$wrap = $tag(div, "Wrapper");
			$content = $tag(div, "Content").append(
				$title = $tag(div, "Title"),
				$current = $tag(div, "Current"),
				$prev = $('<button type="button"/>').attr({id:prefix+'Previous'}),
				$next = $('<button type="button"/>').attr({id:prefix+'Next'}),
				$slideshow = $tag('button', "Slideshow"),
				$loadingOverlay
			);

			$close = $('<button type="button"/>').attr({id:prefix+'Close'});
			
			$wrap.append( // The 3x3 Grid that makes up Colorbox
				$tag(div).append(
					$tag(div, "TopLeft"),
					$topBorder = $tag(div, "TopCenter"),
					$tag(div, "TopRight")
				),
				$tag(div, false, 'clear:left').append(
					$leftBorder = $tag(div, "MiddleLeft"),
					$content,
					$rightBorder = $tag(div, "MiddleRight")
				),
				$tag(div, false, 'clear:left').append(
					$tag(div, "BottomLeft"),
					$bottomBorder = $tag(div, "BottomCenter"),
					$tag(div, "BottomRight")
				)
			).find('div div').css({'float': 'left'});
			
			$loadingBay = $tag(div, false, 'position:absolute; width:9999px; visibility:hidden; display:none; max-width:none;');
			
			$groupControls = $next.add($prev).add($current).add($slideshow);
		}
		if (document.body && !$box.parent().length) {
			$(document.body).append($overlay, $box.append($wrap, $loadingBay));
		}
	}

	// Add Colorbox's event bindings
	function addBindings() {
		function clickHandler(e) {
			// ignore non-left-mouse-clicks and clicks modified with ctrl / command, shift, or alt.
			// See: http://jacklmoore.com/notes/click-events/
			if (!(e.which > 1 || e.shiftKey || e.altKey || e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				launch(this);
			}
		}

		if ($box) {
			if (!init) {
				init = true;

				// Anonymous functions here keep the public method from being cached, thereby allowing them to be redefined on the fly.
				$next.click(function () {
					publicMethod.next();
				});
				$prev.click(function () {
					publicMethod.prev();
				});
				$close.click(function () {
					publicMethod.close();
				});
				$overlay.click(function () {
					if (settings.get('overlayClose')) {
						publicMethod.close();
					}
				});
				
				// Key Bindings
				$(document).bind('keydown.' + prefix, function (e) {
					var key = e.keyCode;
					if (open && settings.get('escKey') && key === 27) {
						e.preventDefault();
						publicMethod.close();
					}
					if (open && settings.get('arrowKey') && $related[1] && !e.altKey) {
						if (key === 37) {
							e.preventDefault();
							$prev.click();
						} else if (key === 39) {
							e.preventDefault();
							$next.click();
						}
					}
				});

				if ($.isFunction($.fn.on)) {
					// For jQuery 1.7+
					$(document).on('click.'+prefix, '.'+boxElement, clickHandler);
				} else {
					// For jQuery 1.3.x -> 1.6.x
					// This code is never reached in jQuery 1.9, so do not contact me about 'live' being removed.
					// This is not here for jQuery 1.9, it's here for legacy users.
					$('.'+boxElement).live('click.'+prefix, clickHandler);
				}
			}
			return true;
		}
		return false;
	}

	// Don't do anything if Colorbox already exists.
	if ($[colorbox]) {
		return;
	}

	// Append the HTML when the DOM loads
	$(appendHTML);


	// ****************
	// PUBLIC FUNCTIONS
	// Usage format: $.colorbox.close();
	// Usage from within an iframe: parent.jQuery.colorbox.close();
	// ****************
	
	publicMethod = $.fn[colorbox] = $[colorbox] = function (options, callback) {
		var settings;
		var $obj = this;

		options = options || {};

		if ($.isFunction($obj)) { // assume a call to $.colorbox
			$obj = $('<a/>');
			options.open = true;
		} else if (!$obj[0]) { // colorbox being applied to empty collection
			return $obj;
		}


		if (!$obj[0]) { // colorbox being applied to empty collection
			return $obj;
		}
		
		appendHTML();

		if (addBindings()) {

			if (callback) {
				options.onComplete = callback;
			}

			$obj.each(function () {
				var old = $.data(this, colorbox) || {};
				$.data(this, colorbox, $.extend(old, options));
			}).addClass(boxElement);

			settings = new Settings($obj[0], options);
			
			if (settings.get('open')) {
				launch($obj[0]);
			}
		}
		
		return $obj;
	};

	publicMethod.position = function (speed, loadedCallback) {
		var
		css,
		top = 0,
		left = 0,
		offset = $box.offset(),
		scrollTop,
		scrollLeft;
		
		$window.unbind('resize.' + prefix);

		// remove the modal so that it doesn't influence the document width/height
		$box.css({top: -9e4, left: -9e4});

		scrollTop = $window.scrollTop();
		scrollLeft = $window.scrollLeft();

		if (settings.get('fixed')) {
			offset.top -= scrollTop;
			offset.left -= scrollLeft;
			$box.css({position: 'fixed'});
		} else {
			top = scrollTop;
			left = scrollLeft;
			$box.css({position: 'absolute'});
		}

		// keeps the top and left positions within the browser's viewport.
		if (settings.get('right') !== false) {
			left += Math.max($window.width() - settings.w - loadedWidth - interfaceWidth - setSize(settings.get('right'), 'x'), 0);
		} else if (settings.get('left') !== false) {
			left += setSize(settings.get('left'), 'x');
		} else {
			if ((navigator.userAgent.indexOf('iPhone') > 0 || navigator.userAgent.indexOf('iPad') > 0) || navigator.userAgent.indexOf('iPod') > 0 || navigator.userAgent.indexOf('Android') > 0) {
				left += Math.round(Math.max($('body').width() - settings.w - loadedWidth - interfaceWidth, 0) / 2);
			} else {
				left += Math.round(Math.max($window.width() - settings.w - loadedWidth - interfaceWidth, 0) / 2);
			}
		}

		if (settings.get('bottom') !== false) {
			top += Math.max(winheight() - settings.h - loadedHeight - interfaceHeight - setSize(settings.get('bottom'), 'y'), 0);
		} else if (settings.get('top') !== false) {
			// top += setSize(settings.get('top'), 'y');
			y = (($(window).width() > 599)||(navigator.userAgent.indexOf('MSIE 8') != -1)) ? 43 : 0;
			top += y;
		} else {
			top += Math.round(Math.max(winheight() - settings.h - loadedHeight - interfaceHeight, 0) / 2);
		}

		$box.css({top: offset.top, left: offset.left, visibility:'visible'});
		
		// this gives the wrapper plenty of breathing room so it's floated contents can move around smoothly,
		// but it has to be shrank down around the size of div#colorbox when it's done.  If not,
		// it can invoke an obscure IE bug when using iframes.
		$wrap[0].style.width = $wrap[0].style.height = "9999px";
		
		function modalDimensions() {
			$topBorder[0].style.width = $bottomBorder[0].style.width = $content[0].style.width = (parseInt($box[0].style.width,10) - interfaceWidth)+'px';
			$content[0].style.height = $leftBorder[0].style.height = $rightBorder[0].style.height = (parseInt($box[0].style.height,10) - interfaceHeight)+'px';
		}

		css = {width: settings.w + loadedWidth + interfaceWidth, height: settings.h + loadedHeight + interfaceHeight, top: top, left: left};

		// setting the speed to 0 if the content hasn't changed size or position
		if (speed) {
			var tempSpeed = 0;
			$.each(css, function(i){
				if (css[i] !== previousCSS[i]) {
					tempSpeed = speed;
					return;
				}
			});
			speed = tempSpeed;
		}

		previousCSS = css;

		if (!speed) {
			$box.css(css);
		}

		$box.dequeue().animate(css, {
			duration: speed || 0,
			complete: function () {
				modalDimensions();
				
				active = false;
				
				// shrink the wrapper down to exactly the size of colorbox to avoid a bug in IE's iframe implementation.
				$wrap[0].style.width = (settings.w + loadedWidth + interfaceWidth) + "px";
				$wrap[0].style.height = (settings.h + loadedHeight + interfaceHeight) + "px";
				
				if (settings.get('reposition')) {
					setTimeout(function () {  // small delay before binding onresize due to an IE8 bug.
						$window.bind('resize.' + prefix, publicMethod.position);
					}, 1);
				}

				if ($.isFunction(loadedCallback)) {
					loadedCallback();
				}
			},
			step: modalDimensions
		});
	};

	publicMethod.resize = function (options) {
		var scrolltop;
		
		if (open) {
			options = options || {};
			
			if (options.width) {
				settings.w = setSize(options.width, 'x') - loadedWidth - interfaceWidth;
			}

			if (options.innerWidth) {
				settings.w = setSize(options.innerWidth, 'x');
			}

			$loaded.css({width: settings.w});
			
			if (options.height) {
				settings.h = setSize(options.height, 'y') - loadedHeight - interfaceHeight;
			}

			if (options.innerHeight) {
				settings.h = setSize(options.innerHeight, 'y');
			}

			if (!options.innerHeight && !options.height) {
				scrolltop = $loaded.scrollTop();
				$loaded.css({height: "auto"});
				settings.h = $loaded.height();
			}

			$loaded.css({height: settings.h});

			if(scrolltop) {
				$loaded.scrollTop(scrolltop);
			}
			
			publicMethod.position(settings.get('transition') === "none" ? 0 : settings.get('speed'));
		}
	};

	publicMethod.prep = function (object) {
		if (!open) {
			return;
		}
		
		var callback, speed = settings.get('transition') === "none" ? 0 : settings.get('speed');

		$loaded.remove();

		$loaded = $tag(div, 'LoadedContent').append(object);
		
		function getWidth() {
			settings.w = settings.w || $loaded.width();
			settings.w = settings.mw && settings.mw < settings.w ? settings.mw : settings.w;
			return settings.w;
		}
		function getHeight() {
			settings.h = settings.h || $loaded.height();
			settings.h = settings.mh && settings.mh < settings.h ? settings.mh : settings.h;
			return settings.h;
		}
		
		$loaded.hide()
		.appendTo($loadingBay.show())// content has to be appended to the DOM for accurate size calculations.
		.css({width: getWidth(), overflow: settings.get('scrolling') ? 'auto' : 'hidden'})
		.css({height: getHeight()})// sets the height independently from the width in case the new width influences the value of height.
		.prependTo($content);
		
		$loadingBay.hide();
		
		// floating the IMG removes the bottom line-height and fixed a problem where IE miscalculates the width of the parent element as 100% of the document width.
		
		$(photo).css({'float': 'none'});

		setClass(settings.get('className'));

		callback = function () {
			var total = $related.length,
				iframe,
				complete;
			
			if (!open) {
				return;
			}
			
			function removeFilter() { // Needed for IE8 in versions of jQuery prior to 1.7.2
				if ($.support.opacity === false) {
					$box[0].style.removeAttribute('filter');
				}
			}
			
			complete = function () {
				clearTimeout(loadingTimer);
				$loadingOverlay.hide();
				trigger(event_complete);
				settings.get('onComplete');
			};

			
			$title.html(settings.get('title')).show();
			$loaded.show();
			
			if (total > 1) { // handle grouping
				if (typeof settings.get('current') === "string") {
					$current.html(settings.get('current').replace('{current}', index + 1).replace('{total}', total)).show();
				}
				
				$next[(settings.get('loop') || index < total - 1) ? "show" : "hide"]().html(settings.get('next'));
				$prev[(settings.get('loop') || index) ? "show" : "hide"]().html(settings.get('previous'));
				
				slideshow();
				
				// Preloads images within a rel group
				if (settings.get('preloading')) {
					$.each([getIndex(-1), getIndex(1)], function(){
						var img,
							i = $related[this],
							settings = new Settings(i, $.data(i, colorbox)),
							src = settings.get('href');

						if (src && isImage(settings, src)) {
							src = retinaUrl(settings, src);
							img = document.createElement('img');
							img.src = src;
						}
					});
				}
			} else {
				$groupControls.hide();
			}
			
			if (settings.get('iframe')) {
				iframe = document.createElement('iframe');
				
				if ('frameBorder' in iframe) {
					iframe.frameBorder = 0;
				}
				
				if ('allowTransparency' in iframe) {
					iframe.allowTransparency = "true";
				}

				if (!settings.get('scrolling')) {
					iframe.scrolling = "no";
				}
				
				$(iframe)
					.attr({
						src: settings.get('href'),
						name: (new Date()).getTime(), // give the iframe a unique name to prevent caching
						'class': prefix + 'Iframe',
						allowFullScreen : true // allow HTML5 video to go fullscreen
					})
					.one('load', complete)
					.appendTo($loaded);
				
				$events.one(event_purge, function () {
					iframe.src = "//about:blank";
				});

				if (settings.get('fastIframe')) {
					$(iframe).trigger('load');
				}
			} else {
				complete();
			}
			
			if (settings.get('transition') === 'fade') {
				$box.fadeTo(speed, 1, removeFilter);
			} else {
				removeFilter();
			}
		};
		
		if (settings.get('transition') === 'fade') {
			$box.fadeTo(speed, 0, function () {
				publicMethod.position(0, callback);
			});
		} else {
			publicMethod.position(speed, callback);
		}
	};

	function load () {
		var href, setResize, prep = publicMethod.prep, $inline, request = ++requests;
		
		active = true;
		
		photo = false;
		
		trigger(event_purge);
		trigger(event_load);
		settings.get('onLoad');
		
		settings.h = settings.get('height') ?
				setSize(settings.get('height'), 'y') - loadedHeight - interfaceHeight :
				settings.get('innerHeight') && setSize(settings.get('innerHeight'), 'y');
		
		settings.w = settings.get('width') ?
				setSize(settings.get('width'), 'x') - loadedWidth - interfaceWidth :
				settings.get('innerWidth') && setSize(settings.get('innerWidth'), 'x');
		
		// Sets the minimum dimensions for use in image scaling
		settings.mw = settings.w;
		settings.mh = settings.h;
		
		// Re-evaluate the minimum width and height based on maxWidth and maxHeight values.
		// If the width or height exceed the maxWidth or maxHeight, use the maximum values instead.
		if (settings.get('maxWidth')) {
			settings.mw = setSize(settings.get('maxWidth'), 'x') - loadedWidth - interfaceWidth;
			settings.mw = settings.w && settings.w < settings.mw ? settings.w : settings.mw;
		}
		if (settings.get('maxHeight')) {
			settings.mh = setSize(settings.get('maxHeight'), 'y') - loadedHeight - interfaceHeight;
			settings.mh = settings.h && settings.h < settings.mh ? settings.h : settings.mh;
		}
		
		href = settings.get('href');
		
		loadingTimer = setTimeout(function () {
			$loadingOverlay.show();
		}, 100);
		
		if (settings.get('inline')) {
			var $target = $(href);
			// Inserts an empty placeholder where inline content is being pulled from.
			// An event is bound to put inline content back when Colorbox closes or loads new content.
			$inline = $('<div>').hide().insertBefore($target);

			$events.one(event_purge, function () {
				$inline.replaceWith($target);
			});

			prep($target);
		} else if (settings.get('iframe')) {
			// IFrame element won't be added to the DOM until it is ready to be displayed,
			// to avoid problems with DOM-ready JS that might be trying to run in that iframe.
			prep(" ");
		} else if (settings.get('html')) {
			prep(settings.get('html'));
		} else if (isImage(settings, href)) {

			href = retinaUrl(settings, href);

			photo = new Image();

			$(photo)
			.addClass(prefix + 'Photo')
			.bind('error',function () {
				prep($tag(div, 'Error').html(settings.get('imgError')));
			})
			.one('load', function () {
				if (request !== requests) {
					return;
				}

				// A small pause because some browsers will occassionaly report a 
				// img.width and img.height of zero immediately after the img.onload fires
				setTimeout(function(){
					var percent;

					$.each(['alt', 'longdesc', 'aria-describedby'], function(i,val){
						var attr = $(settings.el).attr(val) || $(settings.el).attr('data-'+val);
						if (attr) {
							photo.setAttribute(val, attr);
						}
					});

					if (settings.get('retinaImage') && window.devicePixelRatio > 1) {
						photo.height = photo.height / window.devicePixelRatio;
						photo.width = photo.width / window.devicePixelRatio;
					}

					if (settings.get('scalePhotos')) {
						setResize = function () {
							photo.height -= photo.height * percent;
							photo.width -= photo.width * percent;
						};
						if (settings.mw && photo.width > settings.mw) {
							percent = (photo.width - settings.mw) / photo.width;
							setResize();
						}
						if (settings.mh && photo.height > settings.mh) {
							percent = (photo.height - settings.mh) / photo.height;
							setResize();
						}
					}
					
					if (settings.h) {
						photo.style.marginTop = Math.max(settings.mh - photo.height, 0) / 2 + 'px';
					}
					
					if ($related[1] && (settings.get('loop') || $related[index + 1])) {
						photo.style.cursor = 'pointer';
						photo.onclick = function () {
							publicMethod.next();
						};
					}

					photo.style.width = photo.width + 'px';
					photo.style.height = photo.height + 'px';
					prep(photo);
				}, 1);
			});
			
			photo.src = href;

		} else if (href) {
			$loadingBay.load(href, settings.get('data'), function (data, status) {
				if (request === requests) {
					prep(status === 'error' ? $tag(div, 'Error').html(settings.get('xhrError')) : $(this).contents());
				}
			});
		}
	}
		
	// Navigates to the next page/image in a set.
	publicMethod.next = function () {
		if (!active && $related[1] && (settings.get('loop') || $related[index + 1])) {
			index = getIndex(1);
			launch($related[index]);
		}
	};
	
	publicMethod.prev = function () {
		if (!active && $related[1] && (settings.get('loop') || index)) {
			index = getIndex(-1);
			launch($related[index]);
		}
	};

	// Note: to use this within an iframe use the following format: parent.jQuery.colorbox.close();
	publicMethod.close = function () {
		if (open && !closing) {
			
			closing = true;
			open = false;
			trigger(event_cleanup);
			settings.get('onCleanup');
			$window.unbind('.' + prefix);
			$overlay.fadeTo(settings.get('fadeOut') || 0, 0);
			
			$box.stop().fadeTo(settings.get('fadeOut') || 0, 0, function () {
				$box.hide();
				$overlay.hide();
				trigger(event_purge);
				$loaded.remove();
				
				setTimeout(function () {
					closing = false;
					trigger(event_closed);
					settings.get('onClosed');
				}, 1);
			});
		}
	};

	// Removes changes Colorbox made to the document, but does not remove the plugin.
	publicMethod.remove = function () {
		if (!$box) { return; }

		$box.stop();
		$[colorbox].close();
		$box.stop(false, true).remove();
		$overlay.remove();
		closing = false;
		$box = null;
		$('.' + boxElement)
			.removeData(colorbox)
			.removeClass(boxElement);

		$(document).unbind('click.'+prefix).unbind('keydown.'+prefix);
	};

	// A method for fetching the current element Colorbox is referencing.
	// returns a jQuery object.
	publicMethod.element = function () {
		return $(settings.el);
	};

	publicMethod.settings = defaults;

}(jQuery, document, window));


// ════ https://www.starbucks.co.jp/common/js/flipsnap.min.js?ver=20141001 ════
/**
 * flipsnap.js
 *
 * @version  0.6.2
 * @url http://pxgrid.github.com/js-flipsnap/
 *
 * Copyright 2011 PixelGrid, Inc.
 * Licensed under the MIT License:
 * http://www.opensource.org/licenses/mit-license.php
 */
(function(e,t,n){function h(e,t){return this instanceof h?this.init(e,t):new h(e,t)}function p(e,t){return e.changedTouches?e.changedTouches[0][t]:e[t]}function d(e){return y(e,function(e){return r.style[e]!==n})}function v(e,t,r){var o=s[t];o?e[o]=r:e[t]!==n?(s[t]=t,e[t]=r):y(i,function(i){var o=g(i)+g(t);if(e[o]!==n)return s[t]=o,e[o]=r,!0})}function m(e){if(r.style[e]!==n)return e;var t;return y(i,function(i){var s=g(i)+g(e);if(r.style[s]!==n)return t="-"+i+"-"+e,!0}),t}function g(e){return e.charAt(0).toUpperCase()+e.substr(1)}function y(e,t){for(var n=0,r=e.length;n<r;n++)if(t(e[n],n))return!0;return!1}function b(e,t,n,r){var i=Math.abs(e-n),s=Math.abs(t-r),o=Math.sqrt(Math.pow(i,2)+Math.pow(s,2));return{x:i,y:s,z:o}}function w(e){var t=e.y/e.z,n=Math.acos(t);return 180/(Math.PI/n)}var r=t.createElement("div"),i=["webkit","moz","o","ms"],s={},o=h.support={},u=!1,a=5,f=55;o.transform3d=d(["perspectiveProperty","WebkitPerspective","MozPerspective","OPerspective","msPerspective"]),o.transform=d(["transformProperty","WebkitTransform","MozTransform","OTransform","msTransform"]),o.transition=d(["transitionProperty","WebkitTransitionProperty","MozTransitionProperty","OTransitionProperty","msTransitionProperty"]),o.addEventListener="addEventListener"in e,o.mspointer=e.navigator.msPointerEnabled,o.cssAnimation=(o.transform3d||o.transform)&&o.transition;var l=["touch","mouse"],c={start:{touch:"touchstart",mouse:"mousedown"},move:{touch:"touchmove",mouse:"mousemove"},end:{touch:"touchend",mouse:"mouseup"}};o.addEventListener&&(t.addEventListener("gesturestart",function(){u=!0}),t.addEventListener("gestureend",function(){u=!1})),h.prototype.init=function(e,r){var i=this;i.element=e,typeof e=="string"&&(i.element=t.querySelector(e));if(!i.element)throw new Error("element not found");return o.mspointer&&(i.element.style.msTouchAction="pan-y"),r=r||{},i.distance=r.distance,i.maxPoint=r.maxPoint,i.disableTouch=r.disableTouch===n?!1:r.disableTouch,i.disable3d=r.disable3d===n?!1:r.disable3d,i.transitionDuration=r.transitionDuration===n?"350ms":r.transitionDuration+"ms",i.currentPoint=0,i.currentX=0,i.animation=!1,i.use3d=o.transform3d,i.disable3d===!0&&(i.use3d=!1),o.cssAnimation?i._setStyle({transitionProperty:m("transform"),transitionTimingFunction:"cubic-bezier(0,0,0.25,1)",transitionDuration:"0ms",transform:i._getTranslate(0)}):i._setStyle({position:"relative",left:"0px"}),i.refresh(),l.forEach(function(e){i.element.addEventListener(c.start[e],i,!1)}),i},h.prototype.handleEvent=function(e){var t=this;switch(e.type){case c.start.touch:t._touchStart(e,"touch");break;case c.start.mouse:t._touchStart(e,"mouse");break;case c.move.touch:t._touchMove(e,"touch");break;case c.move.mouse:t._touchMove(e,"mouse");break;case c.end.touch:t._touchEnd(e,"touch");break;case c.end.mouse:t._touchEnd(e,"mouse");break;case"click":t._click(e)}},h.prototype.refresh=function(){var e=this;e._maxPoint=e.maxPoint===n?function(){var t=e.element.childNodes,n=-1,r=0,i=t.length,s;for(;r<i;r++)s=t[r],s.nodeType===1&&n++;return n}():e.maxPoint,e.distance===n?e._maxPoint<0?e._distance=0:e._distance=e.element.scrollWidth/(e._maxPoint+1):e._distance=e.distance,e._maxX=-e._distance*e._maxPoint,e.moveToPoint()},h.prototype.hasNext=function(){var e=this;return e.currentPoint<e._maxPoint},h.prototype.hasPrev=function(){var e=this;return e.currentPoint>0},h.prototype.toNext=function(e){var t=this;if(!t.hasNext())return;t.moveToPoint(t.currentPoint+1,e)},h.prototype.toPrev=function(e){var t=this;if(!t.hasPrev())return;t.moveToPoint(t.currentPoint-1,e)},h.prototype.moveToPoint=function(e,t){var r=this;t=t===n?r.transitionDuration:t+"ms";var i=r.currentPoint;e===n&&(e=r.currentPoint),e<0?r.currentPoint=0:e>r._maxPoint?r.currentPoint=r._maxPoint:r.currentPoint=parseInt(e,10),o.cssAnimation?r._setStyle({transitionDuration:t}):r.animation=!0,r._setX(-r.currentPoint*r._distance,t),i!==r.currentPoint&&(r._triggerEvent("fsmoveend",!0,!1),r._triggerEvent("fspointmove",!0,!1))},h.prototype._setX=function(e,t){var n=this;n.currentX=e,o.cssAnimation?n.element.style[s.transform]=n._getTranslate(e):n.animation?n._animate(e,t||n.transitionDuration):n.element.style.left=e+"px"},h.prototype._touchStart=function(e,n){var r=this;if(r.disableTouch||r.scrolling||u)return;r.element.addEventListener(c.move[n],r,!1),t.addEventListener(c.end[n],r,!1);var i=e.target.tagName;n==="mouse"&&i!=="SELECT"&&i!=="INPUT"&&i!=="TEXTAREA"&&i!=="BUTTON"&&e.preventDefault(),o.cssAnimation?r._setStyle({transitionDuration:"0ms"}):r.animation=!1,r.scrolling=!0,r.moveReady=!1,r.startPageX=p(e,"pageX"),r.startPageY=p(e,"pageY"),r.basePageX=r.startPageX,r.directionX=0,r.startTime=e.timeStamp,r._triggerEvent("fstouchstart",!0,!1)},h.prototype._touchMove=function(e,t){var n=this;if(!n.scrolling||u)return;var r=p(e,"pageX"),i=p(e,"pageY"),s,o;if(n.moveReady){e.preventDefault(),s=r-n.basePageX,o=n.currentX+s;if(o>=0||o<n._maxX)o=Math.round(n.currentX+s/3);n.directionX=s===0?n.directionX:s>0?-1:1;var l=!n._triggerEvent("fstouchmove",!0,!0,{delta:s,direction:n.directionX});l?n._touchAfter({moved:!1,originalPoint:n.currentPoint,newPoint:n.currentPoint,cancelled:!0}):n._setX(o)}else{var c=b(n.startPageX,n.startPageY,r,i);c.z>a&&(w(c)>f?(e.preventDefault(),n.moveReady=!0,n.element.addEventListener("click",n,!0)):n.scrolling=!1)}n.basePageX=r},h.prototype._touchEnd=function(e,n){var r=this;r.element.removeEventListener(c.move[n],r,!1),t.removeEventListener(c.end[n],r,!1);if(!r.scrolling)return;var i=-r.currentX/r._distance;i=r.directionX>0?Math.ceil(i):r.directionX<0?Math.floor(i):Math.round(i),i<0?i=0:i>r._maxPoint&&(i=r._maxPoint),r._touchAfter({moved:i!==r.currentPoint,originalPoint:r.currentPoint,newPoint:i,cancelled:!1}),r.moveToPoint(i)},h.prototype._click=function(e){var t=this;e.stopPropagation(),e.preventDefault()},h.prototype._touchAfter=function(e){var t=this;t.scrolling=!1,t.moveReady=!1,setTimeout(function(){t.element.removeEventListener("click",t,!0)},200),t._triggerEvent("fstouchend",!0,!1,e)},h.prototype._setStyle=function(e){var t=this,n=t.element.style;for(var r in e)v(n,r,e[r])},h.prototype._animate=function(e,t){var n=this,r=n.element,i=+(new Date),s=parseInt(r.style.left,10),o=e,u=parseInt(t,10),a=function(e,t){return-(e/=t)*(e-2)},f=setInterval(function(){var e=new Date-i,t,n;e>u?(clearInterval(f),n=o):(t=a(e,u),n=t*(o-s)+s),r.style.left=n+"px"},10)},h.prototype.destroy=function(){var e=this;l.forEach(function(t){e.element.removeEventListener(c.start[t],e,!1)})},h.prototype._getTranslate=function(e){var t=this;return t.use3d?"translate3d("+e+"px, 0, 0)":"translate("+e+"px, 0)"},h.prototype._triggerEvent=function(e,n,r,i){var s=this,o=t.createEvent("Event");o.initEvent(e,n,r);if(i)for(var u in i)i.hasOwnProperty(u)&&(o[u]=i[u]);return s.element.dispatchEvent(o)},typeof exports=="object"?module.exports=h:typeof define=="function"&&define.amd?define(function(){return h}):e.Flipsnap=h})(window,window.document);

// ════ https://www.starbucks.co.jp/common/js/cart.cartinfo.js?ver=20171208 ════
/**
 * cartinfo.js
 * @modified 2016/4/21
 */
 
(function($, window, document, undefined){
	/*
	 * カートAPIのカプセル化クラス
	 * インスタンスは認証済みのセッションを表現する
	 * CartAPIで利用されるコールバックのcbパラメータはfunction(err, result)の形式で渡す
	 *
	 * @constructor
	 */
	var CartAPI = function(accessToken) {
		this.accessToken = accessToken;
	};
	
	
	CartAPI.dataType = 'json';
	
	
	// IE8, 9
	if (document.uniqueID && typeof window.matchMedia == "undefined") {
			CartAPI.dataType = 'jsonp';
	}
	
	
	CartAPI.publicRequest = function(method, url, data, cb) {
		$.ajax({
			method: method,
			url: url,
			timeout: 10000,
			dataType: CartAPI.dataType,
			data: data,
			success: function(res) {
				cb(null, res);
			},
			error: function(xhr, status) {
				cb(CartAPI.makeError(xhr, status), null);
			}
		});
	};
	
	/*
	 * アクセストークン取得API呼び出し
	 */
	CartAPI.createAccessToken = function(cb) {
		this.publicRequest(
			'GET', 
			// DOMAIN_API + '/api/v1/access_token',
			DOMAIN_API + '/api/v1/visitor_code',
			{}, 
		cb);
	};

	/*
	 * 在庫を取得する
	 */
	CartAPI.getInventories = function(params, cb) {
		// if(location.host === 'www2.starbucks.co.jp'){
		// 	this.publicRequest(
		// 		'GET', 
		// 		'//www2.starbucks.co.jp/_dev/cart/stub_inventory.php', 
		// 		params, 
		// 		cb
		// 	);
		// 	return
		// }

		this.publicRequest(
			'GET', 
			DOMAIN_API_CF + '/api/v1/products/inventories', 
			params, 
			cb
		);
	};
	
	/*
	 * APIの返り値になるエラーを生成する
	 * API固有のエラー、HTTPのエラー、jQuery Ajaxに関するエラーの3タイプをtype属性で見分けられる
	 * 各エラーの内容については各種ドキュメントを参考
	 */
	CartAPI.makeError = function(xhr, status) {
		if (status == 'error') {
			var res = xhr.responseJSON;
			if (xhr.status == 422) {
				return {
					type: 'APIError',
					code : res.code,
					message: res.message
				};
			} else {
				return {
					type: 'HTTPError',
					code: xhr.status,
					message: xhr.statusText
				};
			}
		} else {
			return {
				type: 'AjaxError',
				status: status,
				message: status
			};
		}
	}
	
	CartAPI.prototype = {
		/*
		 * API呼び出しのラッパー
		 */
		request: function(method, url, data, cb) {

			//☆
			// var auth = 'Token token=' + this.accessToken;

			// 緊急対応
			if(!data.quantity) { data.quantity = 1; }

			//☆
			$.ajax({
				method: method,
				url: url,
				timeout: 10000,
				dataType: 'json',
				contentType: 'application/json',
				data: JSON.stringify(data),
				xhrFields: {
					withCredentials: true
				},
				success: function(res) {
					cb(null, res);
				},
				error: function(xhr, status) {
					cb(CartAPI.makeError(xhr, status), null)
				}
			});

			// $.ajax({
			// 	method: method,
			// 	url: url,
			// 	timeout: 10000,
			// 	dataType: 'json',
			// 	data: data,
			// 	beforeSend: function(xhr) {
			// 		xhr.setRequestHeader('Authorization', auth);
			// 	},
			// 	success: function(res) {
			// 		cb(null, res);
			// 	},
			// 	error: function(xhr, status) {
			// 		cb(CartAPI.makeError(xhr, status), null);
			// 	}
			// });

		},
		
		/*
		 * アクセストークンを削除する
		 */
		deleteAccessToken: function(cb) {
			this.request(
				'DELETE',
				DOMAIN_API + '/api/v1/access_token',
				{},
				cb
			);
		},
		
		/*
		 * カートに商品を入れる
		 */
		addProduct: function(params, cb) {
			this.request(
				'POST',
				DOMAIN_API + '/api/v1/cart/products',
				params,
				cb
			);
		}
	};
	
	
	/**
		* カートのセッションを管理するクラス
		* セッションはAPI呼び出しで取得され、初期化時にクッキーから復元される
		* セッション情報の取得にはget, セッションの取得にはsessionメソッドを使う
		* セッションは期限によって、あらゆるタイミングで取得に失敗する可能性がある
		* 取得に失敗した場合は、loadによって、新規取得する必要がある
		* load呼び出しによって新規アクセストークンが獲得された場合、内部でクッキーに情報を保存する
		*/
	var CartInfo = {
		COOKIE_DOMAIN: 'starbucks.co.jp',
		COOKIE_NAME_TOKEN: 'sbj_ols_cart_token',
		COOKIE_NAME_EXPIRES: 'sbj_ols_cart_token_expire',
		COOKIE_NAME_TOTAL_QUANTITY: 'sbj_ols_cart_count',
				
		init: function() {
			this.domain = document.domain.indexOf(this.COOKIE_DOMAIN) != -1 ? ('.' + this.COOKIE_DOMAIN) : null;
			this.env = DOMAIN_API == 'https://cart.starbucks.co.jp' ? 'production' : 'staging';
			this.locked = false;
			this.cart = null;
			this.reload();
		},
		
		/**
		 * 新規セッションの取得
		 */
		load: function(cb) {
			if (this.locked) return false;
			this.locked = true;
			
			CartAPI.createAccessToken(function(err, res) {
				if (err) {
					cb(err);
				} else {
					var cart = {
						// token: res.token, //☆
						token: res.visitor_code,
						expires: new Date(res.expire_at),
						totalQuantity: 0
					};

					CartInfo.save(cart);
					cb(null, cart);
				}
				CartInfo.locked = false;
			});
			
			return true;
		},
		
		/**
		 * セッションの復元
		 */
		reload: function() {
			this.cart = null;
			
			var cookies = this._cookies();
			var token = cookies[this.COOKIE_NAME_TOKEN + '_' + this.env];
			var expires = cookies[this.COOKIE_NAME_EXPIRES + '_' + this.env];
			var count = cookies[this.COOKIE_NAME_TOTAL_QUANTITY + '_' + this.env];

			if (!token || !expires || !count) return null;

			expires = expires.replace(/(%2B|\+)/g, ' ')

			var cart = {
				token: token,
				expires: new Date(expires),
				totalQuantity: parseInt(count, 10)
			};

			// カート情報の内容が正しいフォーマットか検証
			if (isNaN(cart.totalQuantity) || new Date() > cart.expires) return null;
			
			this.cart = cart;

			//secure属性を加えて保存
			CartInfo.save(cart);
			
			return this.cart;
		},
		
		/**
		 * セッション情報の取得
		 */
		get: function() {
			if (this.cart) {
				if (new Date() < this.cart.expires) {
					return this.cart;
				} else {
					this.cart = null;
					return null;
				}
			} else {
				return null;
			}
		},
		
		/**
		 * セッション情報の上書き
		 */
		save: function(cart) {
			if (!this.cart) this.cart = {};
			
			for (var k in cart) {
				this.cart[k] = cart[k];
			}
			
			var pairs = [
				[this.COOKIE_NAME_TOTAL_QUANTITY, this.cart.totalQuantity, this.cart.expires.toUTCString()],
				[this.COOKIE_NAME_TOKEN, this.cart.token, this.cart.expires.toUTCString()],
				[this.COOKIE_NAME_EXPIRES, this.cart.expires.toUTCString(), this.cart.expires.toUTCString()]
			];
			
			$.each(pairs, $.proxy(function(i, p) {
				this._setCookie(p[0], p[1], p[2]);
			}, this));
		},
		
		/**
		 * セッション情報の削除
		 */
		destroy: function() {
			this._setCookie(this.COOKIE_NAME_TOTAL_QUANTITY, '', 'Thu, 01 Jan 1970 00:00:00 GMT');
			this._setCookie(this.COOKIE_NAME_TOKEN, '', 'Thu, 01 Jan 1970 00:00:00 GMT');
			this._setCookie(this.COOKIE_NAME_EXPIRES, '', 'Thu, 01 Jan 1970 00:00:00 GMT');
			this.cart = null;
		},
		
		/*
		 * セッション情報が存在しているか？
		 */
		attached: function() {
			return !!this.get();
		},
				
		/*
		 * APIオブジェクトの取得(アクセストークンが必要無い呼び出し用)
		 */
		api: function() {
			return CartAPI;
		},
		
		/*
		 * APIセッションの取得
		 */
		session: function() {
			if (this.attached()) {
				return new CartAPI(this.get().token);
			} else {
				return null;
			}
		},
		
		/*
		 * クッキーを書き込む
		 */
		_setCookie: function(key, value, expires) {
			key = key + '_' + this.env;
			var cookie = key + '=' + this._encode(value);
			cookie += '; expires=' + expires + '; path=/';
			if (this.domain) cookie += '; domain=' + this.domain;
			cookie += ';secure';
						
			document.cookie = cookie;
		},
		
		/*
		 * クッキーのパーサ
		 */
		_cookies: function() {
			var cookies = {};
			
			if(document.cookie){
				var pairs = document.cookie.split('; ');
				for (var i = 0, l = pairs.length; i != l; i++) {
					var prop = pairs[i].split('=');
					cookies[this._decode(prop[0])] = this._decode(prop[1]);
				}
			}
			
			return cookies;
		},
		
		_encode: function(s) {
			return encodeURIComponent(s).replace(/\%20/g, '+');
		},
		
		_decode: function(s) {
			return decodeURIComponent(s.replace(/\+/g, '%20'));
		}
	};
	
	CartInfo.init();
	
	CartInfo.CartAPI = CartAPI;
	CartInfo.CartInfo = CartInfo;
	
	window.CartInfo = window.CartInfo || CartInfo; // export
}($j1111, window, this.document));

// ════ https://www.starbucks.co.jp/common/js/domain.js?ver=20170213 ════
/**
 * domain.js
 * @modified 2017/01/05
 */

(function($, window, document, undefined){
	
	// カートAPI用
	window.DOMAIN_API = (document.domain === 'www.starbucks.co.jp'
		|| document.domain === 'starbucks.co.jp'
		|| document.domain === 'login.starbucks.co.jp'
		|| document.domain === 'member.starbucks.co.jp'
		|| document.domain === 'store.starbucks.co.jp'
		|| document.domain === 'product.starbucks.co.jp'
		|| document.domain === 'sbcard.starbucks.co.jp' || document.domain === 'card.starbucks.co.jp'
		|| document.domain === 'cart.starbucks.co.jp'
		|| document.domain === 'enq.starbucks.co.jp'
		|| document.domain === 'gift.starbucks.co.jp'
		|| document.domain === 'gac.starbucks.co.jp'
		|| document.domain === 'sbgc.starbucks.co.jp')
		? 'https://cart.starbucks.co.jp'
		: 'https://cart2.starbucks.co.jp';
		
  
  // 在庫問い合わせAPI用(CDN経由)
	window.DOMAIN_API_CF = (document.domain === 'www.starbucks.co.jp'
		|| document.domain === 'starbucks.co.jp'
		|| document.domain === 'login.starbucks.co.jp'
		|| document.domain === 'member.starbucks.co.jp'
		|| document.domain === 'store.starbucks.co.jp'
		|| document.domain === 'product.starbucks.co.jp'
		|| document.domain === 'sbcard.starbucks.co.jp' || document.domain === 'card.starbucks.co.jp'
		|| document.domain === 'cart.starbucks.co.jp'
		|| document.domain === 'enq.starbucks.co.jp'
		|| document.domain === 'gift.starbucks.co.jp'
		|| document.domain === 'gac.starbucks.co.jp'
		|| document.domain === 'sbgc.starbucks.co.jp')
		? 'https://www.starbucks.co.jp'
		: 'https://www2.starbucks.co.jp';
  

	// ログインAPI用など
	window.DOMAIN_WWW_API = (document.domain === 'www.starbucks.co.jp'
		|| document.domain === 'starbucks.co.jp'
		|| document.domain === 'login.starbucks.co.jp'
		|| document.domain === 'member.starbucks.co.jp'
		|| document.domain === 'store.starbucks.co.jp'
		|| document.domain === 'product.starbucks.co.jp'
		|| document.domain === 'sbcard.starbucks.co.jp' || document.domain === 'card.starbucks.co.jp'
		|| document.domain === 'cart.starbucks.co.jp'
		|| document.domain === 'enq.starbucks.co.jp'
		|| document.domain === 'gift.starbucks.co.jp'
		|| document.domain === 'gac.starbucks.co.jp'
		|| document.domain === 'sbgc.starbucks.co.jp')
		? '//www.starbucks.co.jp'
		: (document.domain === 'st.starbucks.co.jp' || document.domain === 'dev.starbucks.co.jp') ? '//dev.starbucks.co.jp' 
		: (document.domain === 'st2.starbucks.co.jp' || document.domain === 'dev2.starbucks.co.jp') ? '//dev2.starbucks.co.jp' 
		: '//www2.starbucks.co.jp';

}(jQuery, window, this.document));

// ════ https://www.starbucks.co.jp/common/js/jquery-1.12.3.min.js?ver=20160920 ════
/*! jQuery v1.12.3 | (c) jQuery Foundation | jquery.org/license */
!function(a,b){"object"==typeof module&&"object"==typeof module.exports?module.exports=a.document?b(a,!0):function(a){if(!a.document)throw new Error("jQuery requires a window with a document");return b(a)}:b(a)}("undefined"!=typeof window?window:this,function(a,b){var c=[],d=a.document,e=c.slice,f=c.concat,g=c.push,h=c.indexOf,i={},j=i.toString,k=i.hasOwnProperty,l={},m="1.12.3",n=function(a,b){return new n.fn.init(a,b)},o=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,p=/^-ms-/,q=/-([\da-z])/gi,r=function(a,b){return b.toUpperCase()};n.fn=n.prototype={jquery:m,constructor:n,selector:"",length:0,toArray:function(){return e.call(this)},get:function(a){return null!=a?0>a?this[a+this.length]:this[a]:e.call(this)},pushStack:function(a){var b=n.merge(this.constructor(),a);return b.prevObject=this,b.context=this.context,b},each:function(a){return n.each(this,a)},map:function(a){return this.pushStack(n.map(this,function(b,c){return a.call(b,c,b)}))},slice:function(){return this.pushStack(e.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},eq:function(a){var b=this.length,c=+a+(0>a?b:0);return this.pushStack(c>=0&&b>c?[this[c]]:[])},end:function(){return this.prevObject||this.constructor()},push:g,sort:c.sort,splice:c.splice},n.extend=n.fn.extend=function(){var a,b,c,d,e,f,g=arguments[0]||{},h=1,i=arguments.length,j=!1;for("boolean"==typeof g&&(j=g,g=arguments[h]||{},h++),"object"==typeof g||n.isFunction(g)||(g={}),h===i&&(g=this,h--);i>h;h++)if(null!=(e=arguments[h]))for(d in e)a=g[d],c=e[d],g!==c&&(j&&c&&(n.isPlainObject(c)||(b=n.isArray(c)))?(b?(b=!1,f=a&&n.isArray(a)?a:[]):f=a&&n.isPlainObject(a)?a:{},g[d]=n.extend(j,f,c)):void 0!==c&&(g[d]=c));return g},n.extend({expando:"jQuery"+(m+Math.random()).replace(/\D/g,""),isReady:!0,error:function(a){throw new Error(a)},noop:function(){},isFunction:function(a){return"function"===n.type(a)},isArray:Array.isArray||function(a){return"array"===n.type(a)},isWindow:function(a){return null!=a&&a==a.window},isNumeric:function(a){var b=a&&a.toString();return!n.isArray(a)&&b-parseFloat(b)+1>=0},isEmptyObject:function(a){var b;for(b in a)return!1;return!0},isPlainObject:function(a){var b;if(!a||"object"!==n.type(a)||a.nodeType||n.isWindow(a))return!1;try{if(a.constructor&&!k.call(a,"constructor")&&!k.call(a.constructor.prototype,"isPrototypeOf"))return!1}catch(c){return!1}if(!l.ownFirst)for(b in a)return k.call(a,b);for(b in a);return void 0===b||k.call(a,b)},type:function(a){return null==a?a+"":"object"==typeof a||"function"==typeof a?i[j.call(a)]||"object":typeof a},globalEval:function(b){b&&n.trim(b)&&(a.execScript||function(b){a.eval.call(a,b)})(b)},camelCase:function(a){return a.replace(p,"ms-").replace(q,r)},nodeName:function(a,b){return a.nodeName&&a.nodeName.toLowerCase()===b.toLowerCase()},each:function(a,b){var c,d=0;if(s(a)){for(c=a.length;c>d;d++)if(b.call(a[d],d,a[d])===!1)break}else for(d in a)if(b.call(a[d],d,a[d])===!1)break;return a},trim:function(a){return null==a?"":(a+"").replace(o,"")},makeArray:function(a,b){var c=b||[];return null!=a&&(s(Object(a))?n.merge(c,"string"==typeof a?[a]:a):g.call(c,a)),c},inArray:function(a,b,c){var d;if(b){if(h)return h.call(b,a,c);for(d=b.length,c=c?0>c?Math.max(0,d+c):c:0;d>c;c++)if(c in b&&b[c]===a)return c}return-1},merge:function(a,b){var c=+b.length,d=0,e=a.length;while(c>d)a[e++]=b[d++];if(c!==c)while(void 0!==b[d])a[e++]=b[d++];return a.length=e,a},grep:function(a,b,c){for(var d,e=[],f=0,g=a.length,h=!c;g>f;f++)d=!b(a[f],f),d!==h&&e.push(a[f]);return e},map:function(a,b,c){var d,e,g=0,h=[];if(s(a))for(d=a.length;d>g;g++)e=b(a[g],g,c),null!=e&&h.push(e);else for(g in a)e=b(a[g],g,c),null!=e&&h.push(e);return f.apply([],h)},guid:1,proxy:function(a,b){var c,d,f;return"string"==typeof b&&(f=a[b],b=a,a=f),n.isFunction(a)?(c=e.call(arguments,2),d=function(){return a.apply(b||this,c.concat(e.call(arguments)))},d.guid=a.guid=a.guid||n.guid++,d):void 0},now:function(){return+new Date},support:l}),"function"==typeof Symbol&&(n.fn[Symbol.iterator]=c[Symbol.iterator]),n.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(a,b){i["[object "+b+"]"]=b.toLowerCase()});function s(a){var b=!!a&&"length"in a&&a.length,c=n.type(a);return"function"===c||n.isWindow(a)?!1:"array"===c||0===b||"number"==typeof b&&b>0&&b-1 in a}var t=function(a){var b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u="sizzle"+1*new Date,v=a.document,w=0,x=0,y=ga(),z=ga(),A=ga(),B=function(a,b){return a===b&&(l=!0),0},C=1<<31,D={}.hasOwnProperty,E=[],F=E.pop,G=E.push,H=E.push,I=E.slice,J=function(a,b){for(var c=0,d=a.length;d>c;c++)if(a[c]===b)return c;return-1},K="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",L="[\\x20\\t\\r\\n\\f]",M="(?:\\\\.|[\\w-]|[^\\x00-\\xa0])+",N="\\["+L+"*("+M+")(?:"+L+"*([*^$|!~]?=)"+L+"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|("+M+"))|)"+L+"*\\]",O=":("+M+")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|"+N+")*)|.*)\\)|)",P=new RegExp(L+"+","g"),Q=new RegExp("^"+L+"+|((?:^|[^\\\\])(?:\\\\.)*)"+L+"+$","g"),R=new RegExp("^"+L+"*,"+L+"*"),S=new RegExp("^"+L+"*([>+~]|"+L+")"+L+"*"),T=new RegExp("="+L+"*([^\\]'\"]*?)"+L+"*\\]","g"),U=new RegExp(O),V=new RegExp("^"+M+"$"),W={ID:new RegExp("^#("+M+")"),CLASS:new RegExp("^\\.("+M+")"),TAG:new RegExp("^("+M+"|[*])"),ATTR:new RegExp("^"+N),PSEUDO:new RegExp("^"+O),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+L+"*(even|odd|(([+-]|)(\\d*)n|)"+L+"*(?:([+-]|)"+L+"*(\\d+)|))"+L+"*\\)|)","i"),bool:new RegExp("^(?:"+K+")$","i"),needsContext:new RegExp("^"+L+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+L+"*((?:-\\d)?\\d*)"+L+"*\\)|)(?=[^-]|$)","i")},X=/^(?:input|select|textarea|button)$/i,Y=/^h\d$/i,Z=/^[^{]+\{\s*\[native \w/,$=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_=/[+~]/,aa=/'|\\/g,ba=new RegExp("\\\\([\\da-f]{1,6}"+L+"?|("+L+")|.)","ig"),ca=function(a,b,c){var d="0x"+b-65536;return d!==d||c?b:0>d?String.fromCharCode(d+65536):String.fromCharCode(d>>10|55296,1023&d|56320)},da=function(){m()};try{H.apply(E=I.call(v.childNodes),v.childNodes),E[v.childNodes.length].nodeType}catch(ea){H={apply:E.length?function(a,b){G.apply(a,I.call(b))}:function(a,b){var c=a.length,d=0;while(a[c++]=b[d++]);a.length=c-1}}}function fa(a,b,d,e){var f,h,j,k,l,o,r,s,w=b&&b.ownerDocument,x=b?b.nodeType:9;if(d=d||[],"string"!=typeof a||!a||1!==x&&9!==x&&11!==x)return d;if(!e&&((b?b.ownerDocument||b:v)!==n&&m(b),b=b||n,p)){if(11!==x&&(o=$.exec(a)))if(f=o[1]){if(9===x){if(!(j=b.getElementById(f)))return d;if(j.id===f)return d.push(j),d}else if(w&&(j=w.getElementById(f))&&t(b,j)&&j.id===f)return d.push(j),d}else{if(o[2])return H.apply(d,b.getElementsByTagName(a)),d;if((f=o[3])&&c.getElementsByClassName&&b.getElementsByClassName)return H.apply(d,b.getElementsByClassName(f)),d}if(c.qsa&&!A[a+" "]&&(!q||!q.test(a))){if(1!==x)w=b,s=a;else if("object"!==b.nodeName.toLowerCase()){(k=b.getAttribute("id"))?k=k.replace(aa,"\\$&"):b.setAttribute("id",k=u),r=g(a),h=r.length,l=V.test(k)?"#"+k:"[id='"+k+"']";while(h--)r[h]=l+" "+qa(r[h]);s=r.join(","),w=_.test(a)&&oa(b.parentNode)||b}if(s)try{return H.apply(d,w.querySelectorAll(s)),d}catch(y){}finally{k===u&&b.removeAttribute("id")}}}return i(a.replace(Q,"$1"),b,d,e)}function ga(){var a=[];function b(c,e){return a.push(c+" ")>d.cacheLength&&delete b[a.shift()],b[c+" "]=e}return b}function ha(a){return a[u]=!0,a}function ia(a){var b=n.createElement("div");try{return!!a(b)}catch(c){return!1}finally{b.parentNode&&b.parentNode.removeChild(b),b=null}}function ja(a,b){var c=a.split("|"),e=c.length;while(e--)d.attrHandle[c[e]]=b}function ka(a,b){var c=b&&a,d=c&&1===a.nodeType&&1===b.nodeType&&(~b.sourceIndex||C)-(~a.sourceIndex||C);if(d)return d;if(c)while(c=c.nextSibling)if(c===b)return-1;return a?1:-1}function la(a){return function(b){var c=b.nodeName.toLowerCase();return"input"===c&&b.type===a}}function ma(a){return function(b){var c=b.nodeName.toLowerCase();return("input"===c||"button"===c)&&b.type===a}}function na(a){return ha(function(b){return b=+b,ha(function(c,d){var e,f=a([],c.length,b),g=f.length;while(g--)c[e=f[g]]&&(c[e]=!(d[e]=c[e]))})})}function oa(a){return a&&"undefined"!=typeof a.getElementsByTagName&&a}c=fa.support={},f=fa.isXML=function(a){var b=a&&(a.ownerDocument||a).documentElement;return b?"HTML"!==b.nodeName:!1},m=fa.setDocument=function(a){var b,e,g=a?a.ownerDocument||a:v;return g!==n&&9===g.nodeType&&g.documentElement?(n=g,o=n.documentElement,p=!f(n),(e=n.defaultView)&&e.top!==e&&(e.addEventListener?e.addEventListener("unload",da,!1):e.attachEvent&&e.attachEvent("onunload",da)),c.attributes=ia(function(a){return a.className="i",!a.getAttribute("className")}),c.getElementsByTagName=ia(function(a){return a.appendChild(n.createComment("")),!a.getElementsByTagName("*").length}),c.getElementsByClassName=Z.test(n.getElementsByClassName),c.getById=ia(function(a){return o.appendChild(a).id=u,!n.getElementsByName||!n.getElementsByName(u).length}),c.getById?(d.find.ID=function(a,b){if("undefined"!=typeof b.getElementById&&p){var c=b.getElementById(a);return c?[c]:[]}},d.filter.ID=function(a){var b=a.replace(ba,ca);return function(a){return a.getAttribute("id")===b}}):(delete d.find.ID,d.filter.ID=function(a){var b=a.replace(ba,ca);return function(a){var c="undefined"!=typeof a.getAttributeNode&&a.getAttributeNode("id");return c&&c.value===b}}),d.find.TAG=c.getElementsByTagName?function(a,b){return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(a):c.qsa?b.querySelectorAll(a):void 0}:function(a,b){var c,d=[],e=0,f=b.getElementsByTagName(a);if("*"===a){while(c=f[e++])1===c.nodeType&&d.push(c);return d}return f},d.find.CLASS=c.getElementsByClassName&&function(a,b){return"undefined"!=typeof b.getElementsByClassName&&p?b.getElementsByClassName(a):void 0},r=[],q=[],(c.qsa=Z.test(n.querySelectorAll))&&(ia(function(a){o.appendChild(a).innerHTML="<a id='"+u+"'></a><select id='"+u+"-\r\\' msallowcapture=''><option selected=''></option></select>",a.querySelectorAll("[msallowcapture^='']").length&&q.push("[*^$]="+L+"*(?:''|\"\")"),a.querySelectorAll("[selected]").length||q.push("\\["+L+"*(?:value|"+K+")"),a.querySelectorAll("[id~="+u+"-]").length||q.push("~="),a.querySelectorAll(":checked").length||q.push(":checked"),a.querySelectorAll("a#"+u+"+*").length||q.push(".#.+[+~]")}),ia(function(a){var b=n.createElement("input");b.setAttribute("type","hidden"),a.appendChild(b).setAttribute("name","D"),a.querySelectorAll("[name=d]").length&&q.push("name"+L+"*[*^$|!~]?="),a.querySelectorAll(":enabled").length||q.push(":enabled",":disabled"),a.querySelectorAll("*,:x"),q.push(",.*:")})),(c.matchesSelector=Z.test(s=o.matches||o.webkitMatchesSelector||o.mozMatchesSelector||o.oMatchesSelector||o.msMatchesSelector))&&ia(function(a){c.disconnectedMatch=s.call(a,"div"),s.call(a,"[s!='']:x"),r.push("!=",O)}),q=q.length&&new RegExp(q.join("|")),r=r.length&&new RegExp(r.join("|")),b=Z.test(o.compareDocumentPosition),t=b||Z.test(o.contains)?function(a,b){var c=9===a.nodeType?a.documentElement:a,d=b&&b.parentNode;return a===d||!(!d||1!==d.nodeType||!(c.contains?c.contains(d):a.compareDocumentPosition&&16&a.compareDocumentPosition(d)))}:function(a,b){if(b)while(b=b.parentNode)if(b===a)return!0;return!1},B=b?function(a,b){if(a===b)return l=!0,0;var d=!a.compareDocumentPosition-!b.compareDocumentPosition;return d?d:(d=(a.ownerDocument||a)===(b.ownerDocument||b)?a.compareDocumentPosition(b):1,1&d||!c.sortDetached&&b.compareDocumentPosition(a)===d?a===n||a.ownerDocument===v&&t(v,a)?-1:b===n||b.ownerDocument===v&&t(v,b)?1:k?J(k,a)-J(k,b):0:4&d?-1:1)}:function(a,b){if(a===b)return l=!0,0;var c,d=0,e=a.parentNode,f=b.parentNode,g=[a],h=[b];if(!e||!f)return a===n?-1:b===n?1:e?-1:f?1:k?J(k,a)-J(k,b):0;if(e===f)return ka(a,b);c=a;while(c=c.parentNode)g.unshift(c);c=b;while(c=c.parentNode)h.unshift(c);while(g[d]===h[d])d++;return d?ka(g[d],h[d]):g[d]===v?-1:h[d]===v?1:0},n):n},fa.matches=function(a,b){return fa(a,null,null,b)},fa.matchesSelector=function(a,b){if((a.ownerDocument||a)!==n&&m(a),b=b.replace(T,"='$1']"),c.matchesSelector&&p&&!A[b+" "]&&(!r||!r.test(b))&&(!q||!q.test(b)))try{var d=s.call(a,b);if(d||c.disconnectedMatch||a.document&&11!==a.document.nodeType)return d}catch(e){}return fa(b,n,null,[a]).length>0},fa.contains=function(a,b){return(a.ownerDocument||a)!==n&&m(a),t(a,b)},fa.attr=function(a,b){(a.ownerDocument||a)!==n&&m(a);var e=d.attrHandle[b.toLowerCase()],f=e&&D.call(d.attrHandle,b.toLowerCase())?e(a,b,!p):void 0;return void 0!==f?f:c.attributes||!p?a.getAttribute(b):(f=a.getAttributeNode(b))&&f.specified?f.value:null},fa.error=function(a){throw new Error("Syntax error, unrecognized expression: "+a)},fa.uniqueSort=function(a){var b,d=[],e=0,f=0;if(l=!c.detectDuplicates,k=!c.sortStable&&a.slice(0),a.sort(B),l){while(b=a[f++])b===a[f]&&(e=d.push(f));while(e--)a.splice(d[e],1)}return k=null,a},e=fa.getText=function(a){var b,c="",d=0,f=a.nodeType;if(f){if(1===f||9===f||11===f){if("string"==typeof a.textContent)return a.textContent;for(a=a.firstChild;a;a=a.nextSibling)c+=e(a)}else if(3===f||4===f)return a.nodeValue}else while(b=a[d++])c+=e(b);return c},d=fa.selectors={cacheLength:50,createPseudo:ha,match:W,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(a){return a[1]=a[1].replace(ba,ca),a[3]=(a[3]||a[4]||a[5]||"").replace(ba,ca),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)},CHILD:function(a){return a[1]=a[1].toLowerCase(),"nth"===a[1].slice(0,3)?(a[3]||fa.error(a[0]),a[4]=+(a[4]?a[5]+(a[6]||1):2*("even"===a[3]||"odd"===a[3])),a[5]=+(a[7]+a[8]||"odd"===a[3])):a[3]&&fa.error(a[0]),a},PSEUDO:function(a){var b,c=!a[6]&&a[2];return W.CHILD.test(a[0])?null:(a[3]?a[2]=a[4]||a[5]||"":c&&U.test(c)&&(b=g(c,!0))&&(b=c.indexOf(")",c.length-b)-c.length)&&(a[0]=a[0].slice(0,b),a[2]=c.slice(0,b)),a.slice(0,3))}},filter:{TAG:function(a){var b=a.replace(ba,ca).toLowerCase();return"*"===a?function(){return!0}:function(a){return a.nodeName&&a.nodeName.toLowerCase()===b}},CLASS:function(a){var b=y[a+" "];return b||(b=new RegExp("(^|"+L+")"+a+"("+L+"|$)"))&&y(a,function(a){return b.test("string"==typeof a.className&&a.className||"undefined"!=typeof a.getAttribute&&a.getAttribute("class")||"")})},ATTR:function(a,b,c){return function(d){var e=fa.attr(d,a);return null==e?"!="===b:b?(e+="","="===b?e===c:"!="===b?e!==c:"^="===b?c&&0===e.indexOf(c):"*="===b?c&&e.indexOf(c)>-1:"$="===b?c&&e.slice(-c.length)===c:"~="===b?(" "+e.replace(P," ")+" ").indexOf(c)>-1:"|="===b?e===c||e.slice(0,c.length+1)===c+"-":!1):!0}},CHILD:function(a,b,c,d,e){var f="nth"!==a.slice(0,3),g="last"!==a.slice(-4),h="of-type"===b;return 1===d&&0===e?function(a){return!!a.parentNode}:function(b,c,i){var j,k,l,m,n,o,p=f!==g?"nextSibling":"previousSibling",q=b.parentNode,r=h&&b.nodeName.toLowerCase(),s=!i&&!h,t=!1;if(q){if(f){while(p){m=b;while(m=m[p])if(h?m.nodeName.toLowerCase()===r:1===m.nodeType)return!1;o=p="only"===a&&!o&&"nextSibling"}return!0}if(o=[g?q.firstChild:q.lastChild],g&&s){m=q,l=m[u]||(m[u]={}),k=l[m.uniqueID]||(l[m.uniqueID]={}),j=k[a]||[],n=j[0]===w&&j[1],t=n&&j[2],m=n&&q.childNodes[n];while(m=++n&&m&&m[p]||(t=n=0)||o.pop())if(1===m.nodeType&&++t&&m===b){k[a]=[w,n,t];break}}else if(s&&(m=b,l=m[u]||(m[u]={}),k=l[m.uniqueID]||(l[m.uniqueID]={}),j=k[a]||[],n=j[0]===w&&j[1],t=n),t===!1)while(m=++n&&m&&m[p]||(t=n=0)||o.pop())if((h?m.nodeName.toLowerCase()===r:1===m.nodeType)&&++t&&(s&&(l=m[u]||(m[u]={}),k=l[m.uniqueID]||(l[m.uniqueID]={}),k[a]=[w,t]),m===b))break;return t-=e,t===d||t%d===0&&t/d>=0}}},PSEUDO:function(a,b){var c,e=d.pseudos[a]||d.setFilters[a.toLowerCase()]||fa.error("unsupported pseudo: "+a);return e[u]?e(b):e.length>1?(c=[a,a,"",b],d.setFilters.hasOwnProperty(a.toLowerCase())?ha(function(a,c){var d,f=e(a,b),g=f.length;while(g--)d=J(a,f[g]),a[d]=!(c[d]=f[g])}):function(a){return e(a,0,c)}):e}},pseudos:{not:ha(function(a){var b=[],c=[],d=h(a.replace(Q,"$1"));return d[u]?ha(function(a,b,c,e){var f,g=d(a,null,e,[]),h=a.length;while(h--)(f=g[h])&&(a[h]=!(b[h]=f))}):function(a,e,f){return b[0]=a,d(b,null,f,c),b[0]=null,!c.pop()}}),has:ha(function(a){return function(b){return fa(a,b).length>0}}),contains:ha(function(a){return a=a.replace(ba,ca),function(b){return(b.textContent||b.innerText||e(b)).indexOf(a)>-1}}),lang:ha(function(a){return V.test(a||"")||fa.error("unsupported lang: "+a),a=a.replace(ba,ca).toLowerCase(),function(b){var c;do if(c=p?b.lang:b.getAttribute("xml:lang")||b.getAttribute("lang"))return c=c.toLowerCase(),c===a||0===c.indexOf(a+"-");while((b=b.parentNode)&&1===b.nodeType);return!1}}),target:function(b){var c=a.location&&a.location.hash;return c&&c.slice(1)===b.id},root:function(a){return a===o},focus:function(a){return a===n.activeElement&&(!n.hasFocus||n.hasFocus())&&!!(a.type||a.href||~a.tabIndex)},enabled:function(a){return a.disabled===!1},disabled:function(a){return a.disabled===!0},checked:function(a){var b=a.nodeName.toLowerCase();return"input"===b&&!!a.checked||"option"===b&&!!a.selected},selected:function(a){return a.parentNode&&a.parentNode.selectedIndex,a.selected===!0},empty:function(a){for(a=a.firstChild;a;a=a.nextSibling)if(a.nodeType<6)return!1;return!0},parent:function(a){return!d.pseudos.empty(a)},header:function(a){return Y.test(a.nodeName)},input:function(a){return X.test(a.nodeName)},button:function(a){var b=a.nodeName.toLowerCase();return"input"===b&&"button"===a.type||"button"===b},text:function(a){var b;return"input"===a.nodeName.toLowerCase()&&"text"===a.type&&(null==(b=a.getAttribute("type"))||"text"===b.toLowerCase())},first:na(function(){return[0]}),last:na(function(a,b){return[b-1]}),eq:na(function(a,b,c){return[0>c?c+b:c]}),even:na(function(a,b){for(var c=0;b>c;c+=2)a.push(c);return a}),odd:na(function(a,b){for(var c=1;b>c;c+=2)a.push(c);return a}),lt:na(function(a,b,c){for(var d=0>c?c+b:c;--d>=0;)a.push(d);return a}),gt:na(function(a,b,c){for(var d=0>c?c+b:c;++d<b;)a.push(d);return a})}},d.pseudos.nth=d.pseudos.eq;for(b in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})d.pseudos[b]=la(b);for(b in{submit:!0,reset:!0})d.pseudos[b]=ma(b);function pa(){}pa.prototype=d.filters=d.pseudos,d.setFilters=new pa,g=fa.tokenize=function(a,b){var c,e,f,g,h,i,j,k=z[a+" "];if(k)return b?0:k.slice(0);h=a,i=[],j=d.preFilter;while(h){c&&!(e=R.exec(h))||(e&&(h=h.slice(e[0].length)||h),i.push(f=[])),c=!1,(e=S.exec(h))&&(c=e.shift(),f.push({value:c,type:e[0].replace(Q," ")}),h=h.slice(c.length));for(g in d.filter)!(e=W[g].exec(h))||j[g]&&!(e=j[g](e))||(c=e.shift(),f.push({value:c,type:g,matches:e}),h=h.slice(c.length));if(!c)break}return b?h.length:h?fa.error(a):z(a,i).slice(0)};function qa(a){for(var b=0,c=a.length,d="";c>b;b++)d+=a[b].value;return d}function ra(a,b,c){var d=b.dir,e=c&&"parentNode"===d,f=x++;return b.first?function(b,c,f){while(b=b[d])if(1===b.nodeType||e)return a(b,c,f)}:function(b,c,g){var h,i,j,k=[w,f];if(g){while(b=b[d])if((1===b.nodeType||e)&&a(b,c,g))return!0}else while(b=b[d])if(1===b.nodeType||e){if(j=b[u]||(b[u]={}),i=j[b.uniqueID]||(j[b.uniqueID]={}),(h=i[d])&&h[0]===w&&h[1]===f)return k[2]=h[2];if(i[d]=k,k[2]=a(b,c,g))return!0}}}function sa(a){return a.length>1?function(b,c,d){var e=a.length;while(e--)if(!a[e](b,c,d))return!1;return!0}:a[0]}function ta(a,b,c){for(var d=0,e=b.length;e>d;d++)fa(a,b[d],c);return c}function ua(a,b,c,d,e){for(var f,g=[],h=0,i=a.length,j=null!=b;i>h;h++)(f=a[h])&&(c&&!c(f,d,e)||(g.push(f),j&&b.push(h)));return g}function va(a,b,c,d,e,f){return d&&!d[u]&&(d=va(d)),e&&!e[u]&&(e=va(e,f)),ha(function(f,g,h,i){var j,k,l,m=[],n=[],o=g.length,p=f||ta(b||"*",h.nodeType?[h]:h,[]),q=!a||!f&&b?p:ua(p,m,a,h,i),r=c?e||(f?a:o||d)?[]:g:q;if(c&&c(q,r,h,i),d){j=ua(r,n),d(j,[],h,i),k=j.length;while(k--)(l=j[k])&&(r[n[k]]=!(q[n[k]]=l))}if(f){if(e||a){if(e){j=[],k=r.length;while(k--)(l=r[k])&&j.push(q[k]=l);e(null,r=[],j,i)}k=r.length;while(k--)(l=r[k])&&(j=e?J(f,l):m[k])>-1&&(f[j]=!(g[j]=l))}}else r=ua(r===g?r.splice(o,r.length):r),e?e(null,g,r,i):H.apply(g,r)})}function wa(a){for(var b,c,e,f=a.length,g=d.relative[a[0].type],h=g||d.relative[" "],i=g?1:0,k=ra(function(a){return a===b},h,!0),l=ra(function(a){return J(b,a)>-1},h,!0),m=[function(a,c,d){var e=!g&&(d||c!==j)||((b=c).nodeType?k(a,c,d):l(a,c,d));return b=null,e}];f>i;i++)if(c=d.relative[a[i].type])m=[ra(sa(m),c)];else{if(c=d.filter[a[i].type].apply(null,a[i].matches),c[u]){for(e=++i;f>e;e++)if(d.relative[a[e].type])break;return va(i>1&&sa(m),i>1&&qa(a.slice(0,i-1).concat({value:" "===a[i-2].type?"*":""})).replace(Q,"$1"),c,e>i&&wa(a.slice(i,e)),f>e&&wa(a=a.slice(e)),f>e&&qa(a))}m.push(c)}return sa(m)}function xa(a,b){var c=b.length>0,e=a.length>0,f=function(f,g,h,i,k){var l,o,q,r=0,s="0",t=f&&[],u=[],v=j,x=f||e&&d.find.TAG("*",k),y=w+=null==v?1:Math.random()||.1,z=x.length;for(k&&(j=g===n||g||k);s!==z&&null!=(l=x[s]);s++){if(e&&l){o=0,g||l.ownerDocument===n||(m(l),h=!p);while(q=a[o++])if(q(l,g||n,h)){i.push(l);break}k&&(w=y)}c&&((l=!q&&l)&&r--,f&&t.push(l))}if(r+=s,c&&s!==r){o=0;while(q=b[o++])q(t,u,g,h);if(f){if(r>0)while(s--)t[s]||u[s]||(u[s]=F.call(i));u=ua(u)}H.apply(i,u),k&&!f&&u.length>0&&r+b.length>1&&fa.uniqueSort(i)}return k&&(w=y,j=v),t};return c?ha(f):f}return h=fa.compile=function(a,b){var c,d=[],e=[],f=A[a+" "];if(!f){b||(b=g(a)),c=b.length;while(c--)f=wa(b[c]),f[u]?d.push(f):e.push(f);f=A(a,xa(e,d)),f.selector=a}return f},i=fa.select=function(a,b,e,f){var i,j,k,l,m,n="function"==typeof a&&a,o=!f&&g(a=n.selector||a);if(e=e||[],1===o.length){if(j=o[0]=o[0].slice(0),j.length>2&&"ID"===(k=j[0]).type&&c.getById&&9===b.nodeType&&p&&d.relative[j[1].type]){if(b=(d.find.ID(k.matches[0].replace(ba,ca),b)||[])[0],!b)return e;n&&(b=b.parentNode),a=a.slice(j.shift().value.length)}i=W.needsContext.test(a)?0:j.length;while(i--){if(k=j[i],d.relative[l=k.type])break;if((m=d.find[l])&&(f=m(k.matches[0].replace(ba,ca),_.test(j[0].type)&&oa(b.parentNode)||b))){if(j.splice(i,1),a=f.length&&qa(j),!a)return H.apply(e,f),e;break}}}return(n||h(a,o))(f,b,!p,e,!b||_.test(a)&&oa(b.parentNode)||b),e},c.sortStable=u.split("").sort(B).join("")===u,c.detectDuplicates=!!l,m(),c.sortDetached=ia(function(a){return 1&a.compareDocumentPosition(n.createElement("div"))}),ia(function(a){return a.innerHTML="<a href='#'></a>","#"===a.firstChild.getAttribute("href")})||ja("type|href|height|width",function(a,b,c){return c?void 0:a.getAttribute(b,"type"===b.toLowerCase()?1:2)}),c.attributes&&ia(function(a){return a.innerHTML="<input/>",a.firstChild.setAttribute("value",""),""===a.firstChild.getAttribute("value")})||ja("value",function(a,b,c){return c||"input"!==a.nodeName.toLowerCase()?void 0:a.defaultValue}),ia(function(a){return null==a.getAttribute("disabled")})||ja(K,function(a,b,c){var d;return c?void 0:a[b]===!0?b.toLowerCase():(d=a.getAttributeNode(b))&&d.specified?d.value:null}),fa}(a);n.find=t,n.expr=t.selectors,n.expr[":"]=n.expr.pseudos,n.uniqueSort=n.unique=t.uniqueSort,n.text=t.getText,n.isXMLDoc=t.isXML,n.contains=t.contains;var u=function(a,b,c){var d=[],e=void 0!==c;while((a=a[b])&&9!==a.nodeType)if(1===a.nodeType){if(e&&n(a).is(c))break;d.push(a)}return d},v=function(a,b){for(var c=[];a;a=a.nextSibling)1===a.nodeType&&a!==b&&c.push(a);return c},w=n.expr.match.needsContext,x=/^<([\w-]+)\s*\/?>(?:<\/\1>|)$/,y=/^.[^:#\[\.,]*$/;function z(a,b,c){if(n.isFunction(b))return n.grep(a,function(a,d){return!!b.call(a,d,a)!==c});if(b.nodeType)return n.grep(a,function(a){return a===b!==c});if("string"==typeof b){if(y.test(b))return n.filter(b,a,c);b=n.filter(b,a)}return n.grep(a,function(a){return n.inArray(a,b)>-1!==c})}n.filter=function(a,b,c){var d=b[0];return c&&(a=":not("+a+")"),1===b.length&&1===d.nodeType?n.find.matchesSelector(d,a)?[d]:[]:n.find.matches(a,n.grep(b,function(a){return 1===a.nodeType}))},n.fn.extend({find:function(a){var b,c=[],d=this,e=d.length;if("string"!=typeof a)return this.pushStack(n(a).filter(function(){for(b=0;e>b;b++)if(n.contains(d[b],this))return!0}));for(b=0;e>b;b++)n.find(a,d[b],c);return c=this.pushStack(e>1?n.unique(c):c),c.selector=this.selector?this.selector+" "+a:a,c},filter:function(a){return this.pushStack(z(this,a||[],!1))},not:function(a){return this.pushStack(z(this,a||[],!0))},is:function(a){return!!z(this,"string"==typeof a&&w.test(a)?n(a):a||[],!1).length}});var A,B=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]*))$/,C=n.fn.init=function(a,b,c){var e,f;if(!a)return this;if(c=c||A,"string"==typeof a){if(e="<"===a.charAt(0)&&">"===a.charAt(a.length-1)&&a.length>=3?[null,a,null]:B.exec(a),!e||!e[1]&&b)return!b||b.jquery?(b||c).find(a):this.constructor(b).find(a);if(e[1]){if(b=b instanceof n?b[0]:b,n.merge(this,n.parseHTML(e[1],b&&b.nodeType?b.ownerDocument||b:d,!0)),x.test(e[1])&&n.isPlainObject(b))for(e in b)n.isFunction(this[e])?this[e](b[e]):this.attr(e,b[e]);return this}if(f=d.getElementById(e[2]),f&&f.parentNode){if(f.id!==e[2])return A.find(a);this.length=1,this[0]=f}return this.context=d,this.selector=a,this}return a.nodeType?(this.context=this[0]=a,this.length=1,this):n.isFunction(a)?"undefined"!=typeof c.ready?c.ready(a):a(n):(void 0!==a.selector&&(this.selector=a.selector,this.context=a.context),n.makeArray(a,this))};C.prototype=n.fn,A=n(d);var D=/^(?:parents|prev(?:Until|All))/,E={children:!0,contents:!0,next:!0,prev:!0};n.fn.extend({has:function(a){var b,c=n(a,this),d=c.length;return this.filter(function(){for(b=0;d>b;b++)if(n.contains(this,c[b]))return!0})},closest:function(a,b){for(var c,d=0,e=this.length,f=[],g=w.test(a)||"string"!=typeof a?n(a,b||this.context):0;e>d;d++)for(c=this[d];c&&c!==b;c=c.parentNode)if(c.nodeType<11&&(g?g.index(c)>-1:1===c.nodeType&&n.find.matchesSelector(c,a))){f.push(c);break}return this.pushStack(f.length>1?n.uniqueSort(f):f)},index:function(a){return a?"string"==typeof a?n.inArray(this[0],n(a)):n.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(a,b){return this.pushStack(n.uniqueSort(n.merge(this.get(),n(a,b))))},addBack:function(a){return this.add(null==a?this.prevObject:this.prevObject.filter(a))}});function F(a,b){do a=a[b];while(a&&1!==a.nodeType);return a}n.each({parent:function(a){var b=a.parentNode;return b&&11!==b.nodeType?b:null},parents:function(a){return u(a,"parentNode")},parentsUntil:function(a,b,c){return u(a,"parentNode",c)},next:function(a){return F(a,"nextSibling")},prev:function(a){return F(a,"previousSibling")},nextAll:function(a){return u(a,"nextSibling")},prevAll:function(a){return u(a,"previousSibling")},nextUntil:function(a,b,c){return u(a,"nextSibling",c)},prevUntil:function(a,b,c){return u(a,"previousSibling",c)},siblings:function(a){return v((a.parentNode||{}).firstChild,a)},children:function(a){return v(a.firstChild)},contents:function(a){return n.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:n.merge([],a.childNodes)}},function(a,b){n.fn[a]=function(c,d){var e=n.map(this,b,c);return"Until"!==a.slice(-5)&&(d=c),d&&"string"==typeof d&&(e=n.filter(d,e)),this.length>1&&(E[a]||(e=n.uniqueSort(e)),D.test(a)&&(e=e.reverse())),this.pushStack(e)}});var G=/\S+/g;function H(a){var b={};return n.each(a.match(G)||[],function(a,c){b[c]=!0}),b}n.Callbacks=function(a){a="string"==typeof a?H(a):n.extend({},a);var b,c,d,e,f=[],g=[],h=-1,i=function(){for(e=a.once,d=b=!0;g.length;h=-1){c=g.shift();while(++h<f.length)f[h].apply(c[0],c[1])===!1&&a.stopOnFalse&&(h=f.length,c=!1)}a.memory||(c=!1),b=!1,e&&(f=c?[]:"")},j={add:function(){return f&&(c&&!b&&(h=f.length-1,g.push(c)),function d(b){n.each(b,function(b,c){n.isFunction(c)?a.unique&&j.has(c)||f.push(c):c&&c.length&&"string"!==n.type(c)&&d(c)})}(arguments),c&&!b&&i()),this},remove:function(){return n.each(arguments,function(a,b){var c;while((c=n.inArray(b,f,c))>-1)f.splice(c,1),h>=c&&h--}),this},has:function(a){return a?n.inArray(a,f)>-1:f.length>0},empty:function(){return f&&(f=[]),this},disable:function(){return e=g=[],f=c="",this},disabled:function(){return!f},lock:function(){return e=!0,c||j.disable(),this},locked:function(){return!!e},fireWith:function(a,c){return e||(c=c||[],c=[a,c.slice?c.slice():c],g.push(c),b||i()),this},fire:function(){return j.fireWith(this,arguments),this},fired:function(){return!!d}};return j},n.extend({Deferred:function(a){var b=[["resolve","done",n.Callbacks("once memory"),"resolved"],["reject","fail",n.Callbacks("once memory"),"rejected"],["notify","progress",n.Callbacks("memory")]],c="pending",d={state:function(){return c},always:function(){return e.done(arguments).fail(arguments),this},then:function(){var a=arguments;return n.Deferred(function(c){n.each(b,function(b,f){var g=n.isFunction(a[b])&&a[b];e[f[1]](function(){var a=g&&g.apply(this,arguments);a&&n.isFunction(a.promise)?a.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[f[0]+"With"](this===d?c.promise():this,g?[a]:arguments)})}),a=null}).promise()},promise:function(a){return null!=a?n.extend(a,d):d}},e={};return d.pipe=d.then,n.each(b,function(a,f){var g=f[2],h=f[3];d[f[1]]=g.add,h&&g.add(function(){c=h},b[1^a][2].disable,b[2][2].lock),e[f[0]]=function(){return e[f[0]+"With"](this===e?d:this,arguments),this},e[f[0]+"With"]=g.fireWith}),d.promise(e),a&&a.call(e,e),e},when:function(a){var b=0,c=e.call(arguments),d=c.length,f=1!==d||a&&n.isFunction(a.promise)?d:0,g=1===f?a:n.Deferred(),h=function(a,b,c){return function(d){b[a]=this,c[a]=arguments.length>1?e.call(arguments):d,c===i?g.notifyWith(b,c):--f||g.resolveWith(b,c)}},i,j,k;if(d>1)for(i=new Array(d),j=new Array(d),k=new Array(d);d>b;b++)c[b]&&n.isFunction(c[b].promise)?c[b].promise().progress(h(b,j,i)).done(h(b,k,c)).fail(g.reject):--f;return f||g.resolveWith(k,c),g.promise()}});var I;n.fn.ready=function(a){return n.ready.promise().done(a),this},n.extend({isReady:!1,readyWait:1,holdReady:function(a){a?n.readyWait++:n.ready(!0)},ready:function(a){(a===!0?--n.readyWait:n.isReady)||(n.isReady=!0,a!==!0&&--n.readyWait>0||(I.resolveWith(d,[n]),n.fn.triggerHandler&&(n(d).triggerHandler("ready"),n(d).off("ready"))))}});function J(){d.addEventListener?(d.removeEventListener("DOMContentLoaded",K),a.removeEventListener("load",K)):(d.detachEvent("onreadystatechange",K),a.detachEvent("onload",K))}function K(){(d.addEventListener||"load"===a.event.type||"complete"===d.readyState)&&(J(),n.ready())}n.ready.promise=function(b){if(!I)if(I=n.Deferred(),"complete"===d.readyState||"loading"!==d.readyState&&!d.documentElement.doScroll)a.setTimeout(n.ready);else if(d.addEventListener)d.addEventListener("DOMContentLoaded",K),a.addEventListener("load",K);else{d.attachEvent("onreadystatechange",K),a.attachEvent("onload",K);var c=!1;try{c=null==a.frameElement&&d.documentElement}catch(e){}c&&c.doScroll&&!function f(){if(!n.isReady){try{c.doScroll("left")}catch(b){return a.setTimeout(f,50)}J(),n.ready()}}()}return I.promise(b)},n.ready.promise();var L;for(L in n(l))break;l.ownFirst="0"===L,l.inlineBlockNeedsLayout=!1,n(function(){var a,b,c,e;c=d.getElementsByTagName("body")[0],c&&c.style&&(b=d.createElement("div"),e=d.createElement("div"),e.style.cssText="position:absolute;border:0;width:0;height:0;top:0;left:-9999px",c.appendChild(e).appendChild(b),"undefined"!=typeof b.style.zoom&&(b.style.cssText="display:inline;margin:0;border:0;padding:1px;width:1px;zoom:1",l.inlineBlockNeedsLayout=a=3===b.offsetWidth,a&&(c.style.zoom=1)),c.removeChild(e))}),function(){var a=d.createElement("div");l.deleteExpando=!0;try{delete a.test}catch(b){l.deleteExpando=!1}a=null}();var M=function(a){var b=n.noData[(a.nodeName+" ").toLowerCase()],c=+a.nodeType||1;return 1!==c&&9!==c?!1:!b||b!==!0&&a.getAttribute("classid")===b},N=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,O=/([A-Z])/g;function P(a,b,c){if(void 0===c&&1===a.nodeType){var d="data-"+b.replace(O,"-$1").toLowerCase();if(c=a.getAttribute(d),"string"==typeof c){try{c="true"===c?!0:"false"===c?!1:"null"===c?null:+c+""===c?+c:N.test(c)?n.parseJSON(c):c}catch(e){}n.data(a,b,c)}else c=void 0;
}return c}function Q(a){var b;for(b in a)if(("data"!==b||!n.isEmptyObject(a[b]))&&"toJSON"!==b)return!1;return!0}function R(a,b,d,e){if(M(a)){var f,g,h=n.expando,i=a.nodeType,j=i?n.cache:a,k=i?a[h]:a[h]&&h;if(k&&j[k]&&(e||j[k].data)||void 0!==d||"string"!=typeof b)return k||(k=i?a[h]=c.pop()||n.guid++:h),j[k]||(j[k]=i?{}:{toJSON:n.noop}),"object"!=typeof b&&"function"!=typeof b||(e?j[k]=n.extend(j[k],b):j[k].data=n.extend(j[k].data,b)),g=j[k],e||(g.data||(g.data={}),g=g.data),void 0!==d&&(g[n.camelCase(b)]=d),"string"==typeof b?(f=g[b],null==f&&(f=g[n.camelCase(b)])):f=g,f}}function S(a,b,c){if(M(a)){var d,e,f=a.nodeType,g=f?n.cache:a,h=f?a[n.expando]:n.expando;if(g[h]){if(b&&(d=c?g[h]:g[h].data)){n.isArray(b)?b=b.concat(n.map(b,n.camelCase)):b in d?b=[b]:(b=n.camelCase(b),b=b in d?[b]:b.split(" ")),e=b.length;while(e--)delete d[b[e]];if(c?!Q(d):!n.isEmptyObject(d))return}(c||(delete g[h].data,Q(g[h])))&&(f?n.cleanData([a],!0):l.deleteExpando||g!=g.window?delete g[h]:g[h]=void 0)}}}n.extend({cache:{},noData:{"applet ":!0,"embed ":!0,"object ":"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000"},hasData:function(a){return a=a.nodeType?n.cache[a[n.expando]]:a[n.expando],!!a&&!Q(a)},data:function(a,b,c){return R(a,b,c)},removeData:function(a,b){return S(a,b)},_data:function(a,b,c){return R(a,b,c,!0)},_removeData:function(a,b){return S(a,b,!0)}}),n.fn.extend({data:function(a,b){var c,d,e,f=this[0],g=f&&f.attributes;if(void 0===a){if(this.length&&(e=n.data(f),1===f.nodeType&&!n._data(f,"parsedAttrs"))){c=g.length;while(c--)g[c]&&(d=g[c].name,0===d.indexOf("data-")&&(d=n.camelCase(d.slice(5)),P(f,d,e[d])));n._data(f,"parsedAttrs",!0)}return e}return"object"==typeof a?this.each(function(){n.data(this,a)}):arguments.length>1?this.each(function(){n.data(this,a,b)}):f?P(f,a,n.data(f,a)):void 0},removeData:function(a){return this.each(function(){n.removeData(this,a)})}}),n.extend({queue:function(a,b,c){var d;return a?(b=(b||"fx")+"queue",d=n._data(a,b),c&&(!d||n.isArray(c)?d=n._data(a,b,n.makeArray(c)):d.push(c)),d||[]):void 0},dequeue:function(a,b){b=b||"fx";var c=n.queue(a,b),d=c.length,e=c.shift(),f=n._queueHooks(a,b),g=function(){n.dequeue(a,b)};"inprogress"===e&&(e=c.shift(),d--),e&&("fx"===b&&c.unshift("inprogress"),delete f.stop,e.call(a,g,f)),!d&&f&&f.empty.fire()},_queueHooks:function(a,b){var c=b+"queueHooks";return n._data(a,c)||n._data(a,c,{empty:n.Callbacks("once memory").add(function(){n._removeData(a,b+"queue"),n._removeData(a,c)})})}}),n.fn.extend({queue:function(a,b){var c=2;return"string"!=typeof a&&(b=a,a="fx",c--),arguments.length<c?n.queue(this[0],a):void 0===b?this:this.each(function(){var c=n.queue(this,a,b);n._queueHooks(this,a),"fx"===a&&"inprogress"!==c[0]&&n.dequeue(this,a)})},dequeue:function(a){return this.each(function(){n.dequeue(this,a)})},clearQueue:function(a){return this.queue(a||"fx",[])},promise:function(a,b){var c,d=1,e=n.Deferred(),f=this,g=this.length,h=function(){--d||e.resolveWith(f,[f])};"string"!=typeof a&&(b=a,a=void 0),a=a||"fx";while(g--)c=n._data(f[g],a+"queueHooks"),c&&c.empty&&(d++,c.empty.add(h));return h(),e.promise(b)}}),function(){var a;l.shrinkWrapBlocks=function(){if(null!=a)return a;a=!1;var b,c,e;return c=d.getElementsByTagName("body")[0],c&&c.style?(b=d.createElement("div"),e=d.createElement("div"),e.style.cssText="position:absolute;border:0;width:0;height:0;top:0;left:-9999px",c.appendChild(e).appendChild(b),"undefined"!=typeof b.style.zoom&&(b.style.cssText="-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box;display:block;margin:0;border:0;padding:1px;width:1px;zoom:1",b.appendChild(d.createElement("div")).style.width="5px",a=3!==b.offsetWidth),c.removeChild(e),a):void 0}}();var T=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,U=new RegExp("^(?:([+-])=|)("+T+")([a-z%]*)$","i"),V=["Top","Right","Bottom","Left"],W=function(a,b){return a=b||a,"none"===n.css(a,"display")||!n.contains(a.ownerDocument,a)};function X(a,b,c,d){var e,f=1,g=20,h=d?function(){return d.cur()}:function(){return n.css(a,b,"")},i=h(),j=c&&c[3]||(n.cssNumber[b]?"":"px"),k=(n.cssNumber[b]||"px"!==j&&+i)&&U.exec(n.css(a,b));if(k&&k[3]!==j){j=j||k[3],c=c||[],k=+i||1;do f=f||".5",k/=f,n.style(a,b,k+j);while(f!==(f=h()/i)&&1!==f&&--g)}return c&&(k=+k||+i||0,e=c[1]?k+(c[1]+1)*c[2]:+c[2],d&&(d.unit=j,d.start=k,d.end=e)),e}var Y=function(a,b,c,d,e,f,g){var h=0,i=a.length,j=null==c;if("object"===n.type(c)){e=!0;for(h in c)Y(a,b,h,c[h],!0,f,g)}else if(void 0!==d&&(e=!0,n.isFunction(d)||(g=!0),j&&(g?(b.call(a,d),b=null):(j=b,b=function(a,b,c){return j.call(n(a),c)})),b))for(;i>h;h++)b(a[h],c,g?d:d.call(a[h],h,b(a[h],c)));return e?a:j?b.call(a):i?b(a[0],c):f},Z=/^(?:checkbox|radio)$/i,$=/<([\w:-]+)/,_=/^$|\/(?:java|ecma)script/i,aa=/^\s+/,ba="abbr|article|aside|audio|bdi|canvas|data|datalist|details|dialog|figcaption|figure|footer|header|hgroup|main|mark|meter|nav|output|picture|progress|section|summary|template|time|video";function ca(a){var b=ba.split("|"),c=a.createDocumentFragment();if(c.createElement)while(b.length)c.createElement(b.pop());return c}!function(){var a=d.createElement("div"),b=d.createDocumentFragment(),c=d.createElement("input");a.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>",l.leadingWhitespace=3===a.firstChild.nodeType,l.tbody=!a.getElementsByTagName("tbody").length,l.htmlSerialize=!!a.getElementsByTagName("link").length,l.html5Clone="<:nav></:nav>"!==d.createElement("nav").cloneNode(!0).outerHTML,c.type="checkbox",c.checked=!0,b.appendChild(c),l.appendChecked=c.checked,a.innerHTML="<textarea>x</textarea>",l.noCloneChecked=!!a.cloneNode(!0).lastChild.defaultValue,b.appendChild(a),c=d.createElement("input"),c.setAttribute("type","radio"),c.setAttribute("checked","checked"),c.setAttribute("name","t"),a.appendChild(c),l.checkClone=a.cloneNode(!0).cloneNode(!0).lastChild.checked,l.noCloneEvent=!!a.addEventListener,a[n.expando]=1,l.attributes=!a.getAttribute(n.expando)}();var da={option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],area:[1,"<map>","</map>"],param:[1,"<object>","</object>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:l.htmlSerialize?[0,"",""]:[1,"X<div>","</div>"]};da.optgroup=da.option,da.tbody=da.tfoot=da.colgroup=da.caption=da.thead,da.th=da.td;function ea(a,b){var c,d,e=0,f="undefined"!=typeof a.getElementsByTagName?a.getElementsByTagName(b||"*"):"undefined"!=typeof a.querySelectorAll?a.querySelectorAll(b||"*"):void 0;if(!f)for(f=[],c=a.childNodes||a;null!=(d=c[e]);e++)!b||n.nodeName(d,b)?f.push(d):n.merge(f,ea(d,b));return void 0===b||b&&n.nodeName(a,b)?n.merge([a],f):f}function fa(a,b){for(var c,d=0;null!=(c=a[d]);d++)n._data(c,"globalEval",!b||n._data(b[d],"globalEval"))}var ga=/<|&#?\w+;/,ha=/<tbody/i;function ia(a){Z.test(a.type)&&(a.defaultChecked=a.checked)}function ja(a,b,c,d,e){for(var f,g,h,i,j,k,m,o=a.length,p=ca(b),q=[],r=0;o>r;r++)if(g=a[r],g||0===g)if("object"===n.type(g))n.merge(q,g.nodeType?[g]:g);else if(ga.test(g)){i=i||p.appendChild(b.createElement("div")),j=($.exec(g)||["",""])[1].toLowerCase(),m=da[j]||da._default,i.innerHTML=m[1]+n.htmlPrefilter(g)+m[2],f=m[0];while(f--)i=i.lastChild;if(!l.leadingWhitespace&&aa.test(g)&&q.push(b.createTextNode(aa.exec(g)[0])),!l.tbody){g="table"!==j||ha.test(g)?"<table>"!==m[1]||ha.test(g)?0:i:i.firstChild,f=g&&g.childNodes.length;while(f--)n.nodeName(k=g.childNodes[f],"tbody")&&!k.childNodes.length&&g.removeChild(k)}n.merge(q,i.childNodes),i.textContent="";while(i.firstChild)i.removeChild(i.firstChild);i=p.lastChild}else q.push(b.createTextNode(g));i&&p.removeChild(i),l.appendChecked||n.grep(ea(q,"input"),ia),r=0;while(g=q[r++])if(d&&n.inArray(g,d)>-1)e&&e.push(g);else if(h=n.contains(g.ownerDocument,g),i=ea(p.appendChild(g),"script"),h&&fa(i),c){f=0;while(g=i[f++])_.test(g.type||"")&&c.push(g)}return i=null,p}!function(){var b,c,e=d.createElement("div");for(b in{submit:!0,change:!0,focusin:!0})c="on"+b,(l[b]=c in a)||(e.setAttribute(c,"t"),l[b]=e.attributes[c].expando===!1);e=null}();var ka=/^(?:input|select|textarea)$/i,la=/^key/,ma=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,na=/^(?:focusinfocus|focusoutblur)$/,oa=/^([^.]*)(?:\.(.+)|)/;function pa(){return!0}function qa(){return!1}function ra(){try{return d.activeElement}catch(a){}}function sa(a,b,c,d,e,f){var g,h;if("object"==typeof b){"string"!=typeof c&&(d=d||c,c=void 0);for(h in b)sa(a,h,c,d,b[h],f);return a}if(null==d&&null==e?(e=c,d=c=void 0):null==e&&("string"==typeof c?(e=d,d=void 0):(e=d,d=c,c=void 0)),e===!1)e=qa;else if(!e)return a;return 1===f&&(g=e,e=function(a){return n().off(a),g.apply(this,arguments)},e.guid=g.guid||(g.guid=n.guid++)),a.each(function(){n.event.add(this,b,e,d,c)})}n.event={global:{},add:function(a,b,c,d,e){var f,g,h,i,j,k,l,m,o,p,q,r=n._data(a);if(r){c.handler&&(i=c,c=i.handler,e=i.selector),c.guid||(c.guid=n.guid++),(g=r.events)||(g=r.events={}),(k=r.handle)||(k=r.handle=function(a){return"undefined"==typeof n||a&&n.event.triggered===a.type?void 0:n.event.dispatch.apply(k.elem,arguments)},k.elem=a),b=(b||"").match(G)||[""],h=b.length;while(h--)f=oa.exec(b[h])||[],o=q=f[1],p=(f[2]||"").split(".").sort(),o&&(j=n.event.special[o]||{},o=(e?j.delegateType:j.bindType)||o,j=n.event.special[o]||{},l=n.extend({type:o,origType:q,data:d,handler:c,guid:c.guid,selector:e,needsContext:e&&n.expr.match.needsContext.test(e),namespace:p.join(".")},i),(m=g[o])||(m=g[o]=[],m.delegateCount=0,j.setup&&j.setup.call(a,d,p,k)!==!1||(a.addEventListener?a.addEventListener(o,k,!1):a.attachEvent&&a.attachEvent("on"+o,k))),j.add&&(j.add.call(a,l),l.handler.guid||(l.handler.guid=c.guid)),e?m.splice(m.delegateCount++,0,l):m.push(l),n.event.global[o]=!0);a=null}},remove:function(a,b,c,d,e){var f,g,h,i,j,k,l,m,o,p,q,r=n.hasData(a)&&n._data(a);if(r&&(k=r.events)){b=(b||"").match(G)||[""],j=b.length;while(j--)if(h=oa.exec(b[j])||[],o=q=h[1],p=(h[2]||"").split(".").sort(),o){l=n.event.special[o]||{},o=(d?l.delegateType:l.bindType)||o,m=k[o]||[],h=h[2]&&new RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"),i=f=m.length;while(f--)g=m[f],!e&&q!==g.origType||c&&c.guid!==g.guid||h&&!h.test(g.namespace)||d&&d!==g.selector&&("**"!==d||!g.selector)||(m.splice(f,1),g.selector&&m.delegateCount--,l.remove&&l.remove.call(a,g));i&&!m.length&&(l.teardown&&l.teardown.call(a,p,r.handle)!==!1||n.removeEvent(a,o,r.handle),delete k[o])}else for(o in k)n.event.remove(a,o+b[j],c,d,!0);n.isEmptyObject(k)&&(delete r.handle,n._removeData(a,"events"))}},trigger:function(b,c,e,f){var g,h,i,j,l,m,o,p=[e||d],q=k.call(b,"type")?b.type:b,r=k.call(b,"namespace")?b.namespace.split("."):[];if(i=m=e=e||d,3!==e.nodeType&&8!==e.nodeType&&!na.test(q+n.event.triggered)&&(q.indexOf(".")>-1&&(r=q.split("."),q=r.shift(),r.sort()),h=q.indexOf(":")<0&&"on"+q,b=b[n.expando]?b:new n.Event(q,"object"==typeof b&&b),b.isTrigger=f?2:3,b.namespace=r.join("."),b.rnamespace=b.namespace?new RegExp("(^|\\.)"+r.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,b.result=void 0,b.target||(b.target=e),c=null==c?[b]:n.makeArray(c,[b]),l=n.event.special[q]||{},f||!l.trigger||l.trigger.apply(e,c)!==!1)){if(!f&&!l.noBubble&&!n.isWindow(e)){for(j=l.delegateType||q,na.test(j+q)||(i=i.parentNode);i;i=i.parentNode)p.push(i),m=i;m===(e.ownerDocument||d)&&p.push(m.defaultView||m.parentWindow||a)}o=0;while((i=p[o++])&&!b.isPropagationStopped())b.type=o>1?j:l.bindType||q,g=(n._data(i,"events")||{})[b.type]&&n._data(i,"handle"),g&&g.apply(i,c),g=h&&i[h],g&&g.apply&&M(i)&&(b.result=g.apply(i,c),b.result===!1&&b.preventDefault());if(b.type=q,!f&&!b.isDefaultPrevented()&&(!l._default||l._default.apply(p.pop(),c)===!1)&&M(e)&&h&&e[q]&&!n.isWindow(e)){m=e[h],m&&(e[h]=null),n.event.triggered=q;try{e[q]()}catch(s){}n.event.triggered=void 0,m&&(e[h]=m)}return b.result}},dispatch:function(a){a=n.event.fix(a);var b,c,d,f,g,h=[],i=e.call(arguments),j=(n._data(this,"events")||{})[a.type]||[],k=n.event.special[a.type]||{};if(i[0]=a,a.delegateTarget=this,!k.preDispatch||k.preDispatch.call(this,a)!==!1){h=n.event.handlers.call(this,a,j),b=0;while((f=h[b++])&&!a.isPropagationStopped()){a.currentTarget=f.elem,c=0;while((g=f.handlers[c++])&&!a.isImmediatePropagationStopped())a.rnamespace&&!a.rnamespace.test(g.namespace)||(a.handleObj=g,a.data=g.data,d=((n.event.special[g.origType]||{}).handle||g.handler).apply(f.elem,i),void 0!==d&&(a.result=d)===!1&&(a.preventDefault(),a.stopPropagation()))}return k.postDispatch&&k.postDispatch.call(this,a),a.result}},handlers:function(a,b){var c,d,e,f,g=[],h=b.delegateCount,i=a.target;if(h&&i.nodeType&&("click"!==a.type||isNaN(a.button)||a.button<1))for(;i!=this;i=i.parentNode||this)if(1===i.nodeType&&(i.disabled!==!0||"click"!==a.type)){for(d=[],c=0;h>c;c++)f=b[c],e=f.selector+" ",void 0===d[e]&&(d[e]=f.needsContext?n(e,this).index(i)>-1:n.find(e,this,null,[i]).length),d[e]&&d.push(f);d.length&&g.push({elem:i,handlers:d})}return h<b.length&&g.push({elem:this,handlers:b.slice(h)}),g},fix:function(a){if(a[n.expando])return a;var b,c,e,f=a.type,g=a,h=this.fixHooks[f];h||(this.fixHooks[f]=h=ma.test(f)?this.mouseHooks:la.test(f)?this.keyHooks:{}),e=h.props?this.props.concat(h.props):this.props,a=new n.Event(g),b=e.length;while(b--)c=e[b],a[c]=g[c];return a.target||(a.target=g.srcElement||d),3===a.target.nodeType&&(a.target=a.target.parentNode),a.metaKey=!!a.metaKey,h.filter?h.filter(a,g):a},props:"altKey bubbles cancelable ctrlKey currentTarget detail eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{},keyHooks:{props:"char charCode key keyCode".split(" "),filter:function(a,b){return null==a.which&&(a.which=null!=b.charCode?b.charCode:b.keyCode),a}},mouseHooks:{props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,b){var c,e,f,g=b.button,h=b.fromElement;return null==a.pageX&&null!=b.clientX&&(e=a.target.ownerDocument||d,f=e.documentElement,c=e.body,a.pageX=b.clientX+(f&&f.scrollLeft||c&&c.scrollLeft||0)-(f&&f.clientLeft||c&&c.clientLeft||0),a.pageY=b.clientY+(f&&f.scrollTop||c&&c.scrollTop||0)-(f&&f.clientTop||c&&c.clientTop||0)),!a.relatedTarget&&h&&(a.relatedTarget=h===a.target?b.toElement:h),a.which||void 0===g||(a.which=1&g?1:2&g?3:4&g?2:0),a}},special:{load:{noBubble:!0},focus:{trigger:function(){if(this!==ra()&&this.focus)try{return this.focus(),!1}catch(a){}},delegateType:"focusin"},blur:{trigger:function(){return this===ra()&&this.blur?(this.blur(),!1):void 0},delegateType:"focusout"},click:{trigger:function(){return n.nodeName(this,"input")&&"checkbox"===this.type&&this.click?(this.click(),!1):void 0},_default:function(a){return n.nodeName(a.target,"a")}},beforeunload:{postDispatch:function(a){void 0!==a.result&&a.originalEvent&&(a.originalEvent.returnValue=a.result)}}},simulate:function(a,b,c){var d=n.extend(new n.Event,c,{type:a,isSimulated:!0});n.event.trigger(d,null,b),d.isDefaultPrevented()&&c.preventDefault()}},n.removeEvent=d.removeEventListener?function(a,b,c){a.removeEventListener&&a.removeEventListener(b,c)}:function(a,b,c){var d="on"+b;a.detachEvent&&("undefined"==typeof a[d]&&(a[d]=null),a.detachEvent(d,c))},n.Event=function(a,b){return this instanceof n.Event?(a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||void 0===a.defaultPrevented&&a.returnValue===!1?pa:qa):this.type=a,b&&n.extend(this,b),this.timeStamp=a&&a.timeStamp||n.now(),void(this[n.expando]=!0)):new n.Event(a,b)},n.Event.prototype={constructor:n.Event,isDefaultPrevented:qa,isPropagationStopped:qa,isImmediatePropagationStopped:qa,preventDefault:function(){var a=this.originalEvent;this.isDefaultPrevented=pa,a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)},stopPropagation:function(){var a=this.originalEvent;this.isPropagationStopped=pa,a&&!this.isSimulated&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)},stopImmediatePropagation:function(){var a=this.originalEvent;this.isImmediatePropagationStopped=pa,a&&a.stopImmediatePropagation&&a.stopImmediatePropagation(),this.stopPropagation()}},n.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(a,b){n.event.special[a]={delegateType:b,bindType:b,handle:function(a){var c,d=this,e=a.relatedTarget,f=a.handleObj;return e&&(e===d||n.contains(d,e))||(a.type=f.origType,c=f.handler.apply(this,arguments),a.type=b),c}}}),l.submit||(n.event.special.submit={setup:function(){return n.nodeName(this,"form")?!1:void n.event.add(this,"click._submit keypress._submit",function(a){var b=a.target,c=n.nodeName(b,"input")||n.nodeName(b,"button")?n.prop(b,"form"):void 0;c&&!n._data(c,"submit")&&(n.event.add(c,"submit._submit",function(a){a._submitBubble=!0}),n._data(c,"submit",!0))})},postDispatch:function(a){a._submitBubble&&(delete a._submitBubble,this.parentNode&&!a.isTrigger&&n.event.simulate("submit",this.parentNode,a))},teardown:function(){return n.nodeName(this,"form")?!1:void n.event.remove(this,"._submit")}}),l.change||(n.event.special.change={setup:function(){return ka.test(this.nodeName)?("checkbox"!==this.type&&"radio"!==this.type||(n.event.add(this,"propertychange._change",function(a){"checked"===a.originalEvent.propertyName&&(this._justChanged=!0)}),n.event.add(this,"click._change",function(a){this._justChanged&&!a.isTrigger&&(this._justChanged=!1),n.event.simulate("change",this,a)})),!1):void n.event.add(this,"beforeactivate._change",function(a){var b=a.target;ka.test(b.nodeName)&&!n._data(b,"change")&&(n.event.add(b,"change._change",function(a){!this.parentNode||a.isSimulated||a.isTrigger||n.event.simulate("change",this.parentNode,a)}),n._data(b,"change",!0))})},handle:function(a){var b=a.target;return this!==b||a.isSimulated||a.isTrigger||"radio"!==b.type&&"checkbox"!==b.type?a.handleObj.handler.apply(this,arguments):void 0},teardown:function(){return n.event.remove(this,"._change"),!ka.test(this.nodeName)}}),l.focusin||n.each({focus:"focusin",blur:"focusout"},function(a,b){var c=function(a){n.event.simulate(b,a.target,n.event.fix(a))};n.event.special[b]={setup:function(){var d=this.ownerDocument||this,e=n._data(d,b);e||d.addEventListener(a,c,!0),n._data(d,b,(e||0)+1)},teardown:function(){var d=this.ownerDocument||this,e=n._data(d,b)-1;e?n._data(d,b,e):(d.removeEventListener(a,c,!0),n._removeData(d,b))}}}),n.fn.extend({on:function(a,b,c,d){return sa(this,a,b,c,d)},one:function(a,b,c,d){return sa(this,a,b,c,d,1)},off:function(a,b,c){var d,e;if(a&&a.preventDefault&&a.handleObj)return d=a.handleObj,n(a.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;if("object"==typeof a){for(e in a)this.off(e,b,a[e]);return this}return b!==!1&&"function"!=typeof b||(c=b,b=void 0),c===!1&&(c=qa),this.each(function(){n.event.remove(this,a,c,b)})},trigger:function(a,b){return this.each(function(){n.event.trigger(a,b,this)})},triggerHandler:function(a,b){var c=this[0];return c?n.event.trigger(a,b,c,!0):void 0}});var ta=/ jQuery\d+="(?:null|\d+)"/g,ua=new RegExp("<(?:"+ba+")[\\s/>]","i"),va=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:-]+)[^>]*)\/>/gi,wa=/<script|<style|<link/i,xa=/checked\s*(?:[^=]|=\s*.checked.)/i,ya=/^true\/(.*)/,za=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g,Aa=ca(d),Ba=Aa.appendChild(d.createElement("div"));function Ca(a,b){return n.nodeName(a,"table")&&n.nodeName(11!==b.nodeType?b:b.firstChild,"tr")?a.getElementsByTagName("tbody")[0]||a.appendChild(a.ownerDocument.createElement("tbody")):a}function Da(a){return a.type=(null!==n.find.attr(a,"type"))+"/"+a.type,a}function Ea(a){var b=ya.exec(a.type);return b?a.type=b[1]:a.removeAttribute("type"),a}function Fa(a,b){if(1===b.nodeType&&n.hasData(a)){var c,d,e,f=n._data(a),g=n._data(b,f),h=f.events;if(h){delete g.handle,g.events={};for(c in h)for(d=0,e=h[c].length;e>d;d++)n.event.add(b,c,h[c][d])}g.data&&(g.data=n.extend({},g.data))}}function Ga(a,b){var c,d,e;if(1===b.nodeType){if(c=b.nodeName.toLowerCase(),!l.noCloneEvent&&b[n.expando]){e=n._data(b);for(d in e.events)n.removeEvent(b,d,e.handle);b.removeAttribute(n.expando)}"script"===c&&b.text!==a.text?(Da(b).text=a.text,Ea(b)):"object"===c?(b.parentNode&&(b.outerHTML=a.outerHTML),l.html5Clone&&a.innerHTML&&!n.trim(b.innerHTML)&&(b.innerHTML=a.innerHTML)):"input"===c&&Z.test(a.type)?(b.defaultChecked=b.checked=a.checked,b.value!==a.value&&(b.value=a.value)):"option"===c?b.defaultSelected=b.selected=a.defaultSelected:"input"!==c&&"textarea"!==c||(b.defaultValue=a.defaultValue)}}function Ha(a,b,c,d){b=f.apply([],b);var e,g,h,i,j,k,m=0,o=a.length,p=o-1,q=b[0],r=n.isFunction(q);if(r||o>1&&"string"==typeof q&&!l.checkClone&&xa.test(q))return a.each(function(e){var f=a.eq(e);r&&(b[0]=q.call(this,e,f.html())),Ha(f,b,c,d)});if(o&&(k=ja(b,a[0].ownerDocument,!1,a,d),e=k.firstChild,1===k.childNodes.length&&(k=e),e||d)){for(i=n.map(ea(k,"script"),Da),h=i.length;o>m;m++)g=k,m!==p&&(g=n.clone(g,!0,!0),h&&n.merge(i,ea(g,"script"))),c.call(a[m],g,m);if(h)for(j=i[i.length-1].ownerDocument,n.map(i,Ea),m=0;h>m;m++)g=i[m],_.test(g.type||"")&&!n._data(g,"globalEval")&&n.contains(j,g)&&(g.src?n._evalUrl&&n._evalUrl(g.src):n.globalEval((g.text||g.textContent||g.innerHTML||"").replace(za,"")));k=e=null}return a}function Ia(a,b,c){for(var d,e=b?n.filter(b,a):a,f=0;null!=(d=e[f]);f++)c||1!==d.nodeType||n.cleanData(ea(d)),d.parentNode&&(c&&n.contains(d.ownerDocument,d)&&fa(ea(d,"script")),d.parentNode.removeChild(d));return a}n.extend({htmlPrefilter:function(a){return a.replace(va,"<$1></$2>")},clone:function(a,b,c){var d,e,f,g,h,i=n.contains(a.ownerDocument,a);if(l.html5Clone||n.isXMLDoc(a)||!ua.test("<"+a.nodeName+">")?f=a.cloneNode(!0):(Ba.innerHTML=a.outerHTML,Ba.removeChild(f=Ba.firstChild)),!(l.noCloneEvent&&l.noCloneChecked||1!==a.nodeType&&11!==a.nodeType||n.isXMLDoc(a)))for(d=ea(f),h=ea(a),g=0;null!=(e=h[g]);++g)d[g]&&Ga(e,d[g]);if(b)if(c)for(h=h||ea(a),d=d||ea(f),g=0;null!=(e=h[g]);g++)Fa(e,d[g]);else Fa(a,f);return d=ea(f,"script"),d.length>0&&fa(d,!i&&ea(a,"script")),d=h=e=null,f},cleanData:function(a,b){for(var d,e,f,g,h=0,i=n.expando,j=n.cache,k=l.attributes,m=n.event.special;null!=(d=a[h]);h++)if((b||M(d))&&(f=d[i],g=f&&j[f])){if(g.events)for(e in g.events)m[e]?n.event.remove(d,e):n.removeEvent(d,e,g.handle);j[f]&&(delete j[f],k||"undefined"==typeof d.removeAttribute?d[i]=void 0:d.removeAttribute(i),c.push(f))}}}),n.fn.extend({domManip:Ha,detach:function(a){return Ia(this,a,!0)},remove:function(a){return Ia(this,a)},text:function(a){return Y(this,function(a){return void 0===a?n.text(this):this.empty().append((this[0]&&this[0].ownerDocument||d).createTextNode(a))},null,a,arguments.length)},append:function(){return Ha(this,arguments,function(a){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var b=Ca(this,a);b.appendChild(a)}})},prepend:function(){return Ha(this,arguments,function(a){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var b=Ca(this,a);b.insertBefore(a,b.firstChild)}})},before:function(){return Ha(this,arguments,function(a){this.parentNode&&this.parentNode.insertBefore(a,this)})},after:function(){return Ha(this,arguments,function(a){this.parentNode&&this.parentNode.insertBefore(a,this.nextSibling)})},empty:function(){for(var a,b=0;null!=(a=this[b]);b++){1===a.nodeType&&n.cleanData(ea(a,!1));while(a.firstChild)a.removeChild(a.firstChild);a.options&&n.nodeName(a,"select")&&(a.options.length=0)}return this},clone:function(a,b){return a=null==a?!1:a,b=null==b?a:b,this.map(function(){return n.clone(this,a,b)})},html:function(a){return Y(this,function(a){var b=this[0]||{},c=0,d=this.length;if(void 0===a)return 1===b.nodeType?b.innerHTML.replace(ta,""):void 0;if("string"==typeof a&&!wa.test(a)&&(l.htmlSerialize||!ua.test(a))&&(l.leadingWhitespace||!aa.test(a))&&!da[($.exec(a)||["",""])[1].toLowerCase()]){a=n.htmlPrefilter(a);try{for(;d>c;c++)b=this[c]||{},1===b.nodeType&&(n.cleanData(ea(b,!1)),b.innerHTML=a);b=0}catch(e){}}b&&this.empty().append(a)},null,a,arguments.length)},replaceWith:function(){var a=[];return Ha(this,arguments,function(b){var c=this.parentNode;n.inArray(this,a)<0&&(n.cleanData(ea(this)),c&&c.replaceChild(b,this))},a)}}),n.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(a,b){n.fn[a]=function(a){for(var c,d=0,e=[],f=n(a),h=f.length-1;h>=d;d++)c=d===h?this:this.clone(!0),n(f[d])[b](c),g.apply(e,c.get());return this.pushStack(e)}});var Ja,Ka={HTML:"block",BODY:"block"};function La(a,b){var c=n(b.createElement(a)).appendTo(b.body),d=n.css(c[0],"display");return c.detach(),d}function Ma(a){var b=d,c=Ka[a];return c||(c=La(a,b),"none"!==c&&c||(Ja=(Ja||n("<iframe frameborder='0' width='0' height='0'/>")).appendTo(b.documentElement),b=(Ja[0].contentWindow||Ja[0].contentDocument).document,b.write(),b.close(),c=La(a,b),Ja.detach()),Ka[a]=c),c}var Na=/^margin/,Oa=new RegExp("^("+T+")(?!px)[a-z%]+$","i"),Pa=function(a,b,c,d){var e,f,g={};for(f in b)g[f]=a.style[f],a.style[f]=b[f];e=c.apply(a,d||[]);for(f in b)a.style[f]=g[f];return e},Qa=d.documentElement;!function(){var b,c,e,f,g,h,i=d.createElement("div"),j=d.createElement("div");if(j.style){j.style.cssText="float:left;opacity:.5",l.opacity="0.5"===j.style.opacity,l.cssFloat=!!j.style.cssFloat,j.style.backgroundClip="content-box",j.cloneNode(!0).style.backgroundClip="",l.clearCloneStyle="content-box"===j.style.backgroundClip,i=d.createElement("div"),i.style.cssText="border:0;width:8px;height:0;top:0;left:-9999px;padding:0;margin-top:1px;position:absolute",j.innerHTML="",i.appendChild(j),l.boxSizing=""===j.style.boxSizing||""===j.style.MozBoxSizing||""===j.style.WebkitBoxSizing,n.extend(l,{reliableHiddenOffsets:function(){return null==b&&k(),f},boxSizingReliable:function(){return null==b&&k(),e},pixelMarginRight:function(){return null==b&&k(),c},pixelPosition:function(){return null==b&&k(),b},reliableMarginRight:function(){return null==b&&k(),g},reliableMarginLeft:function(){return null==b&&k(),h}});function k(){var k,l,m=d.documentElement;m.appendChild(i),j.style.cssText="-webkit-box-sizing:border-box;box-sizing:border-box;position:relative;display:block;margin:auto;border:1px;padding:1px;top:1%;width:50%",b=e=h=!1,c=g=!0,a.getComputedStyle&&(l=a.getComputedStyle(j),b="1%"!==(l||{}).top,h="2px"===(l||{}).marginLeft,e="4px"===(l||{width:"4px"}).width,j.style.marginRight="50%",c="4px"===(l||{marginRight:"4px"}).marginRight,k=j.appendChild(d.createElement("div")),k.style.cssText=j.style.cssText="-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box;display:block;margin:0;border:0;padding:0",k.style.marginRight=k.style.width="0",j.style.width="1px",g=!parseFloat((a.getComputedStyle(k)||{}).marginRight),j.removeChild(k)),j.style.display="none",f=0===j.getClientRects().length,f&&(j.style.display="",j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",k=j.getElementsByTagName("td"),k[0].style.cssText="margin:0;border:0;padding:0;display:none",f=0===k[0].offsetHeight,f&&(k[0].style.display="",k[1].style.display="none",f=0===k[0].offsetHeight)),m.removeChild(i)}}}();var Ra,Sa,Ta=/^(top|right|bottom|left)$/;a.getComputedStyle?(Ra=function(b){var c=b.ownerDocument.defaultView;return c&&c.opener||(c=a),c.getComputedStyle(b)},Sa=function(a,b,c){var d,e,f,g,h=a.style;return c=c||Ra(a),g=c?c.getPropertyValue(b)||c[b]:void 0,""!==g&&void 0!==g||n.contains(a.ownerDocument,a)||(g=n.style(a,b)),c&&!l.pixelMarginRight()&&Oa.test(g)&&Na.test(b)&&(d=h.width,e=h.minWidth,f=h.maxWidth,h.minWidth=h.maxWidth=h.width=g,g=c.width,h.width=d,h.minWidth=e,h.maxWidth=f),void 0===g?g:g+""}):Qa.currentStyle&&(Ra=function(a){return a.currentStyle},Sa=function(a,b,c){var d,e,f,g,h=a.style;return c=c||Ra(a),g=c?c[b]:void 0,null==g&&h&&h[b]&&(g=h[b]),Oa.test(g)&&!Ta.test(b)&&(d=h.left,e=a.runtimeStyle,f=e&&e.left,f&&(e.left=a.currentStyle.left),h.left="fontSize"===b?"1em":g,g=h.pixelLeft+"px",h.left=d,f&&(e.left=f)),void 0===g?g:g+""||"auto"});function Ua(a,b){return{get:function(){return a()?void delete this.get:(this.get=b).apply(this,arguments)}}}var Va=/alpha\([^)]*\)/i,Wa=/opacity\s*=\s*([^)]*)/i,Xa=/^(none|table(?!-c[ea]).+)/,Ya=new RegExp("^("+T+")(.*)$","i"),Za={position:"absolute",visibility:"hidden",display:"block"},$a={letterSpacing:"0",fontWeight:"400"},_a=["Webkit","O","Moz","ms"],ab=d.createElement("div").style;function bb(a){if(a in ab)return a;var b=a.charAt(0).toUpperCase()+a.slice(1),c=_a.length;while(c--)if(a=_a[c]+b,a in ab)return a}function cb(a,b){for(var c,d,e,f=[],g=0,h=a.length;h>g;g++)d=a[g],d.style&&(f[g]=n._data(d,"olddisplay"),c=d.style.display,b?(f[g]||"none"!==c||(d.style.display=""),""===d.style.display&&W(d)&&(f[g]=n._data(d,"olddisplay",Ma(d.nodeName)))):(e=W(d),(c&&"none"!==c||!e)&&n._data(d,"olddisplay",e?c:n.css(d,"display"))));for(g=0;h>g;g++)d=a[g],d.style&&(b&&"none"!==d.style.display&&""!==d.style.display||(d.style.display=b?f[g]||"":"none"));return a}function db(a,b,c){var d=Ya.exec(b);return d?Math.max(0,d[1]-(c||0))+(d[2]||"px"):b}function eb(a,b,c,d,e){for(var f=c===(d?"border":"content")?4:"width"===b?1:0,g=0;4>f;f+=2)"margin"===c&&(g+=n.css(a,c+V[f],!0,e)),d?("content"===c&&(g-=n.css(a,"padding"+V[f],!0,e)),"margin"!==c&&(g-=n.css(a,"border"+V[f]+"Width",!0,e))):(g+=n.css(a,"padding"+V[f],!0,e),"padding"!==c&&(g+=n.css(a,"border"+V[f]+"Width",!0,e)));return g}function fb(b,c,e){var f=!0,g="width"===c?b.offsetWidth:b.offsetHeight,h=Ra(b),i=l.boxSizing&&"border-box"===n.css(b,"boxSizing",!1,h);if(d.msFullscreenElement&&a.top!==a&&b.getClientRects().length&&(g=Math.round(100*b.getBoundingClientRect()[c])),0>=g||null==g){if(g=Sa(b,c,h),(0>g||null==g)&&(g=b.style[c]),Oa.test(g))return g;f=i&&(l.boxSizingReliable()||g===b.style[c]),g=parseFloat(g)||0}return g+eb(b,c,e||(i?"border":"content"),f,h)+"px"}n.extend({cssHooks:{opacity:{get:function(a,b){if(b){var c=Sa(a,"opacity");return""===c?"1":c}}}},cssNumber:{animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{"float":l.cssFloat?"cssFloat":"styleFloat"},style:function(a,b,c,d){if(a&&3!==a.nodeType&&8!==a.nodeType&&a.style){var e,f,g,h=n.camelCase(b),i=a.style;if(b=n.cssProps[h]||(n.cssProps[h]=bb(h)||h),g=n.cssHooks[b]||n.cssHooks[h],void 0===c)return g&&"get"in g&&void 0!==(e=g.get(a,!1,d))?e:i[b];if(f=typeof c,"string"===f&&(e=U.exec(c))&&e[1]&&(c=X(a,b,e),f="number"),null!=c&&c===c&&("number"===f&&(c+=e&&e[3]||(n.cssNumber[h]?"":"px")),l.clearCloneStyle||""!==c||0!==b.indexOf("background")||(i[b]="inherit"),!(g&&"set"in g&&void 0===(c=g.set(a,c,d)))))try{i[b]=c}catch(j){}}},css:function(a,b,c,d){var e,f,g,h=n.camelCase(b);return b=n.cssProps[h]||(n.cssProps[h]=bb(h)||h),g=n.cssHooks[b]||n.cssHooks[h],g&&"get"in g&&(f=g.get(a,!0,c)),void 0===f&&(f=Sa(a,b,d)),"normal"===f&&b in $a&&(f=$a[b]),""===c||c?(e=parseFloat(f),c===!0||isFinite(e)?e||0:f):f}}),n.each(["height","width"],function(a,b){n.cssHooks[b]={get:function(a,c,d){return c?Xa.test(n.css(a,"display"))&&0===a.offsetWidth?Pa(a,Za,function(){return fb(a,b,d)}):fb(a,b,d):void 0},set:function(a,c,d){var e=d&&Ra(a);return db(a,c,d?eb(a,b,d,l.boxSizing&&"border-box"===n.css(a,"boxSizing",!1,e),e):0)}}}),l.opacity||(n.cssHooks.opacity={get:function(a,b){return Wa.test((b&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?.01*parseFloat(RegExp.$1)+"":b?"1":""},set:function(a,b){var c=a.style,d=a.currentStyle,e=n.isNumeric(b)?"alpha(opacity="+100*b+")":"",f=d&&d.filter||c.filter||"";c.zoom=1,(b>=1||""===b)&&""===n.trim(f.replace(Va,""))&&c.removeAttribute&&(c.removeAttribute("filter"),""===b||d&&!d.filter)||(c.filter=Va.test(f)?f.replace(Va,e):f+" "+e)}}),n.cssHooks.marginRight=Ua(l.reliableMarginRight,function(a,b){return b?Pa(a,{display:"inline-block"},Sa,[a,"marginRight"]):void 0}),n.cssHooks.marginLeft=Ua(l.reliableMarginLeft,function(a,b){
return b?(parseFloat(Sa(a,"marginLeft"))||(n.contains(a.ownerDocument,a)?a.getBoundingClientRect().left-Pa(a,{marginLeft:0},function(){return a.getBoundingClientRect().left}):0))+"px":void 0}),n.each({margin:"",padding:"",border:"Width"},function(a,b){n.cssHooks[a+b]={expand:function(c){for(var d=0,e={},f="string"==typeof c?c.split(" "):[c];4>d;d++)e[a+V[d]+b]=f[d]||f[d-2]||f[0];return e}},Na.test(a)||(n.cssHooks[a+b].set=db)}),n.fn.extend({css:function(a,b){return Y(this,function(a,b,c){var d,e,f={},g=0;if(n.isArray(b)){for(d=Ra(a),e=b.length;e>g;g++)f[b[g]]=n.css(a,b[g],!1,d);return f}return void 0!==c?n.style(a,b,c):n.css(a,b)},a,b,arguments.length>1)},show:function(){return cb(this,!0)},hide:function(){return cb(this)},toggle:function(a){return"boolean"==typeof a?a?this.show():this.hide():this.each(function(){W(this)?n(this).show():n(this).hide()})}});function gb(a,b,c,d,e){return new gb.prototype.init(a,b,c,d,e)}n.Tween=gb,gb.prototype={constructor:gb,init:function(a,b,c,d,e,f){this.elem=a,this.prop=c,this.easing=e||n.easing._default,this.options=b,this.start=this.now=this.cur(),this.end=d,this.unit=f||(n.cssNumber[c]?"":"px")},cur:function(){var a=gb.propHooks[this.prop];return a&&a.get?a.get(this):gb.propHooks._default.get(this)},run:function(a){var b,c=gb.propHooks[this.prop];return this.options.duration?this.pos=b=n.easing[this.easing](a,this.options.duration*a,0,1,this.options.duration):this.pos=b=a,this.now=(this.end-this.start)*b+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):gb.propHooks._default.set(this),this}},gb.prototype.init.prototype=gb.prototype,gb.propHooks={_default:{get:function(a){var b;return 1!==a.elem.nodeType||null!=a.elem[a.prop]&&null==a.elem.style[a.prop]?a.elem[a.prop]:(b=n.css(a.elem,a.prop,""),b&&"auto"!==b?b:0)},set:function(a){n.fx.step[a.prop]?n.fx.step[a.prop](a):1!==a.elem.nodeType||null==a.elem.style[n.cssProps[a.prop]]&&!n.cssHooks[a.prop]?a.elem[a.prop]=a.now:n.style(a.elem,a.prop,a.now+a.unit)}}},gb.propHooks.scrollTop=gb.propHooks.scrollLeft={set:function(a){a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)}},n.easing={linear:function(a){return a},swing:function(a){return.5-Math.cos(a*Math.PI)/2},_default:"swing"},n.fx=gb.prototype.init,n.fx.step={};var hb,ib,jb=/^(?:toggle|show|hide)$/,kb=/queueHooks$/;function lb(){return a.setTimeout(function(){hb=void 0}),hb=n.now()}function mb(a,b){var c,d={height:a},e=0;for(b=b?1:0;4>e;e+=2-b)c=V[e],d["margin"+c]=d["padding"+c]=a;return b&&(d.opacity=d.width=a),d}function nb(a,b,c){for(var d,e=(qb.tweeners[b]||[]).concat(qb.tweeners["*"]),f=0,g=e.length;g>f;f++)if(d=e[f].call(c,b,a))return d}function ob(a,b,c){var d,e,f,g,h,i,j,k,m=this,o={},p=a.style,q=a.nodeType&&W(a),r=n._data(a,"fxshow");c.queue||(h=n._queueHooks(a,"fx"),null==h.unqueued&&(h.unqueued=0,i=h.empty.fire,h.empty.fire=function(){h.unqueued||i()}),h.unqueued++,m.always(function(){m.always(function(){h.unqueued--,n.queue(a,"fx").length||h.empty.fire()})})),1===a.nodeType&&("height"in b||"width"in b)&&(c.overflow=[p.overflow,p.overflowX,p.overflowY],j=n.css(a,"display"),k="none"===j?n._data(a,"olddisplay")||Ma(a.nodeName):j,"inline"===k&&"none"===n.css(a,"float")&&(l.inlineBlockNeedsLayout&&"inline"!==Ma(a.nodeName)?p.zoom=1:p.display="inline-block")),c.overflow&&(p.overflow="hidden",l.shrinkWrapBlocks()||m.always(function(){p.overflow=c.overflow[0],p.overflowX=c.overflow[1],p.overflowY=c.overflow[2]}));for(d in b)if(e=b[d],jb.exec(e)){if(delete b[d],f=f||"toggle"===e,e===(q?"hide":"show")){if("show"!==e||!r||void 0===r[d])continue;q=!0}o[d]=r&&r[d]||n.style(a,d)}else j=void 0;if(n.isEmptyObject(o))"inline"===("none"===j?Ma(a.nodeName):j)&&(p.display=j);else{r?"hidden"in r&&(q=r.hidden):r=n._data(a,"fxshow",{}),f&&(r.hidden=!q),q?n(a).show():m.done(function(){n(a).hide()}),m.done(function(){var b;n._removeData(a,"fxshow");for(b in o)n.style(a,b,o[b])});for(d in o)g=nb(q?r[d]:0,d,m),d in r||(r[d]=g.start,q&&(g.end=g.start,g.start="width"===d||"height"===d?1:0))}}function pb(a,b){var c,d,e,f,g;for(c in a)if(d=n.camelCase(c),e=b[d],f=a[c],n.isArray(f)&&(e=f[1],f=a[c]=f[0]),c!==d&&(a[d]=f,delete a[c]),g=n.cssHooks[d],g&&"expand"in g){f=g.expand(f),delete a[d];for(c in f)c in a||(a[c]=f[c],b[c]=e)}else b[d]=e}function qb(a,b,c){var d,e,f=0,g=qb.prefilters.length,h=n.Deferred().always(function(){delete i.elem}),i=function(){if(e)return!1;for(var b=hb||lb(),c=Math.max(0,j.startTime+j.duration-b),d=c/j.duration||0,f=1-d,g=0,i=j.tweens.length;i>g;g++)j.tweens[g].run(f);return h.notifyWith(a,[j,f,c]),1>f&&i?c:(h.resolveWith(a,[j]),!1)},j=h.promise({elem:a,props:n.extend({},b),opts:n.extend(!0,{specialEasing:{},easing:n.easing._default},c),originalProperties:b,originalOptions:c,startTime:hb||lb(),duration:c.duration,tweens:[],createTween:function(b,c){var d=n.Tween(a,j.opts,b,c,j.opts.specialEasing[b]||j.opts.easing);return j.tweens.push(d),d},stop:function(b){var c=0,d=b?j.tweens.length:0;if(e)return this;for(e=!0;d>c;c++)j.tweens[c].run(1);return b?(h.notifyWith(a,[j,1,0]),h.resolveWith(a,[j,b])):h.rejectWith(a,[j,b]),this}}),k=j.props;for(pb(k,j.opts.specialEasing);g>f;f++)if(d=qb.prefilters[f].call(j,a,k,j.opts))return n.isFunction(d.stop)&&(n._queueHooks(j.elem,j.opts.queue).stop=n.proxy(d.stop,d)),d;return n.map(k,nb,j),n.isFunction(j.opts.start)&&j.opts.start.call(a,j),n.fx.timer(n.extend(i,{elem:a,anim:j,queue:j.opts.queue})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)}n.Animation=n.extend(qb,{tweeners:{"*":[function(a,b){var c=this.createTween(a,b);return X(c.elem,a,U.exec(b),c),c}]},tweener:function(a,b){n.isFunction(a)?(b=a,a=["*"]):a=a.match(G);for(var c,d=0,e=a.length;e>d;d++)c=a[d],qb.tweeners[c]=qb.tweeners[c]||[],qb.tweeners[c].unshift(b)},prefilters:[ob],prefilter:function(a,b){b?qb.prefilters.unshift(a):qb.prefilters.push(a)}}),n.speed=function(a,b,c){var d=a&&"object"==typeof a?n.extend({},a):{complete:c||!c&&b||n.isFunction(a)&&a,duration:a,easing:c&&b||b&&!n.isFunction(b)&&b};return d.duration=n.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in n.fx.speeds?n.fx.speeds[d.duration]:n.fx.speeds._default,null!=d.queue&&d.queue!==!0||(d.queue="fx"),d.old=d.complete,d.complete=function(){n.isFunction(d.old)&&d.old.call(this),d.queue&&n.dequeue(this,d.queue)},d},n.fn.extend({fadeTo:function(a,b,c,d){return this.filter(W).css("opacity",0).show().end().animate({opacity:b},a,c,d)},animate:function(a,b,c,d){var e=n.isEmptyObject(a),f=n.speed(b,c,d),g=function(){var b=qb(this,n.extend({},a),f);(e||n._data(this,"finish"))&&b.stop(!0)};return g.finish=g,e||f.queue===!1?this.each(g):this.queue(f.queue,g)},stop:function(a,b,c){var d=function(a){var b=a.stop;delete a.stop,b(c)};return"string"!=typeof a&&(c=b,b=a,a=void 0),b&&a!==!1&&this.queue(a||"fx",[]),this.each(function(){var b=!0,e=null!=a&&a+"queueHooks",f=n.timers,g=n._data(this);if(e)g[e]&&g[e].stop&&d(g[e]);else for(e in g)g[e]&&g[e].stop&&kb.test(e)&&d(g[e]);for(e=f.length;e--;)f[e].elem!==this||null!=a&&f[e].queue!==a||(f[e].anim.stop(c),b=!1,f.splice(e,1));!b&&c||n.dequeue(this,a)})},finish:function(a){return a!==!1&&(a=a||"fx"),this.each(function(){var b,c=n._data(this),d=c[a+"queue"],e=c[a+"queueHooks"],f=n.timers,g=d?d.length:0;for(c.finish=!0,n.queue(this,a,[]),e&&e.stop&&e.stop.call(this,!0),b=f.length;b--;)f[b].elem===this&&f[b].queue===a&&(f[b].anim.stop(!0),f.splice(b,1));for(b=0;g>b;b++)d[b]&&d[b].finish&&d[b].finish.call(this);delete c.finish})}}),n.each(["toggle","show","hide"],function(a,b){var c=n.fn[b];n.fn[b]=function(a,d,e){return null==a||"boolean"==typeof a?c.apply(this,arguments):this.animate(mb(b,!0),a,d,e)}}),n.each({slideDown:mb("show"),slideUp:mb("hide"),slideToggle:mb("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(a,b){n.fn[a]=function(a,c,d){return this.animate(b,a,c,d)}}),n.timers=[],n.fx.tick=function(){var a,b=n.timers,c=0;for(hb=n.now();c<b.length;c++)a=b[c],a()||b[c]!==a||b.splice(c--,1);b.length||n.fx.stop(),hb=void 0},n.fx.timer=function(a){n.timers.push(a),a()?n.fx.start():n.timers.pop()},n.fx.interval=13,n.fx.start=function(){ib||(ib=a.setInterval(n.fx.tick,n.fx.interval))},n.fx.stop=function(){a.clearInterval(ib),ib=null},n.fx.speeds={slow:600,fast:200,_default:400},n.fn.delay=function(b,c){return b=n.fx?n.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){var e=a.setTimeout(c,b);d.stop=function(){a.clearTimeout(e)}})},function(){var a,b=d.createElement("input"),c=d.createElement("div"),e=d.createElement("select"),f=e.appendChild(d.createElement("option"));c=d.createElement("div"),c.setAttribute("className","t"),c.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>",a=c.getElementsByTagName("a")[0],b.setAttribute("type","checkbox"),c.appendChild(b),a=c.getElementsByTagName("a")[0],a.style.cssText="top:1px",l.getSetAttribute="t"!==c.className,l.style=/top/.test(a.getAttribute("style")),l.hrefNormalized="/a"===a.getAttribute("href"),l.checkOn=!!b.value,l.optSelected=f.selected,l.enctype=!!d.createElement("form").enctype,e.disabled=!0,l.optDisabled=!f.disabled,b=d.createElement("input"),b.setAttribute("value",""),l.input=""===b.getAttribute("value"),b.value="t",b.setAttribute("type","radio"),l.radioValue="t"===b.value}();var rb=/\r/g,sb=/[\x20\t\r\n\f]+/g;n.fn.extend({val:function(a){var b,c,d,e=this[0];{if(arguments.length)return d=n.isFunction(a),this.each(function(c){var e;1===this.nodeType&&(e=d?a.call(this,c,n(this).val()):a,null==e?e="":"number"==typeof e?e+="":n.isArray(e)&&(e=n.map(e,function(a){return null==a?"":a+""})),b=n.valHooks[this.type]||n.valHooks[this.nodeName.toLowerCase()],b&&"set"in b&&void 0!==b.set(this,e,"value")||(this.value=e))});if(e)return b=n.valHooks[e.type]||n.valHooks[e.nodeName.toLowerCase()],b&&"get"in b&&void 0!==(c=b.get(e,"value"))?c:(c=e.value,"string"==typeof c?c.replace(rb,""):null==c?"":c)}}}),n.extend({valHooks:{option:{get:function(a){var b=n.find.attr(a,"value");return null!=b?b:n.trim(n.text(a)).replace(sb," ")}},select:{get:function(a){for(var b,c,d=a.options,e=a.selectedIndex,f="select-one"===a.type||0>e,g=f?null:[],h=f?e+1:d.length,i=0>e?h:f?e:0;h>i;i++)if(c=d[i],(c.selected||i===e)&&(l.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!n.nodeName(c.parentNode,"optgroup"))){if(b=n(c).val(),f)return b;g.push(b)}return g},set:function(a,b){var c,d,e=a.options,f=n.makeArray(b),g=e.length;while(g--)if(d=e[g],n.inArray(n.valHooks.option.get(d),f)>-1)try{d.selected=c=!0}catch(h){d.scrollHeight}else d.selected=!1;return c||(a.selectedIndex=-1),e}}}}),n.each(["radio","checkbox"],function(){n.valHooks[this]={set:function(a,b){return n.isArray(b)?a.checked=n.inArray(n(a).val(),b)>-1:void 0}},l.checkOn||(n.valHooks[this].get=function(a){return null===a.getAttribute("value")?"on":a.value})});var tb,ub,vb=n.expr.attrHandle,wb=/^(?:checked|selected)$/i,xb=l.getSetAttribute,yb=l.input;n.fn.extend({attr:function(a,b){return Y(this,n.attr,a,b,arguments.length>1)},removeAttr:function(a){return this.each(function(){n.removeAttr(this,a)})}}),n.extend({attr:function(a,b,c){var d,e,f=a.nodeType;if(3!==f&&8!==f&&2!==f)return"undefined"==typeof a.getAttribute?n.prop(a,b,c):(1===f&&n.isXMLDoc(a)||(b=b.toLowerCase(),e=n.attrHooks[b]||(n.expr.match.bool.test(b)?ub:tb)),void 0!==c?null===c?void n.removeAttr(a,b):e&&"set"in e&&void 0!==(d=e.set(a,c,b))?d:(a.setAttribute(b,c+""),c):e&&"get"in e&&null!==(d=e.get(a,b))?d:(d=n.find.attr(a,b),null==d?void 0:d))},attrHooks:{type:{set:function(a,b){if(!l.radioValue&&"radio"===b&&n.nodeName(a,"input")){var c=a.value;return a.setAttribute("type",b),c&&(a.value=c),b}}}},removeAttr:function(a,b){var c,d,e=0,f=b&&b.match(G);if(f&&1===a.nodeType)while(c=f[e++])d=n.propFix[c]||c,n.expr.match.bool.test(c)?yb&&xb||!wb.test(c)?a[d]=!1:a[n.camelCase("default-"+c)]=a[d]=!1:n.attr(a,c,""),a.removeAttribute(xb?c:d)}}),ub={set:function(a,b,c){return b===!1?n.removeAttr(a,c):yb&&xb||!wb.test(c)?a.setAttribute(!xb&&n.propFix[c]||c,c):a[n.camelCase("default-"+c)]=a[c]=!0,c}},n.each(n.expr.match.bool.source.match(/\w+/g),function(a,b){var c=vb[b]||n.find.attr;yb&&xb||!wb.test(b)?vb[b]=function(a,b,d){var e,f;return d||(f=vb[b],vb[b]=e,e=null!=c(a,b,d)?b.toLowerCase():null,vb[b]=f),e}:vb[b]=function(a,b,c){return c?void 0:a[n.camelCase("default-"+b)]?b.toLowerCase():null}}),yb&&xb||(n.attrHooks.value={set:function(a,b,c){return n.nodeName(a,"input")?void(a.defaultValue=b):tb&&tb.set(a,b,c)}}),xb||(tb={set:function(a,b,c){var d=a.getAttributeNode(c);return d||a.setAttributeNode(d=a.ownerDocument.createAttribute(c)),d.value=b+="","value"===c||b===a.getAttribute(c)?b:void 0}},vb.id=vb.name=vb.coords=function(a,b,c){var d;return c?void 0:(d=a.getAttributeNode(b))&&""!==d.value?d.value:null},n.valHooks.button={get:function(a,b){var c=a.getAttributeNode(b);return c&&c.specified?c.value:void 0},set:tb.set},n.attrHooks.contenteditable={set:function(a,b,c){tb.set(a,""===b?!1:b,c)}},n.each(["width","height"],function(a,b){n.attrHooks[b]={set:function(a,c){return""===c?(a.setAttribute(b,"auto"),c):void 0}}})),l.style||(n.attrHooks.style={get:function(a){return a.style.cssText||void 0},set:function(a,b){return a.style.cssText=b+""}});var zb=/^(?:input|select|textarea|button|object)$/i,Ab=/^(?:a|area)$/i;n.fn.extend({prop:function(a,b){return Y(this,n.prop,a,b,arguments.length>1)},removeProp:function(a){return a=n.propFix[a]||a,this.each(function(){try{this[a]=void 0,delete this[a]}catch(b){}})}}),n.extend({prop:function(a,b,c){var d,e,f=a.nodeType;if(3!==f&&8!==f&&2!==f)return 1===f&&n.isXMLDoc(a)||(b=n.propFix[b]||b,e=n.propHooks[b]),void 0!==c?e&&"set"in e&&void 0!==(d=e.set(a,c,b))?d:a[b]=c:e&&"get"in e&&null!==(d=e.get(a,b))?d:a[b]},propHooks:{tabIndex:{get:function(a){var b=n.find.attr(a,"tabindex");return b?parseInt(b,10):zb.test(a.nodeName)||Ab.test(a.nodeName)&&a.href?0:-1}}},propFix:{"for":"htmlFor","class":"className"}}),l.hrefNormalized||n.each(["href","src"],function(a,b){n.propHooks[b]={get:function(a){return a.getAttribute(b,4)}}}),l.optSelected||(n.propHooks.selected={get:function(a){var b=a.parentNode;return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null},set:function(a){var b=a.parentNode;b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)}}),n.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){n.propFix[this.toLowerCase()]=this}),l.enctype||(n.propFix.enctype="encoding");var Bb=/[\t\r\n\f]/g;function Cb(a){return n.attr(a,"class")||""}n.fn.extend({addClass:function(a){var b,c,d,e,f,g,h,i=0;if(n.isFunction(a))return this.each(function(b){n(this).addClass(a.call(this,b,Cb(this)))});if("string"==typeof a&&a){b=a.match(G)||[];while(c=this[i++])if(e=Cb(c),d=1===c.nodeType&&(" "+e+" ").replace(Bb," ")){g=0;while(f=b[g++])d.indexOf(" "+f+" ")<0&&(d+=f+" ");h=n.trim(d),e!==h&&n.attr(c,"class",h)}}return this},removeClass:function(a){var b,c,d,e,f,g,h,i=0;if(n.isFunction(a))return this.each(function(b){n(this).removeClass(a.call(this,b,Cb(this)))});if(!arguments.length)return this.attr("class","");if("string"==typeof a&&a){b=a.match(G)||[];while(c=this[i++])if(e=Cb(c),d=1===c.nodeType&&(" "+e+" ").replace(Bb," ")){g=0;while(f=b[g++])while(d.indexOf(" "+f+" ")>-1)d=d.replace(" "+f+" "," ");h=n.trim(d),e!==h&&n.attr(c,"class",h)}}return this},toggleClass:function(a,b){var c=typeof a;return"boolean"==typeof b&&"string"===c?b?this.addClass(a):this.removeClass(a):n.isFunction(a)?this.each(function(c){n(this).toggleClass(a.call(this,c,Cb(this),b),b)}):this.each(function(){var b,d,e,f;if("string"===c){d=0,e=n(this),f=a.match(G)||[];while(b=f[d++])e.hasClass(b)?e.removeClass(b):e.addClass(b)}else void 0!==a&&"boolean"!==c||(b=Cb(this),b&&n._data(this,"__className__",b),n.attr(this,"class",b||a===!1?"":n._data(this,"__className__")||""))})},hasClass:function(a){var b,c,d=0;b=" "+a+" ";while(c=this[d++])if(1===c.nodeType&&(" "+Cb(c)+" ").replace(Bb," ").indexOf(b)>-1)return!0;return!1}}),n.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),function(a,b){n.fn[b]=function(a,c){return arguments.length>0?this.on(b,null,a,c):this.trigger(b)}}),n.fn.extend({hover:function(a,b){return this.mouseenter(a).mouseleave(b||a)}});var Db=a.location,Eb=n.now(),Fb=/\?/,Gb=/(,)|(\[|{)|(}|])|"(?:[^"\\\r\n]|\\["\\\/bfnrt]|\\u[\da-fA-F]{4})*"\s*:?|true|false|null|-?(?!0\d)\d+(?:\.\d+|)(?:[eE][+-]?\d+|)/g;n.parseJSON=function(b){if(a.JSON&&a.JSON.parse)return a.JSON.parse(b+"");var c,d=null,e=n.trim(b+"");return e&&!n.trim(e.replace(Gb,function(a,b,e,f){return c&&b&&(d=0),0===d?a:(c=e||b,d+=!f-!e,"")}))?Function("return "+e)():n.error("Invalid JSON: "+b)},n.parseXML=function(b){var c,d;if(!b||"string"!=typeof b)return null;try{a.DOMParser?(d=new a.DOMParser,c=d.parseFromString(b,"text/xml")):(c=new a.ActiveXObject("Microsoft.XMLDOM"),c.async="false",c.loadXML(b))}catch(e){c=void 0}return c&&c.documentElement&&!c.getElementsByTagName("parsererror").length||n.error("Invalid XML: "+b),c};var Hb=/#.*$/,Ib=/([?&])_=[^&]*/,Jb=/^(.*?):[ \t]*([^\r\n]*)\r?$/gm,Kb=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Lb=/^(?:GET|HEAD)$/,Mb=/^\/\//,Nb=/^([\w.+-]+:)(?:\/\/(?:[^\/?#]*@|)([^\/?#:]*)(?::(\d+)|)|)/,Ob={},Pb={},Qb="*/".concat("*"),Rb=Db.href,Sb=Nb.exec(Rb.toLowerCase())||[];function Tb(a){return function(b,c){"string"!=typeof b&&(c=b,b="*");var d,e=0,f=b.toLowerCase().match(G)||[];if(n.isFunction(c))while(d=f[e++])"+"===d.charAt(0)?(d=d.slice(1)||"*",(a[d]=a[d]||[]).unshift(c)):(a[d]=a[d]||[]).push(c)}}function Ub(a,b,c,d){var e={},f=a===Pb;function g(h){var i;return e[h]=!0,n.each(a[h]||[],function(a,h){var j=h(b,c,d);return"string"!=typeof j||f||e[j]?f?!(i=j):void 0:(b.dataTypes.unshift(j),g(j),!1)}),i}return g(b.dataTypes[0])||!e["*"]&&g("*")}function Vb(a,b){var c,d,e=n.ajaxSettings.flatOptions||{};for(d in b)void 0!==b[d]&&((e[d]?a:c||(c={}))[d]=b[d]);return c&&n.extend(!0,a,c),a}function Wb(a,b,c){var d,e,f,g,h=a.contents,i=a.dataTypes;while("*"===i[0])i.shift(),void 0===e&&(e=a.mimeType||b.getResponseHeader("Content-Type"));if(e)for(g in h)if(h[g]&&h[g].test(e)){i.unshift(g);break}if(i[0]in c)f=i[0];else{for(g in c){if(!i[0]||a.converters[g+" "+i[0]]){f=g;break}d||(d=g)}f=f||d}return f?(f!==i[0]&&i.unshift(f),c[f]):void 0}function Xb(a,b,c,d){var e,f,g,h,i,j={},k=a.dataTypes.slice();if(k[1])for(g in a.converters)j[g.toLowerCase()]=a.converters[g];f=k.shift();while(f)if(a.responseFields[f]&&(c[a.responseFields[f]]=b),!i&&d&&a.dataFilter&&(b=a.dataFilter(b,a.dataType)),i=f,f=k.shift())if("*"===f)f=i;else if("*"!==i&&i!==f){if(g=j[i+" "+f]||j["* "+f],!g)for(e in j)if(h=e.split(" "),h[1]===f&&(g=j[i+" "+h[0]]||j["* "+h[0]])){g===!0?g=j[e]:j[e]!==!0&&(f=h[0],k.unshift(h[1]));break}if(g!==!0)if(g&&a["throws"])b=g(b);else try{b=g(b)}catch(l){return{state:"parsererror",error:g?l:"No conversion from "+i+" to "+f}}}return{state:"success",data:b}}n.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Rb,type:"GET",isLocal:Kb.test(Sb[1]),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":Qb,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":n.parseJSON,"text xml":n.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(a,b){return b?Vb(Vb(a,n.ajaxSettings),b):Vb(n.ajaxSettings,a)},ajaxPrefilter:Tb(Ob),ajaxTransport:Tb(Pb),ajax:function(b,c){"object"==typeof b&&(c=b,b=void 0),c=c||{};var d,e,f,g,h,i,j,k,l=n.ajaxSetup({},c),m=l.context||l,o=l.context&&(m.nodeType||m.jquery)?n(m):n.event,p=n.Deferred(),q=n.Callbacks("once memory"),r=l.statusCode||{},s={},t={},u=0,v="canceled",w={readyState:0,getResponseHeader:function(a){var b;if(2===u){if(!k){k={};while(b=Jb.exec(g))k[b[1].toLowerCase()]=b[2]}b=k[a.toLowerCase()]}return null==b?null:b},getAllResponseHeaders:function(){return 2===u?g:null},setRequestHeader:function(a,b){var c=a.toLowerCase();return u||(a=t[c]=t[c]||a,s[a]=b),this},overrideMimeType:function(a){return u||(l.mimeType=a),this},statusCode:function(a){var b;if(a)if(2>u)for(b in a)r[b]=[r[b],a[b]];else w.always(a[w.status]);return this},abort:function(a){var b=a||v;return j&&j.abort(b),y(0,b),this}};if(p.promise(w).complete=q.add,w.success=w.done,w.error=w.fail,l.url=((b||l.url||Rb)+"").replace(Hb,"").replace(Mb,Sb[1]+"//"),l.type=c.method||c.type||l.method||l.type,l.dataTypes=n.trim(l.dataType||"*").toLowerCase().match(G)||[""],null==l.crossDomain&&(d=Nb.exec(l.url.toLowerCase()),l.crossDomain=!(!d||d[1]===Sb[1]&&d[2]===Sb[2]&&(d[3]||("http:"===d[1]?"80":"443"))===(Sb[3]||("http:"===Sb[1]?"80":"443")))),l.data&&l.processData&&"string"!=typeof l.data&&(l.data=n.param(l.data,l.traditional)),Ub(Ob,l,c,w),2===u)return w;i=n.event&&l.global,i&&0===n.active++&&n.event.trigger("ajaxStart"),l.type=l.type.toUpperCase(),l.hasContent=!Lb.test(l.type),f=l.url,l.hasContent||(l.data&&(f=l.url+=(Fb.test(f)?"&":"?")+l.data,delete l.data),l.cache===!1&&(l.url=Ib.test(f)?f.replace(Ib,"$1_="+Eb++):f+(Fb.test(f)?"&":"?")+"_="+Eb++)),l.ifModified&&(n.lastModified[f]&&w.setRequestHeader("If-Modified-Since",n.lastModified[f]),n.etag[f]&&w.setRequestHeader("If-None-Match",n.etag[f])),(l.data&&l.hasContent&&l.contentType!==!1||c.contentType)&&w.setRequestHeader("Content-Type",l.contentType),w.setRequestHeader("Accept",l.dataTypes[0]&&l.accepts[l.dataTypes[0]]?l.accepts[l.dataTypes[0]]+("*"!==l.dataTypes[0]?", "+Qb+"; q=0.01":""):l.accepts["*"]);for(e in l.headers)w.setRequestHeader(e,l.headers[e]);if(l.beforeSend&&(l.beforeSend.call(m,w,l)===!1||2===u))return w.abort();v="abort";for(e in{success:1,error:1,complete:1})w[e](l[e]);if(j=Ub(Pb,l,c,w)){if(w.readyState=1,i&&o.trigger("ajaxSend",[w,l]),2===u)return w;l.async&&l.timeout>0&&(h=a.setTimeout(function(){w.abort("timeout")},l.timeout));try{u=1,j.send(s,y)}catch(x){if(!(2>u))throw x;y(-1,x)}}else y(-1,"No Transport");function y(b,c,d,e){var k,s,t,v,x,y=c;2!==u&&(u=2,h&&a.clearTimeout(h),j=void 0,g=e||"",w.readyState=b>0?4:0,k=b>=200&&300>b||304===b,d&&(v=Wb(l,w,d)),v=Xb(l,v,w,k),k?(l.ifModified&&(x=w.getResponseHeader("Last-Modified"),x&&(n.lastModified[f]=x),x=w.getResponseHeader("etag"),x&&(n.etag[f]=x)),204===b||"HEAD"===l.type?y="nocontent":304===b?y="notmodified":(y=v.state,s=v.data,t=v.error,k=!t)):(t=y,!b&&y||(y="error",0>b&&(b=0))),w.status=b,w.statusText=(c||y)+"",k?p.resolveWith(m,[s,y,w]):p.rejectWith(m,[w,y,t]),w.statusCode(r),r=void 0,i&&o.trigger(k?"ajaxSuccess":"ajaxError",[w,l,k?s:t]),q.fireWith(m,[w,y]),i&&(o.trigger("ajaxComplete",[w,l]),--n.active||n.event.trigger("ajaxStop")))}return w},getJSON:function(a,b,c){return n.get(a,b,c,"json")},getScript:function(a,b){return n.get(a,void 0,b,"script")}}),n.each(["get","post"],function(a,b){n[b]=function(a,c,d,e){return n.isFunction(c)&&(e=e||d,d=c,c=void 0),n.ajax(n.extend({url:a,type:b,dataType:e,data:c,success:d},n.isPlainObject(a)&&a))}}),n._evalUrl=function(a){return n.ajax({url:a,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0})},n.fn.extend({wrapAll:function(a){if(n.isFunction(a))return this.each(function(b){n(this).wrapAll(a.call(this,b))});if(this[0]){var b=n(a,this[0].ownerDocument).eq(0).clone(!0);this[0].parentNode&&b.insertBefore(this[0]),b.map(function(){var a=this;while(a.firstChild&&1===a.firstChild.nodeType)a=a.firstChild;return a}).append(this)}return this},wrapInner:function(a){return n.isFunction(a)?this.each(function(b){n(this).wrapInner(a.call(this,b))}):this.each(function(){var b=n(this),c=b.contents();c.length?c.wrapAll(a):b.append(a)})},wrap:function(a){var b=n.isFunction(a);return this.each(function(c){n(this).wrapAll(b?a.call(this,c):a)})},unwrap:function(){return this.parent().each(function(){n.nodeName(this,"body")||n(this).replaceWith(this.childNodes)}).end()}});function Yb(a){return a.style&&a.style.display||n.css(a,"display")}function Zb(a){while(a&&1===a.nodeType){if("none"===Yb(a)||"hidden"===a.type)return!0;a=a.parentNode}return!1}n.expr.filters.hidden=function(a){return l.reliableHiddenOffsets()?a.offsetWidth<=0&&a.offsetHeight<=0&&!a.getClientRects().length:Zb(a)},n.expr.filters.visible=function(a){return!n.expr.filters.hidden(a)};var $b=/%20/g,_b=/\[\]$/,ac=/\r?\n/g,bc=/^(?:submit|button|image|reset|file)$/i,cc=/^(?:input|select|textarea|keygen)/i;function dc(a,b,c,d){var e;if(n.isArray(b))n.each(b,function(b,e){c||_b.test(a)?d(a,e):dc(a+"["+("object"==typeof e&&null!=e?b:"")+"]",e,c,d)});else if(c||"object"!==n.type(b))d(a,b);else for(e in b)dc(a+"["+e+"]",b[e],c,d)}n.param=function(a,b){var c,d=[],e=function(a,b){b=n.isFunction(b)?b():null==b?"":b,d[d.length]=encodeURIComponent(a)+"="+encodeURIComponent(b)};if(void 0===b&&(b=n.ajaxSettings&&n.ajaxSettings.traditional),n.isArray(a)||a.jquery&&!n.isPlainObject(a))n.each(a,function(){e(this.name,this.value)});else for(c in a)dc(c,a[c],b,e);return d.join("&").replace($b,"+")},n.fn.extend({serialize:function(){return n.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var a=n.prop(this,"elements");return a?n.makeArray(a):this}).filter(function(){var a=this.type;return this.name&&!n(this).is(":disabled")&&cc.test(this.nodeName)&&!bc.test(a)&&(this.checked||!Z.test(a))}).map(function(a,b){var c=n(this).val();return null==c?null:n.isArray(c)?n.map(c,function(a){return{name:b.name,value:a.replace(ac,"\r\n")}}):{name:b.name,value:c.replace(ac,"\r\n")}}).get()}}),n.ajaxSettings.xhr=void 0!==a.ActiveXObject?function(){return this.isLocal?ic():d.documentMode>8?hc():/^(get|post|head|put|delete|options)$/i.test(this.type)&&hc()||ic()}:hc;var ec=0,fc={},gc=n.ajaxSettings.xhr();a.attachEvent&&a.attachEvent("onunload",function(){for(var a in fc)fc[a](void 0,!0)}),l.cors=!!gc&&"withCredentials"in gc,gc=l.ajax=!!gc,gc&&n.ajaxTransport(function(b){if(!b.crossDomain||l.cors){var c;return{send:function(d,e){var f,g=b.xhr(),h=++ec;if(g.open(b.type,b.url,b.async,b.username,b.password),b.xhrFields)for(f in b.xhrFields)g[f]=b.xhrFields[f];b.mimeType&&g.overrideMimeType&&g.overrideMimeType(b.mimeType),b.crossDomain||d["X-Requested-With"]||(d["X-Requested-With"]="XMLHttpRequest");for(f in d)void 0!==d[f]&&g.setRequestHeader(f,d[f]+"");g.send(b.hasContent&&b.data||null),c=function(a,d){var f,i,j;if(c&&(d||4===g.readyState))if(delete fc[h],c=void 0,g.onreadystatechange=n.noop,d)4!==g.readyState&&g.abort();else{j={},f=g.status,"string"==typeof g.responseText&&(j.text=g.responseText);try{i=g.statusText}catch(k){i=""}f||!b.isLocal||b.crossDomain?1223===f&&(f=204):f=j.text?200:404}j&&e(f,i,j,g.getAllResponseHeaders())},b.async?4===g.readyState?a.setTimeout(c):g.onreadystatechange=fc[h]=c:c()},abort:function(){c&&c(void 0,!0)}}}});function hc(){try{return new a.XMLHttpRequest}catch(b){}}function ic(){try{return new a.ActiveXObject("Microsoft.XMLHTTP")}catch(b){}}n.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(a){return n.globalEval(a),a}}}),n.ajaxPrefilter("script",function(a){void 0===a.cache&&(a.cache=!1),a.crossDomain&&(a.type="GET",a.global=!1)}),n.ajaxTransport("script",function(a){if(a.crossDomain){var b,c=d.head||n("head")[0]||d.documentElement;return{send:function(e,f){b=d.createElement("script"),b.async=!0,a.scriptCharset&&(b.charset=a.scriptCharset),b.src=a.url,b.onload=b.onreadystatechange=function(a,c){(c||!b.readyState||/loaded|complete/.test(b.readyState))&&(b.onload=b.onreadystatechange=null,b.parentNode&&b.parentNode.removeChild(b),b=null,c||f(200,"success"))},c.insertBefore(b,c.firstChild)},abort:function(){b&&b.onload(void 0,!0)}}}});var jc=[],kc=/(=)\?(?=&|$)|\?\?/;n.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var a=jc.pop()||n.expando+"_"+Eb++;return this[a]=!0,a}}),n.ajaxPrefilter("json jsonp",function(b,c,d){var e,f,g,h=b.jsonp!==!1&&(kc.test(b.url)?"url":"string"==typeof b.data&&0===(b.contentType||"").indexOf("application/x-www-form-urlencoded")&&kc.test(b.data)&&"data");return h||"jsonp"===b.dataTypes[0]?(e=b.jsonpCallback=n.isFunction(b.jsonpCallback)?b.jsonpCallback():b.jsonpCallback,h?b[h]=b[h].replace(kc,"$1"+e):b.jsonp!==!1&&(b.url+=(Fb.test(b.url)?"&":"?")+b.jsonp+"="+e),b.converters["script json"]=function(){return g||n.error(e+" was not called"),g[0]},b.dataTypes[0]="json",f=a[e],a[e]=function(){g=arguments},d.always(function(){void 0===f?n(a).removeProp(e):a[e]=f,b[e]&&(b.jsonpCallback=c.jsonpCallback,jc.push(e)),g&&n.isFunction(f)&&f(g[0]),g=f=void 0}),"script"):void 0}),n.parseHTML=function(a,b,c){if(!a||"string"!=typeof a)return null;"boolean"==typeof b&&(c=b,b=!1),b=b||d;var e=x.exec(a),f=!c&&[];return e?[b.createElement(e[1])]:(e=ja([a],b,f),f&&f.length&&n(f).remove(),n.merge([],e.childNodes))};var lc=n.fn.load;n.fn.load=function(a,b,c){if("string"!=typeof a&&lc)return lc.apply(this,arguments);var d,e,f,g=this,h=a.indexOf(" ");return h>-1&&(d=n.trim(a.slice(h,a.length)),a=a.slice(0,h)),n.isFunction(b)?(c=b,b=void 0):b&&"object"==typeof b&&(e="POST"),g.length>0&&n.ajax({url:a,type:e||"GET",dataType:"html",data:b}).done(function(a){f=arguments,g.html(d?n("<div>").append(n.parseHTML(a)).find(d):a)}).always(c&&function(a,b){g.each(function(){c.apply(this,f||[a.responseText,b,a])})}),this},n.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(a,b){n.fn[b]=function(a){return this.on(b,a)}}),n.expr.filters.animated=function(a){return n.grep(n.timers,function(b){return a===b.elem}).length};function mc(a){return n.isWindow(a)?a:9===a.nodeType?a.defaultView||a.parentWindow:!1}n.offset={setOffset:function(a,b,c){var d,e,f,g,h,i,j,k=n.css(a,"position"),l=n(a),m={};"static"===k&&(a.style.position="relative"),h=l.offset(),f=n.css(a,"top"),i=n.css(a,"left"),j=("absolute"===k||"fixed"===k)&&n.inArray("auto",[f,i])>-1,j?(d=l.position(),g=d.top,e=d.left):(g=parseFloat(f)||0,e=parseFloat(i)||0),n.isFunction(b)&&(b=b.call(a,c,n.extend({},h))),null!=b.top&&(m.top=b.top-h.top+g),null!=b.left&&(m.left=b.left-h.left+e),"using"in b?b.using.call(a,m):l.css(m)}},n.fn.extend({offset:function(a){if(arguments.length)return void 0===a?this:this.each(function(b){n.offset.setOffset(this,a,b)});var b,c,d={top:0,left:0},e=this[0],f=e&&e.ownerDocument;if(f)return b=f.documentElement,n.contains(b,e)?("undefined"!=typeof e.getBoundingClientRect&&(d=e.getBoundingClientRect()),c=mc(f),{top:d.top+(c.pageYOffset||b.scrollTop)-(b.clientTop||0),left:d.left+(c.pageXOffset||b.scrollLeft)-(b.clientLeft||0)}):d},position:function(){if(this[0]){var a,b,c={top:0,left:0},d=this[0];return"fixed"===n.css(d,"position")?b=d.getBoundingClientRect():(a=this.offsetParent(),b=this.offset(),n.nodeName(a[0],"html")||(c=a.offset()),c.top+=n.css(a[0],"borderTopWidth",!0),c.left+=n.css(a[0],"borderLeftWidth",!0)),{top:b.top-c.top-n.css(d,"marginTop",!0),left:b.left-c.left-n.css(d,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var a=this.offsetParent;while(a&&!n.nodeName(a,"html")&&"static"===n.css(a,"position"))a=a.offsetParent;return a||Qa})}}),n.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(a,b){var c=/Y/.test(b);n.fn[a]=function(d){return Y(this,function(a,d,e){var f=mc(a);return void 0===e?f?b in f?f[b]:f.document.documentElement[d]:a[d]:void(f?f.scrollTo(c?n(f).scrollLeft():e,c?e:n(f).scrollTop()):a[d]=e)},a,d,arguments.length,null)}}),n.each(["top","left"],function(a,b){n.cssHooks[b]=Ua(l.pixelPosition,function(a,c){return c?(c=Sa(a,b),Oa.test(c)?n(a).position()[b]+"px":c):void 0;
})}),n.each({Height:"height",Width:"width"},function(a,b){n.each({padding:"inner"+a,content:b,"":"outer"+a},function(c,d){n.fn[d]=function(d,e){var f=arguments.length&&(c||"boolean"!=typeof d),g=c||(d===!0||e===!0?"margin":"border");return Y(this,function(b,c,d){var e;return n.isWindow(b)?b.document.documentElement["client"+a]:9===b.nodeType?(e=b.documentElement,Math.max(b.body["scroll"+a],e["scroll"+a],b.body["offset"+a],e["offset"+a],e["client"+a])):void 0===d?n.css(b,c,g):n.style(b,c,d,g)},b,f?d:void 0,f,null)}})}),n.fn.extend({bind:function(a,b,c){return this.on(a,null,b,c)},unbind:function(a,b){return this.off(a,null,b)},delegate:function(a,b,c,d){return this.on(b,a,c,d)},undelegate:function(a,b,c){return 1===arguments.length?this.off(a,"**"):this.off(b,a||"**",c)}}),n.fn.size=function(){return this.length},n.fn.andSelf=n.fn.addBack,"function"==typeof define&&define.amd&&define("jquery",[],function(){return n});var nc=a.jQuery,oc=a.$;return n.noConflict=function(b){return a.$===n&&(a.$=oc),b&&a.jQuery===n&&(a.jQuery=nc),n},b||(a.jQuery=a.$=n),n});


// ════ https://www.starbucks.co.jp/common/js/header_footer.js?ver=20170914 ════
/* 2022 ヘッダー変更 */
if(typeof 'undefined' === $j1111) var $j1111 = null;
if(typeof 'undefined' === jQuery) var jQuery = null;
var $jq2022 = $j1111 || jQuery || $;
(function($) {
  const breakPoint = 1024
  window.isSPHeader = window.innerWidth < breakPoint

  $(window).on('load resize orientationchange', function(){
    window.isSPHeader = window.innerWidth < breakPoint
  })

  $(document).ready(function(){
    init()
  })

  function init(){
    initProductSearch()
    setProductImages()
    setCartNum()
    setCurrentMark()
    setToggle()
    setDevLink()
    setDevSrc()
    webviewNone()
    setMarginForBrowser()
    displaySearchKeywordUnder();
    displaySearchAreaTitleWrap();
    setSearchRecentwordList();
    setResentWordDeleteEvent();
    setRiseWordEvent();
    setLoginButtonBackUrl();
  }

  function isDev(){
    return (document.domain === 'www2.starbucks.co.jp'
        || document.domain === 'st2.starbucks.co.jp'
        || document.domain === 'dev2.starbucks.co.jp'
        || document.domain === 'login2.starbucks.co.jp'
        || document.domain === 'member2.starbucks.co.jp'
        || document.domain === 'store2.starbucks.co.jp'
        || document.domain === 'product2.starbucks.co.jp'
        || document.domain === 'dyf2.starbucks.co.jp'
        || document.domain === 'card2.starbucks.co.jp'
        || document.domain === 'sbcard-itg.starbucks.co.jp'
        || document.domain === 'cart2.starbucks.co.jp'
        || document.domain === 'stg.cart.starbucks.co.jp'
        || document.domain === 'dev.cart.starbucks.co.jp'
        || document.domain === 'dev.cart2.starbucks.co.jp'
        || document.domain === 'dev2.cart2.starbucks.co.jp'
        || document.domain === 'dev3.cart2.starbucks.co.jp'
        || document.domain === 'dev4.cart2.starbucks.co.jp'
        || document.domain === 'integ.menu.starbucks.co.jp'
        || document.domain === 'integ2.menu.starbucks.co.jp'
        || document.domain === 'integ3.menu.starbucks.co.jp'
        || document.domain === 'stg.menu.starbucks.co.jp'
        || document.domain === 'gift-test.starbucks.co.jp'
        || document.domain === 'dev.menu.starbucks.co.jp'
        || document.domain === 'dev2.menu.starbucks.co.jp'
        || document.domain === 'dev3.menu.starbucks.co.jp'
        || document.domain === 'cl.dev.cart2.starbucks.co.jp'
        || document.domain === 'st.dev.cart2.starbucks.co.jp'
        || document.domain === 'dev4.cart2.starbucks.co.jp'
        || document.domain === 'reward-itg.starbucks.co.jp'
      )
  }

  function getProductListDomain(){
    return isDev()
      ? '//d3hjbu6zcoe45r.cloudfront.net'
      : '//d3vgbguy0yofad.cloudfront.net';
  }

  function getCommonCfDomain(){
    if (document.domain === 'dev.starbucks.co.jp') {
        return '//dqpw8dh9f7d3f.cloudfront.net';
    }
    return isDev()
      ? '//d3hjbu6zcoe45r.cloudfront.net'
      : '//d3vgbguy0yofad.cloudfront.net';
  }

  function getMenuDomain(){
    return isDev()
      ? '//stg.menu.starbucks.co.jp'
      : '//menu.starbucks.co.jp';
  }

  function getProductDomain(){
    return isDev()
      ? '//product2.starbucks.co.jp'
      : '//product.starbucks.co.jp';
  }

  function initProductSearch(){
    //商品カテゴリーページではセレクトボックスの選択肢を最初から指定
    const presentUrl = window.location.href.split("/").filter(function(str) {
        return str !== "";
    });
    if(/^product/.test(presentUrl[1]) && presentUrl.length > 2) {
        const categoryName = presentUrl[2];
        if($('select[name=search-category] option[value=' + categoryName + ']').length > 0) {
            $('select[name=search-category]').val(categoryName);
        }
    }

    //フリーワード検索関数
    const searchKeyword = function() {
      const searchQuery = $("header #search-keyword").val();
      setSearchKeywordCookie();
      window.location.href = buildSearchURL(searchQuery, '');
    }

    //虫眼鏡マーク押下時にフリーワード検索実行
    $("header .search-keyword-button-area").on("click", function() {
      searchKeyword();
    });
    $("header .search-keyword-button-area").on('touchend', function(){
      searchKeyword();
    });

    //検索窓でエンターを押下したらフリーワード検索を実行する
    $("header #search-keyword").keypress(function(e) {
      if(e.keyCode === 13) {
        searchKeyword();
      }
    });
    
    // キー入力終わりにイベントを設定
    $('header #search-keyword').keyup(function(e){
      setSearchInputwordEvent();
    });
    
    // IME入力終わりにもイベントを設定
    $('header #search-keyword').on('compositionend', function(e){
      setSearchInputwordEvent();
    });

    // 検索の商品カテゴリプルダウンを選択する
    if(location.host.match(/^(product|product2|dev|dev2)/)){
      $('header .search-category option').each(function(){
        const category = $(this).val()
        const list_path_re = new RegExp('^\/'+category+'\/')
        if(location.pathname.match(list_path_re)){
          $(this).prop('selected', true)
        }
      });
    }
  }

  function webviewNone(){
    // webview
    if (navigator.userAgent.indexOf('starbucksjapan/') !== -1 ) {
      $('header').remove();
      $('footer').remove();
      $('.breadcrumb-wrap').remove();
    }
  }

  function setMarginForBrowser(){
    function setMargin(){
      if(window.innerWidth < breakPoint){
        $('.margin-for-browser').css('height', window.outerHeight - window.innerHeight - 40)
      }
      else{
        $('.margin-for-browser').css('height', 0)
      }
    }
    $(window).on('load resize orientationchange', function(){
      setMargin()
    })
    $(window).scroll(function(){
      setMargin()
    })
  }

  //OS枠の画像設定
  function setProductImages(){
    $.getJSON(getProductListDomain()+'/common/json/header/os_header_productList.json', (productJson) => {
        //ビバレッジ、フード、コーヒー豆の画像変更
        const navItem = $('.nav_img');
        if(productJson.product_category_image.beverage){
          navItem.eq(0).attr('src', productJson.product_category_image.beverage);
        }
        if(productJson.product_category_image.food){
          navItem.eq(1).attr('src', productJson.product_category_image.food);
        }
        if(productJson.product_category_image.beans){
          navItem.eq(2).attr('src', productJson.product_category_image.beans);
        }

        //OS商品の情報変更
        const osItemText = $('.tumbler_ttl'), osItemImage = $('.nav_store_img'), osItemLink = $('a.tumbler');
        for(let i = 0; i < 3; i++) {
          if(productJson.os_recommends[i]){
            osItemText.eq(i).text(productJson.os_recommends[i].product_name);
            osItemText.eq(i).append('<span class="en">' + productJson.os_recommends[i].price + '</span>');
            osItemImage.eq(i).attr('src', productJson.os_recommends[i].image);
            osItemLink.eq(i).attr('href', productJson.os_recommends[i].url);
          }
          else{
            $('header .tumbler_content').eq(i).html('')
          }
        }
    });
  }

  /*
   * 簡易版カートの数字変更機能
   */
  //ヘッダのカートの数字変更
  function setCartNum(){
    if(typeof setCartQtyPrice !== 'function'){
      window.setCartQtyPrice = function (num){
        var normalIcon = $(".js-normalIcon");    
        var zeroIcon = $(".js-zeroIcon");
        
        //switch
        if( !num || num === 0 || num === "0" )
        {
          normalIcon.addClass('none');
          zeroIcon.removeClass('none');
        }
        
        else
        {
          normalIcon.removeClass('none');
          zeroIcon.addClass('none');
        }
      
        //update
        $(".js-headercart-qty").text(num);
      }
    }

    function serCartCookieNum(){
      const env = isDev() ? 'staging' : 'production'
      let num_re = new RegExp( 'sbj_ols_cart_count_' + env + '=(\\d+)')
      let num = document.cookie.match(num_re)
      num = (num && num[1]) ? num[1] : 0
      setCartQtyPrice(num)
    }

    //定期cookieチェック
    //他のCartオブジェクトがない場合のみ発動
    if(window.CartInfo){
      if(typeof cart_check_interval_id !== 'undefined'){
        clearInterval(cart_check_interval_id) 
      }
    }
    else{
      let cart_check_interval_id = setInterval(function(){
        serCartCookieNum()
      }, 5000)

      serCartCookieNum()
    }
  }

  function setCurrentMark(){
    const CURRENT_LOCATION_LIST = {
      menu : [
        ['menu', '.*'],
        ['product', '^(?!/s/).*'],
      ],
      store: [
        ['store', '.*'],
      ],
      cart: [
        ['cart', '.*', '^/mystore'], //mystore配下はmystarbucks扱い
      ],
      reward : [
        ['www', '^/rewards/'],
        ['www', '^/mystore/'],
        ['www', '^/mystarbucks/reward/exchange/original_goods/'],
        ['www', '^/mystarbucks/reward/exchange/star_donation/'],
      ],
      mystarbucks : [
        ['www', '^/mystarbucks/'],
        ['reward', '.*'],
        ['sbcard', '.*'],
        ['cart', '^/mystore'],
      ],
      service : [
        ['dyf', '.*'],
        ['www', '^/mobile-app/'],
        ['www', '^/card/businessgift/'],
        ['www', '^/howto'],
        ['www', '^/event/'],
        ['www', '^/coffee/recipe/'],
        ['www', '^/seminar/'],
        ['www', '^/coffee/meet_your_coffee/'],
        ['www', '^/onlinestore/'],
        ['www', '^/mobileorder/guide/'],
        ['www', '^/card/'],
        ['www', '^/dscgift/'],
        ['www', '^/delivers/'],
        ['www', '^/hellocoffee/'],
        ['www', '^/tumblerbu/bulletinboard/'],
      ],
      search : [
        ['product', '^/s/'],
      ]
    }

    // URLに応じてアイコンを緑にする
    for(let icon in CURRENT_LOCATION_LIST){
      let finish = false

      for(let list of CURRENT_LOCATION_LIST[icon]){
        const list_host_str = list[0] === 'www' ? '(www|www2|st|st2|dev|dev2)\\.' : list[0]
        const list_host_re = new RegExp(list_host_str)
        const list_path_re = new RegExp(list[1])
        const list_path_re_exception = list[2] ? new RegExp(list[2]) : null
        if(location.host.match(list_host_re) && location.pathname.match(list_path_re)){
          // 例外はスキップ
          if(list_path_re_exception && location.pathname.match(list_path_re_exception)){
            continue
          }

          $('[data-current-location='+icon+']').addClass('current')
          finish = true
          break
        }
      };

      if(finish) break
    }
  }

  function toggleArea(clicked_area){

    // アカウントはSPのみ
    if(!isSPHeader && clicked_area === 'mystarbucks'){
      return
    }

    const slide_area_class = isSPHeader ? '.slideAreaSP' : '.slideArea';
    const $slide_area = $(slide_area_class);
    const $bg = $('.globalNav__bg');

    // activeエリア
    const current_active_area = window.current_active_area;
    const $current_active_area = $('[data-area='+current_active_area+']');
    const next_active_area = current_active_area === clicked_area ? null : clicked_area;
    const $next_active_area = $('[data-area='+next_active_area+']');
    window.current_active_area = next_active_area;

    // 背景
    if(next_active_area){
      $bg.addClass('active');
      $('html').addClass('is-locked')
      document.documentElement.style.setProperty('--top', `${window.scrollY}px`)
    }
    else{
      $bg.removeClass('active');
      $('html').removeClass('is-locked')
    }

    // 開いているエリアを閉じる
    if(isSPHeader){
      if(['menu', 'service', 'reward', 'mystarbucks'].indexOf(clicked_area) !== -1){
        // 何も閉じない
      }
      else{
        $('.slideAreaSP.slideHorizontalSP').removeClass('active');
        $('.slideAreaSP').not('.slideHorizontalSP').slideUp();
        setTimeout(function(){
          if(next_active_area){
            // 現在表示中のサブナビのみ非表示
            $current_active_area.addClass('slideHidden');
          }
          else{
            // 全サブナビ非表示
            $('.slideAreaSP.slideHorizontalSP').addClass('slideHidden');
          }
          
        }, 600)
      }
    }
    else{
      $('.slideArea').slideUp();
    }

    // 指定のエリアを開く
    $next_active_area.removeClass('slideHidden');
    setTimeout(function(){
      $next_active_area.addClass('active');
    }, 10)
    if(isSPHeader && $next_active_area.hasClass('slideHorizontal')){
      // CSSでスライド
    }
    else{
      $next_active_area.slideDown();
    }

    // アイコン/SPヘッダー
    $('.toggleButton').removeClass('active');
    $('.globalNav__sp__wrapper').css('position', 'relative');
    if(isSPHeader && ['global_nav', 'menu', 'service', 'mystarbucks'].indexOf(next_active_area) !== -1){
      $('.hamburger').addClass('active');
      $('.globalNav__sp__wrapper').css('position', 'fixed');
    }
    else if(next_active_area){
      $('[data-toggle-button='+next_active_area+']').addClass('active');
    }
  }

  function setToggle(){
    $('.toggleButton').on('click', function(){
      let clicked_area = $(this).data('toggle-button');

      if($(this).hasClass('hamburger')){
        const is_active_hamburger = $('.hamburger').hasClass('active');
        clicked_area = is_active_hamburger ? null : 'global_nav';
      }

      toggleArea(clicked_area);
    });

    $('.globalNav__bg').on('click', function(){
      toggleArea(null);
    });

    // searchBox delete
    $('.search-keyword-delete').on('click', function() {
      $('.search-keyword').val('');
    });

    // service
    $('.subnav_open').hover(function() {
      //カーソルが重なった時
      $(this).children('.subnav').addClass('open');
      }, function() {
      //カーソルが離れた時
      $(this).children('.subnav').removeClass('open'); 
    });

    $('.js-hover-mystarbucks, .subnav-mystarbucks').hover(function() {
      //カーソルが重なった時
      $('[data-area=mystarbucks]').children('.subnav').addClass('open');
      $('.js-hover-mystarbucks').addClass('active');
    }, function() {
      //カーソルが離れた時
      $('[data-area=mystarbucks]').children('.subnav').removeClass('open'); 
      $('.js-hover-mystarbucks').removeClass('active');
    });

    $(".subnav_open").click(function () {
      $(this).toggleClass('active');
      $(this).children('.subnav').slideToggle();
    });

    // footer accordion
    $('.footerNav__head').on('click',function(){
      // sp
      if (window.isSPHeader) {
        $(this).next('.footerNav__list').slideToggle();
        $(this).toggleClass('open');
      }
    });

    // リサイズ時にSP/PCが切り替わる場合
    $(window).on('resize orientationchange', function(){
      const _isSPHeader = $(window).width() < breakPoint
      if(isSPHeader && !_isSPHeader ||
         !isSPHeader && _isSPHeader ){
          // サブナビを閉じる
          toggleArea(null)
          $('.slideAreaSP.slideHorizontalSP').addClass('slideHidden')
          $('.slideArea').slideUp()

          if(_isSPHeader){
            $('.footerNav__head').removeClass('open')
            $('.footerNav__list').hide()
          }
          else{
            $('.footerNav__head').addClass('open')
            $('.footerNav__list').show()
          }
      }

      // フラグ変更
      isSPHeader = _isSPHeader
    })
  }

  /*
  * リンクのドメイン変更（検証系）
  */
  function setDevLink(){
    let location_subdomain = location.host.match(/([\w\.\-]+)\.starbucks/)
    if (location_subdomain) location_subdomain = location_subdomain[1]

    if(!isDev() && location_subdomain !== 'dev'){
      return
    }

    $('header.globalNav a, footer.footerWrap a').each(function(){
      const href = $(this).attr('href')
      if(!href){
        return true
      }

      let new_subdomain = null
      let current_subdomain = href.match(/(\w+)\.starbucks/)
      if(!current_subdomain || current_subdomain.length < 1){
        return true
      }
      current_subdomain = current_subdomain[1]

      if(location_subdomain === 'dev'){
        switch(current_subdomain){
          case 'www':
          case 'product':
            new_subdomain = 'dev'
            break
          case 'cart':
            new_subdomain = 'stg.cart'
            break
          case 'sbcard':
            new_subdomain = 'sbcard-itg'
            break
          case 'reward':
            new_subdomain = 'reward-itg'
            break
          case 'store':
            $(this).attr('href', '/store/search/')
            return
        }
      }
      else{
        switch(current_subdomain){
          case 'www':
            new_subdomain = 'www2'
            if(location_subdomain === 'st2'){
              new_subdomain = 'st2'
            }
            else if(location_subdomain === 'dev2'){
              new_subdomain = 'dev2'
            }
            break
          case 'store':
            new_subdomain = 'store2'
            break
          case 'product':
            new_subdomain = 'product2'
            break
          case 'dyf':
            new_subdomain = 'dyf2'
            break
          case 'cart':
            new_subdomain = 'stg.cart'
            break
          case 'card':
            new_subdomain = 'card2'
            break
          case 'sbcard':
            new_subdomain = 'sbcard-itg'
            break
          case 'gift':
            new_subdomain = 'gift-test'
            break
          case 'webapp':
            new_subdomain = 'webapp-itg'
            break
          case 'reward':
            new_subdomain = 'reward-itg'
            break
        }
      }

      if(new_subdomain){
        let new_href = href.replace(current_subdomain, new_subdomain)
        $(this).attr('href', new_href)
      }
    })
  }

  /*
  * 画像のドメイン変更（検証系）
  */
  function setDevSrc(){
    let location_subdomain = location.host.match(/([\w\.\-]+)\.starbucks/)
    if (location_subdomain) location_subdomain = location_subdomain[1]

    if(!isDev() && location_subdomain !== 'dev'){
      return
    }

    let commonCfDomain = '//d3vgbguy0yofad.cloudfront.net'
    $('header.globalNav img, footer.footerWrap img').each(function(){
      if (!this.src) {
        return
      }
      if (this.src.indexOf(commonCfDomain) === -1) {
        return
      }
      this.src = this.src.replace(commonCfDomain, getCommonCfDomain())
    })
  }

  // 2024/09/26 検索改善PJ追加
  function requestAPI(api, data, success, error){
    if(!((api == 'search')||(api == 'suggest')||(api == 'trend'))){
      return false
    }

    var url = isDev()
    ?'//www2.starbucks.co.jp/api/gss/'+api
    :'//sbj.gs3.goo.ne.jp/'+api;
    
    if(typeof StubURL !== 'undefined'){
      var url = StubURL+api+'/sample.json';
      data = '';
    }
    $.ajax({
      url:url,
      type: 'GET',
      dataType: 'json',
      data: data,
    }).done(success).fail(error);
  }
  
  function requestSuggestAPI(query){
    var data = {
      q: query.substr(0, 20),
      size: 5,
      type: 0,//1,
      enc:'utf8',//'sjis',
      //cid:'',
      uid:'',// cookie:_gssa,
      from:'starbucks.co.jp',
      //callback:'jsonp',
    }
    var success = function(result){
        
        setSearchInputwordList(result.q_list);
    };

    requestAPI('suggest', data, success, null);
  }
  
  function requestSearchAPI(query){
    var data = {
      q: query.substr(0, 100),
      //size: 20,
      //type: 0,//1,
      enc:'utf8',//'sjis',
      //page:1,
      //q_not:'',
      //q_field:'product_name',
      //sort:score,
      //api:prodict,
      //version:1.0,
    }
    var success = function(result){
      setSearchContentList(result.banner.direct);
    };
  
    requestAPI('search', data, success, null);
  }
  
  function requestTrendAPI(){
    var data = {
      n: 5,
      enc:'utf8',//'sjis',
    }
    var success = function(result){
        setSearchRisewordList(result.trends);
    };

    requestAPI('trend', data, success, null);

    if($('header .search-risewords').children().length > 0){
      $('header .search-risewords').prev().show();
    }else{
      $('header .search-risewords').prev().hide();
    }
  }
  
  function displaySearchKeywordUnder(){
    $('header .search-keyword-delete').on('click', function() {
      $('header .search-keyword-under').hide();
    });
  }

  function buildSearchURL(searchQuery, searchOrder) {
    let url = getProductDomain() + "/s/";
    let param = '';
    if(searchQuery){
      param += "&query=" + searchQuery;
    }
    if(searchOrder){
      param += "&sort=" + searchOrder;
    }else{
      param += "&sort=new";
    }
    if(searchQuery){
      param += '&search_go=1';
    }

    url += param.replace(/^&/, '?');

    return url;
  }
  
  function setSearchInputwordEvent(){
    const delay = 10; // リクエストまでの待機時間(ms)
    
    if(typeof timer !== 'undefined'){
      clearTimeout(timer);
    }
    
    if($('header #search-keyword').val()!==''){
      timer = setTimeout(function(){
        requestSuggestAPI($('header #search-keyword').val());
        requestSearchAPI($('header #search-keyword').val());
      }, delay);
    }else{
      $('header .search-inputwords').empty();
      $('header .search-keyword-under').hide();
    }
  }
  
  function setSearchInputwordList(keywords){
    $('header .search-inputwords').empty();
    for (var i = 0; i < keywords.length; i++) {
      keywordHTML = buildSuggestKeywordHTML(keywords[i].q);
      url = buildSearchURL(keywords[i].q, $('select[name=search-category]').val());
      innerHTML = (url == '') ? keywordHTML
                              : '<a href="'+url+'&suggest=1'+'">'+keywordHTML+'</a>';
      appendHTML = '<li class="search-inputword-list">'+innerHTML+'</li>';
      $('header .search-inputwords').append(appendHTML);
    }
  }
  
  function setSearchContentList(direct){
    $('header .search-contents').empty();
      for (var i = 0; i < direct.length; i++) {
        if((!direct[i].title)||(!direct[i].image_url)||(!direct[i].url)){
          continue;
        }
        url = new URL(direct[i].url);
        url.searchParams.set('nid','search_suggest');
        imageHTML = '<div class="search-content-image"><img src="'+direct[i].image_url+'" alt="'+direct[i].title+'"></div>';
        contentHTML = '<div class="search-content-text">';
        contentHTML += '<h3>'+direct[i].title+'</h3>';
        if(direct[i].catchphrase) contentHTML += '<p>'+direct[i].catchphrase+'</p>';
        contentHTML += '</div>';
        appendHTML = '<li class="search-content-list"><a href="'+url.href+'">'+imageHTML+contentHTML+'</a></li>';
        $('header .search-contents').append(appendHTML);
      }
    displaySearchAreaTitleWrap();
  }
  
  function setSearchRecentwordList(){
    const env = isDev() ? 'staging' : 'production';
    let cookieName = 'sbj_search_keywords_' + env;
    let keywords = getCookie(cookieName);
    const closeBottonHTML = '<div class="toggleButton" data-toggle-button=""><svg id="btn_close" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 32 32"><circle id="Ellipse_2996" data-name="Ellipse 2996" cx="16" cy="16" r="16" fill="none"></circle><path id="svg0" d="M13.06,12l5.72-5.72a.75.75,0,1,0-1.06-1.06L12,10.94,6.28,5.22A.75.75,0,0,0,5.22,6.28L10.94,12,5.22,17.72a.75.75,0,1,0,1.06,1.06L12,13.06l5.72,5.72a.745.745,0,0,0,.53.22.75.75,0,0,0,.53-1.28Z" transform="translate(4 4)"fill="rgba(0,0,0,0.87)"></path></svg></div>';
    
    if(keywords){
      keywordArray = JSON.parse(keywords);
      keywordArray.reverse();
      $('header .search-recentwords').empty();
      for (var i = 0; i < keywordArray.length; i++) {
        url = buildSearchURL(keywordArray[i], $('select[name=search-category]').val());
        innerHTML = (url == '') ? '<p>'+encodeToNumericCharRef10(decodeURIComponent(keywordArray[i]))+'</p>'
                                : '<a href="'+url+'&history=1'+'"><p>'+encodeToNumericCharRef10(decodeURIComponent(keywordArray[i]))+'</p></a>';
        appendHTML = '<li class="search-recentword-list">'+innerHTML+closeBottonHTML+'</li>';

        $('header .search-recentwords').append(appendHTML);
      }
      
    }
    
    displaySearchAreaTitleWrap();
  }
  
  function setSearchRisewordList(trends) {
    $('header .search-risewords').empty();
    for (var i = 0; i < trends.length; i++) {
      url = buildSearchURL(trends[i].word, $('select[name=search-category]').val());
      innerHTML = (url == '') ? '<p>'+trends[i].word+'</p>'
                              : '<a href="'+url+'&trend=1'+'"><p>'+trends[i].word+'</p></a>';
      appendHTML = '<li class="search-riseword-list">'+innerHTML+'</li>';
      $('header .search-risewords').append(appendHTML);
    }

    if($('header .search-risewords').children().length > 0){
      $('header .search-risewords').prev().show();
    }else{
      $('header .search-risewords').prev().hide();
    }
  }
  
  function displaySearchAreaTitleWrap(){
    if($('header .search-recentwords').children().length > 0){
      $('header .search-recentwords').prev().show();
    }else{
      $('header .search-recentwords').prev().hide();
    }
    
    if($('header .search-contents').children().length + $('header .search-inputwords').children().length > 0){
      $('header .search-keyword-under').show();
    }else{
      $('header .search-keyword-under').hide();
    }
  }
  
  function setSearchKeywordCookie(){
    if($('header #search-keyword').val() == ''){
      return;
    }
    const env = isDev() ? 'staging' : 'production';
    let cookieName = 'sbj_search_keywords_' + env;
    let keywords = getCookie(cookieName);
    
    let keywordArray = [];
    if(keywords){
      keywordArray = JSON.parse(keywords); 
    }
    let search_keyword_val = encodeURIComponent($('header #search-keyword').val());
    // 保存しようとしているものがすでにあったら保存しないで抜ける
    if(keywordArray.includes(search_keyword_val)){
      return;
    }
    keywordArray.push(search_keyword_val);
    if(keywordArray.length > 5){
        keywordArray.splice(0, 1);
        $('header li.search-recentword-list').eq(1).remove();
    }
    setCookie(cookieName, JSON.stringify(keywordArray), {'max-age': 60*60*24*365, domain: 'starbucks.co.jp'});
    setSearchRecentwordList();
    setResentWordDeleteEvent();
  }

  function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
      "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? matches[1] : undefined;
  }

  function setCookie(name, value, options = {}) {
    options = {
      path: '/',
      ...options
    };
    
    let updatedCookie = name + "=" + value;
    
    for (let optionKey in options) {
      updatedCookie += "; " + optionKey;
      let optionValue = options[optionKey];
      if (optionValue !== true) {
        updatedCookie += "=" + optionValue;
      }
    }
  document.cookie = updatedCookie;
  }
  
  function setResentWordDeleteEvent(){
    $('header li.search-recentword-list .toggleButton').on('click', function(e) {
      var resentWordNum = $('header li.search-recentword-list .toggleButton').length / 2;
      var index = $('header li.search-recentword-list .toggleButton').index(this);
      index = (index < resentWordNum)? index : index - resentWordNum;
      const env = isDev() ? 'staging' : 'production';
      let cookieName = 'sbj_search_keywords_' + env;
      let keywords = getCookie(cookieName);
      debug = index;
      if(keywords){
        keywordArray = JSON.parse(keywords); 
        keywordArray.reverse(); 
        keywordArray.splice(index, 1);
        keywordArray.reverse(); 
        setCookie(cookieName, JSON.stringify(keywordArray), {'max-age': 60*60*24*365, domain: 'starbucks.co.jp'});
        $('header .search-keyword-under li.search-recentword-list').eq(index).remove();
        $('header .search-area-inner3   li.search-recentword-list').eq(index).remove();
      }
      displaySearchAreaTitleWrap();
    });
  }

  function encodeToNumericCharRef10(enStr){
    let result = "";
    for (var i=0; i < enStr.length; i++) {
        result = result + "&#" + enStr.charCodeAt(i) + ";";
    }
    return result;
  }

  function decodeFromNumericCharRef10(decStr){
    let result = "";
    var tmpStr = "";

    tmpStr = sdecStrtr.replace(/(<br>|<br \/>)/gi, '');   // "<br>""<br />"を""に置換
    tmpStr = tmpStr.replace(/(\(|（)/gi, '(');              // 左カッコを"("に置換
    tmpStr = tmpStr.replace(/(\)|）)/gi, ')');              // 右カッコを"("に置換
    tmpStr = tmpStr.replace(/\s+/gi, " ");                  // スペースを" "に置換
    tmpStr = tmpStr.replace(/&#/g, "");                         // "&#"を削除
    tmpStr = tmpStr.substr(0 , (tmpStr.length-1));              // 右端の";"を削除
    decArray = tmpStr.split(";");                               // ";"文字で分割、配列化

    result = String.fromCharCode.apply(null, decArray);

    return result;
  }
  function buildSuggestKeywordHTML(suggest){
    let result = '';
    let index = suggest.indexOf($('header #search-keyword').val());
    let length = $('header #search-keyword').val().length;

    if(index === -1){
      result = '<span>' + suggest + '</span>';
    }else if(index === 0){
      result = encodeToNumericCharRef10(suggest.slice(0, index+length));
      result += '<span>' + encodeToNumericCharRef10(suggest.slice(index+length)) + '</span>';
    }else{
      result = '<span>' + encodeToNumericCharRef10(suggest.slice(0, index)) + '</span>';
      result += encodeToNumericCharRef10(suggest.slice(index, index+length));
      result += '<span>' + encodeToNumericCharRef10(suggest.slice(index+length)) + '</span>';
    }
    
    return result;
  }
  // 2024/09/26 検索改善PJ追加終わり

  /*
   * ログイン後に戻るURLを設定
   */
  function setLoginButtonBackUrl(){
    let href = $('.js-header-login').attr('href')
    let currentUrl = window.location.href
    let hostname = window.location.hostname
console.log(href && href.includes('?') ? '&' : '?')
    if (hostname.includes('menu.')) {
      let separator = href && href.includes('?') ? '&' : '?'
      let updatedHref = href + separator + 'back-url=' + encodeURIComponent(currentUrl)

      $('.js-header-login').attr('href', updatedHref)
    }
  }
  
  function setRiseWordEvent(){
    $('.searchBtn').one('click', function(){
      requestTrendAPI();
    });
  }

})($jq2022);



// ════ https://www.starbucks.co.jp/common/js/common.js?ver=20170914 ════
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


// ════ https://www.starbucks.co.jp/common/js/logout.js?ver=20160628 ════
(function($){


/*
	Cart Utilities
*/


/*
	/Cart Utilities
*/


/* --------------------------------------------- */

/* 00 - js-logoutApi
/* --------------------------------------------- */
var jsLogoutApi = function()
{
	this.withoutConsole();
	this.initialize.apply(this, arguments);
}

/* --------------------------------------------- */

/* 01 - initialize
/* --------------------------------------------- */

jsLogoutApi.prototype.initialize = function()
{
	var thisdomain = location.hostname;
	var testdomain = ['dev57.ini.co.jp', 'dev.starbucks.co.jp', 'dev2.starbucks.co.jp', 'st2.starbucks.co.jp', 'www2.starbucks.co.jp', 'store2.starbucks.co.jp','card2.starbucks.co.jp', 'sbcard-itg.starbucks.co.jp', 'cart2.starbucks.co.jp', 'gift-test.starbucks.co.jp', 'api2.starbucks.co.jp'];

	this.test		= ($.inArray(thisdomain, testdomain) >= 0) ? true : false;
	this.apidomain = (this.test) ? 'cart2.starbucks.co.jp' : 'cart.starbucks.co.jp';
	this.url		= arguments[0].url || 'https://' + this.apidomain + '/b/pc/xml/PWCheck.html?mthd=99';
	this.protocol = arguments[0].protocol || 'https://';
	this.form		= arguments[0].form || 'jsonp';
	this.callback = arguments[0].callback || 'response';
	this.timeout = 10000;
	this.character = 'utf8';
	this.target = arguments[0].target || $('.logout');
	
	this.COOKIE_DOMAIN = 'starbucks.co.jp';
	this.COOKIE_NAME_TOKEN = 'sbj_ols_cart_token';
	this.COOKIE_NAME_EXPIRES = 'sbj_ols_cart_token_expire';
	this.COOKIE_NAME_TOTAL_QUANTITY = 'sbj_ols_cart_count';
	
	this.cookieDomain = document.domain.indexOf(this.COOKIE_DOMAIN) != -1 ? ('.' + this.COOKIE_DOMAIN) : null;
	this.cookieEnv = DOMAIN_API == 'https://cart.starbucks.co.jp' ? 'production' : 'staging';

	this.getUrl();
	this.setEvent();
}

/* --------------------------------------------- */

/* 02 - setEvent
/* --------------------------------------------- */

jsLogoutApi.prototype.setEvent = function()
{
	var self = this;

	$(this.target).on('click', function(e){
		self.getResponce(e);
	});
}

/* --------------------------------------------- */

/* 03 - getUrl
/* --------------------------------------------- */

jsLogoutApi.prototype.getUrl = function()
{
	this.linkUrl = $(this.target).attr('href');
}

/* --------------------------------------------- */

/* 04 - cookies
/* --------------------------------------------- */
 
jsLogoutApi.prototype.cookies = function() {
	function decode(s) {
		return decodeURIComponent(s.replace(/\+/g, '%20'));
	}
	
	var pairs = document.cookie.split('; ');
	var cookies = {};

	for (var i = 0, l = pairs.length; i != l; i++) {
		var prop = pairs[i].split('=');
		cookies[decode(prop[0])] = decode(prop[1]);
	}
	
	return cookies;
};

/* --------------------------------------------- */

/* 05 - deleteCookie
/* --------------------------------------------- */
 
jsLogoutApi.prototype.deleteCookie = function(key) {
	key = key + '_' + this.cookieEnv;
	var cookie = key + '=';
	cookie += '; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
	if (this.cookieDomain) cookie += '; domain=' + this.cookieDomain;		
	document.cookie = cookie;
};

/* --------------------------------------------- */

/* 06 - makeError
/* --------------------------------------------- */
 
jsLogoutApi.prototype.makeError = function(xhr, status) {
	if (status == 'error') {
		var res = xhr.responseJSON;
		if (xhr.status == 422) {
			return {
				type: 'APIError',
				code : res.code,
				message: res.message
			};
		} else {
			return {
				type: 'HTTPError',
				code: xhr.status,
				message: xhr.statusText
			};
		}
	} else {
		return {
			type: 'AjaxError',
			status: status,
			message: status
		};
	}
};

/* --------------------------------------------- */

/* 07 - getResponce
/* --------------------------------------------- */

jsLogoutApi.prototype.getResponce = function(e)
{
	self = this;

	e.preventDefault();
	
	var cookies = self.cookies();
	var token = cookies[self.COOKIE_NAME_TOKEN + '_' + self.cookieEnv];
	
	function complete() {
		self.deleteCookie(self.COOKIE_NAME_TOTAL_QUANTITY);
		self.deleteCookie(self.COOKIE_NAME_TOKEN);
		self.deleteCookie(self.COOKIE_NAME_EXPIRES);
		
		window.location.href = self.linkUrl;
	}
	
	if (token) {
		$.ajax({
			method: 'DELETE',
			url: DOMAIN_API + '/api/v1/access_token',
			timeout: this.timeout,
			dataType: window.XDomainRequest ? 'jsonp' : null,
			headers: {
				Authorization: 'Token token=' + token
			},
			complete: complete
		});
	} else {
		complete();
	}
}

/* --------------------------------------------- */

/* 08 - logput
/* --------------------------------------------- */

jsLogoutApi.prototype.logput = function(log)
{
	console.log(log);
}

/* --------------------------------------------- */

/* 09 - withoutConsole
/* --------------------------------------------- */

jsLogoutApi.prototype.withoutConsole = function()
{
	if (typeof console === 'undefined') {
		console = {
			log: function noop() {}
		}
	}
}

/* --------------------------------------------- */

/* 10 - DOM Ready
/* --------------------------------------------- */

$(function()
{

	new jsLogoutApi({
		target: $(".js-logout") //ログアウト
	});

});


window.jsLogoutApi = jsLogoutApi;


})($j1111);





// ════ https://www.starbucks.co.jp/top/js/script.js ════
$(document).ready(function () {
  var connectTabs = new Tabs();
  $('.tabs-item').on('click', function () {
    // animateCarousel();
  });
});

function TopPage_setOnlineStoreContents(){
  TopPage_SelectSeasonalInventories()

  TopPage_sortProducts('#coffee-products')
  TopPage_sortProducts('#mug-products')
  TopPage_sortProducts('#gift-products')

  animateCarousel()
}

function TopPage_sortProducts(categoryId){
  $products = $(categoryId + ' .js-category-products li')
  let inventory_num = 0
  let non_inventory_num = 100
  $products.each(function(){
    if($(this).find('.js-cartform-instock.hide').length > 0 || $(this).data('inventory') == 0){
      $(this).attr('data-sort', non_inventory_num)
      non_inventory_num++
    }
    else{
      $(this).attr('data-sort', inventory_num)
      inventory_num++
    }
  })

  $sorted_data = $products.sort(function(a, b){
    return ($(a).data('sort') > $(b).data('sort') ? 1 : -1);  //ソート条件
  });

  // 10件まで表示
  $sorted_data.each(function(i){
    // 在庫なしは非表示
    if(i < 10 && $(this).data('sort') < 100){
      $(this).removeClass('hide')
      $(this).addClass('carousel__item')
    }
    else{
      $(this).addClass('hide')
      $(this).removeClass('carousel__item')
    }
  })

  $(categoryId + ' .js-category-products').html($sorted_data)
}

// 季節のおすすめ商品の個数の制御
function TopPage_SelectSeasonalInventories(){
  const categories = ['tumblermug','beans', 'goods']
  const classification = {}

  $('#seasonal-products .js-category-products li').each(function(){
    const category = $(this).data('category')

    if(!classification[category]){
      classification[category] = {
        inventory: [],
        non_inventory: [],
      }
    }

    let inventory_flg = 'inventory'
    if($(this).find('.js-cartform-instock.hide').length > 0 || $(this).data('inventory') == 0){
      inventory_flg = 'non_inventory'
    }

    classification[category][inventory_flg].push( $(this) )
  })

  const inventory_flgs = ['inventory', 'non_inventory']
  Object.keys(classification).forEach(function(category, category_i){
    let sort_num = 1
    inventory_flgs.forEach(function(inventory_flg){
      classification[category][inventory_flg].forEach(function(node){
        const sort = sort_num * 10 + categories.indexOf(category)
        node.attr('data-sort', sort)
        // 在庫なしは非表示。カテゴリーにつき4個まで表示
        if(sort_num <= 4 && inventory_flg === 'inventory'){
          node.removeClass('hide')
          node.addClass('carousel__item')
        }
        else{
          node.addClass('hide')
          node.removeClass('carousel__item')
        }
        sort_num++
      })
    })
  })

  $sorted_data = $('#seasonal-products .js-category-products li').sort(function(a, b){
    return ($(a).data('sort') > $(b).data('sort') ? 1 : -1);  //ソート条件
  });

  // 10個だけ表示
  $limited_data = $sorted_data.slice(0,10)

  $('#seasonal-products .js-category-products').html($limited_data)
}

// エラーメッセージ埋め込み
// function TopPage_ShowErrorMessage(errorCode){
  // $('.online-store__content').remove()
  // $('.js-errordialog-text-os-area').text($('.js-errordialog-text').text())
  // $('.js-errordialog-text-os-area').removeClass('hide')
  // SbxErrorModal.show(errorCode)
// }
(function () {
  const errorMessages = {
    // 共通
    "E101E500": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    // ビジターコード取得
    "E102E001": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E102T001": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E102H{http_code}": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    // カート投入
    "E103A002": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A010": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A013": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A014": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A110": "現在、カートに入れられる在庫がありません。お手数ですが、お時間を空けてお試しいただくか、2点以上の場合は数量を減らして再度お試し下さい。",
    "E103A114": "一度にご購入いただける商品数量の上限を超えています。",
    "E103A121": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A130": "カートに入れられません。こちらの商品と同時に購入することのできない商品がカートに入っています。",
    "E103A900": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103A{code}": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E103T001": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E103H{http_code}": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    // 在庫
    "E104E510": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E104A000": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E104A002": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E104A{code}": "オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。",
    "E104T001": "システムエラーが発生しました。しばらくたってから再度お試しください。",
    "E104H{http_code}": "システムエラーが発生しました。しばらくたってから再度お試しください。",
  }
  function getErrorMessage(code) {
    for (const key in errorMessages) {
      // {code} や {http_code} を "任意の文字列" にマッチさせる
      let regexStr = "^" + key
        .replace("{code}", ".+")
        .replace("{http_code}", ".+") + "$";
      let regex = new RegExp(regexStr);
      if (regex.test(code)) {
        return errorMessages[key];
      }
    }
    return errorMessages["E101E500"];
  }
  function showErrorModal(errorCode = "E101E500") {
      const modal = document.getElementById("sbx-error-modal");
      const errorMessageElement = document.getElementById("sbx-error-message");
      const errorCodeElement = document.getElementById("sbx-error-code");
      // エラーコードに対応するメッセージを設定（なければデフォルト）
      errorMessageElement.innerHTML = getErrorMessage(errorCode);
      errorCodeElement.textContent = errorCode;
      // モーダルを表示
      modal.classList.remove("hidden");
      // 閉じるボタンのイベントリスナーをセット
      const closeButton = modal.querySelector(".sbx-close-btn");
      closeButton.addEventListener("click", closeModal);
      // モーダル外クリックで閉じる
      modal.addEventListener("click", function (event) {
          if (event.target === modal) {
              closeModal();
          }
      });
  }
  function closeModal() {
      document.getElementById("sbx-error-modal").classList.add("hidden");
  }
  // グローバルに登録
  window.SbxErrorModal = {
      show: showErrorModal
  };
})();

document.addEventListener('DOMContentLoaded',() => {
  // カート投入を計測 ここから
  document.querySelectorAll('.online-store__content button').forEach(element =>{
    if (element.innerHTML !== 'カートに入れる') {
      return;
    }
    element.addEventListener("click", () => {
      let card = element.closest('li.card')
      let cardListCollection = card.parentNode.children
      let itemListId = card.closest('.online-store__content-carousel').id
      let itemListName = card.closest('.online-store__content-carousel').querySelector('.online-store__content-carousel-title').innerHTML.trim()
      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: 'add_to_cart',
        ecommerce: {
          currency: 'JPY',
          value: card.dataset.price * 1,
          total_items: cardListCollection.length,
          area_name: 'ONLINE STORE',
          items: [{
            item_id: card.dataset.jan,
            item_name: card.dataset.name,
            index: [].slice.call(cardListCollection).indexOf(card) + 1,
            item_brand: card.dataset.brandCode,
            item_category: card.dataset.categoryCode0,
            item_category2: card.dataset.categoryCode1,
            item_category3: card.dataset.categoryCode2,
            item_list_id: itemListId,
            item_list_name: itemListName,
            price: card.dataset.price,
            quantity: 1
          }]
        }
      })
    })
  })
  // カート投入を計測 ここまで

  // 購入に進むを計測 ここから
  document.querySelectorAll('.float-cart button').forEach(element =>{
    if (element.innerHTML !== '購入に進む') {
      return;
    }
    element.addEventListener("click", () => {
      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: 'OS_CART_click_purchase_start',
        ecommerce: {
          click_text: element.innerHTML,
          currency: 'JPY'
        }
      });
    })
  })
  // 購入に進むを計測 ここまで

  // 商品詳細への遷移を計測(ONLINE STORE) ここから
  document.querySelectorAll('.online-store__content a').forEach(element =>{
    let isMenuLink = element?.attributes?.href?.value?.indexOf('menu.starbucks.co.jp') >= 0
    if (!isMenuLink) {
      return;
    }
    element.addEventListener("click", (e) => {
      let card = e.target.closest('li.card')
      let itemListId = card.closest('.online-store__content-carousel').id
      let itemListName = card.closest('.online-store__content-carousel').querySelector('.online-store__content-carousel-title').innerHTML.trim()
      let clickText = e.target.innerHTML
      if (e.target.tagName === 'IMG') {
        clickText = e.target.getAttribute('alt')
      }
      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: 'select_item',
        ecommerce: {
          click_text: clickText,
          area_name: 'ONLINE STORE',
          item_list_id: itemListId,
          item_list_name: itemListName,
          items: [{
            item_id: card.dataset.jan,
            item_name: card.dataset.name
          }]
        }
      })
    })
  })
  // 商品詳細への遷移を計測(ONLINE STORE) ここまで

})


// ════ https://www.starbucks.co.jp/top/components/carousel/script.js ════
// create carousel
let carousels = document.getElementsByClassName('carousel');

for (let carousel of carousels) {
  let carouselIems = carousel.querySelectorAll(':scope > *');

  for (let carouselItem of carouselIems) {
    carouselItem.classList.add('carousel__item');
  }

  carousel.outerHTML = `<div class="carousel-wrap">${carousel.outerHTML}</div>`;
}

let carouselWraps = document.getElementsByClassName('carousel-wrap');

// create arrow button in carousel
for (let carouselWrap of carouselWraps) {
  let arrowNextButton = document.createElement('button');
  arrowNextButton.classList.add('arrow-button', 'arrow-button--next');

  let arrowPrevButton = document.createElement('button');
  arrowPrevButton.classList.add('arrow-button', 'arrow-button--prev');

  let svgPathPrev =
    'M16.259,17.258a.712.712,0,0,1,0,1.028.761.761,0,0,1-1.057,0L8.8,12.064a.712.712,0,0,1,0-1.028l6.5-6.323a.762.762,0,0,1,1.057,0,.712.712,0,0,1,0,1.028L10.386,11.55l5.876,5.708Z';
  let svgPathNext =
    'M8.9,17.258a.712.712,0,0,0,0,1.028.761.761,0,0,0,1.057,0l6.4-6.222a.712.712,0,0,0,0-1.028l-6.5-6.323a.762.762,0,0,0-1.057,0,.712.712,0,0,0,0,1.028l5.975,5.809L8.9,17.258Z';

  createCarouselButton(carouselWrap, arrowPrevButton, svgPathPrev);
  createCarouselButton(carouselWrap, arrowNextButton, svgPathNext);
}

function createCarouselButton(carouselWrap, button, svgPath) {
  let arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  let arrowPath = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'path'
  );
  arrowPath.setAttribute('d', svgPath);
  arrowPath.setAttribute('transform', 'translate(-8.58 -4.5)');
  arrowSvg.appendChild(arrowPath);
  button.appendChild(arrowSvg);
  carouselWrap.appendChild(button, carouselWrap);
}

// animate carousel
animateCarousel();

function animateCarousel() {
  let carouselWraps = document.getElementsByClassName('carousel-wrap');

  for (let carouselWrap of carouselWraps) {
    let carouselWrapWidth = carouselWrap.offsetWidth;
    let carouselInner = carouselWrap.querySelector('.carousel');
    let carouselStyle = window.getComputedStyle(carouselInner, null);
    let carouselPaddingLeft = parseInt(carouselStyle.paddingLeft, 10);
    let carouselItem = carouselInner.querySelector('.carousel__item');
    if (!carouselItem) continue;
    let carouselItemStyle = window.getComputedStyle(carouselItem, null);
    let carouselItemWidth = carouselItem.offsetWidth;
    let carouselItemMarginRight = parseInt(carouselItemStyle.marginRight, 10);
    let carouselActiveArea = carouselWrapWidth - carouselPaddingLeft;
    let carouselItemWidthWhole = carouselItemWidth + carouselItemMarginRight;
    let carouselItemCount = carouselActiveArea / carouselItemWidthWhole;
    let carouselItemCountFloor = Math.floor(carouselItemCount);
    let visibleCarouselItems =
      carouselItemWidthWhole * carouselItemCountFloor + carouselItemWidth;
    let carouselItems = carouselInner.querySelectorAll('.carousel__item');
    let carouselItemLength = carouselItems.length;
    let nextButton = carouselWrap.querySelector('.arrow-button--next');
    let prevButton = carouselWrap.querySelector('.arrow-button--prev');
    let position = 0;
    let maxPage;
    let currentPage = 1;
    let targetIndexMax;
    let targetIndexMin;
    let targetPage;
    let activeCarouselItemNum;

    let carouselItemLast = carouselItems[carouselItems.length - 1];
    let carouselItemWidthLast = carouselItemLast.offsetWidth;
    let carouselItemLastMarginRight = parseInt(window.getComputedStyle(carouselItemLast, null).marginRight);
    let carouselItemWidthWholeLast = carouselItemWidthLast + carouselItemLastMarginRight;

    // number of items to activate in the carousel
    if (visibleCarouselItems <= carouselActiveArea) {
      activeCarouselItemNum = carouselItemCountFloor + 1;
    } else {
      activeCarouselItemNum = carouselItemCountFloor;
    }

    let restItems = carouselItems.length - activeCarouselItemNum;

    // initialization
    (function () {
      let carouselActiveItems = carouselInner.querySelectorAll('.active');
      for (let carouselActiveItem of carouselActiveItems) {
        carouselActiveItem.classList.remove('active');
      }
    })();

    for (let i = 0; i < activeCarouselItemNum; i++) {
      if (carouselItems[i]) carouselItems[i].classList.add('active');
    }

    maxPage = Math.ceil(carouselItemLength / activeCarouselItemNum);

    if (maxPage > 1) nextButton.classList.add('show');
    else nextButton.classList.remove('show');

    prevButton.classList.remove('show');
    carouselInner.style.transform = 'translateX(-' + position + 'px)';
    // add swipeable
    swipeableCarousel(prevButton, nextButton, carouselWrap)
    // when you click the next button
    nextButton.addEventListener('click', function () {
      let carouselActiveItems = carouselInner.querySelectorAll('.active');
      targetPage = currentPage + 1;

      for (let carouselActiveItem of carouselActiveItems) {
        carouselActiveItem.classList.remove('active');
      }

      if (activeCarouselItemNum * targetPage <= carouselItemLength) {
        targetIndexMax = activeCarouselItemNum * targetPage;
      } else {
        targetIndexMax = carouselItemLength;
      }

      restItems = carouselItems.length - currentPage * activeCarouselItemNum

      for (
        let i = activeCarouselItemNum * currentPage - (restItems > activeCarouselItemNum ? 0 : (activeCarouselItemNum - restItems));
        i < targetIndexMax;
        i++
      ) {
        if (carouselItems[i]) carouselItems[i].classList.add('active');
      }

      if (restItems > activeCarouselItemNum || currentPage + 1 !== maxPage) {
        position = carouselItemWidthWhole * activeCarouselItemNum * currentPage;
      } else {
        const paddingLeftCarouselInner = parseFloat(window.getComputedStyle(carouselInner).paddingLeft) || 0;
        const restWidth = carouselWrapWidth - (activeCarouselItemNum * carouselItemWidthWhole + paddingLeftCarouselInner) + (carouselItemWidthWhole - carouselItemWidthWholeLast);

        position += carouselItemWidthWhole * restItems - restWidth + paddingLeftCarouselInner;
      }

      carouselInner.style.transform = 'translateX(-' + position + 'px)';
      currentPage = targetPage;

      showButton(prevButton, nextButton, currentPage, maxPage);
    });

    // when you click the preview button
    prevButton.addEventListener('click', function () {

      let carouselActiveItems = carouselInner.querySelectorAll('.active');
      targetPage = currentPage - 1;

      for (let carouselActiveItem of carouselActiveItems) {
        carouselActiveItem.classList.remove('active');
      }

      targetIndexMax = activeCarouselItemNum * targetPage;
      targetIndexMin = activeCarouselItemNum * (targetPage - 1);

      for (
        let i = activeCarouselItemNum * targetPage - 1;
        i >= targetIndexMin;
        i--
      ) {
        if (carouselItems[i]) carouselItems[i].classList.add('active');
      }

      position = carouselItemWidthWhole * targetIndexMin;
      carouselInner.style.transform = 'translateX(-' + position + 'px)';
      currentPage = targetPage;

      showButton(prevButton, nextButton, currentPage, maxPage);
    });
  }
}

// show arrow button in the carousel
function showButton(prevButton, nextButton, currentPage, maxPage) {
  if (currentPage == 1) {
    prevButton.classList.remove('show');
    if (maxPage != 1) {
      nextButton.classList.add('show');
    }
  } else if (currentPage == maxPage) {
    nextButton.classList.remove('show');
    prevButton.classList.add('show');
  } else {
    if (currentPage > maxPage) {
      nextButton.classList.remove('show');
      prevButton.classList.add('show');
    } else {
      nextButton.classList.add('show');
      prevButton.classList.add('show');
    }
  }
}

// when window resize
let windowWidth = document.body.offsetWidth;
let resizeWindowWidth;

window.onresize = function () {
  resizeWindowWidth = document.body.offsetWidth;

  if (windowWidth !== resizeWindowWidth) {
    animateCarousel();
    windowWidth = resizeWindowWidth;
  }
};

function swipeableCarousel(prevButton, nextButton, carouselWrap) {
  let t = carouselWrap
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
    if (startX > moveX && startX > moveX + dist) {        // 右から左にスワイプ
      // 右から左にスワイプした時の処理
      if (nextButton.classList.contains("show")) {
        nextButton.click()
      }
    }
    else if (startX < moveX && startX + dist < moveX) {    // 左から右にスワイプ
      // 左から右にスワイプした時の処理
      if (prevButton.classList.contains("show")) {
        prevButton.click()
      }
    }
  });
}



// ════ https://www.starbucks.co.jp/top/js/super_notice.js ════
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

// ════ https://www.starbucks.co.jp/common/js/webview.js?ver=20220930 ════
jQuery = jQuery || $;
jQuery(function($){
	if (navigator.userAgent.indexOf('starbucksjapan/') !== -1) {
		if (navigator.userAgent.indexOf('starbucksjapan/1.') === -1) {
			if ( $('a[href="/asset/202001241505-8b8ced/resource/component/overlay/about-onlinestore-guide.html"]').parent().parent().length > 0 ) {
				$('a[href="/asset/202001241505-8b8ced/resource/component/overlay/about-onlinestore-guide.html"]').parent().parent().remove();
			}

			$('head').append('<link rel="stylesheet" type="text/css" media="all" href="/common/css/webview_udp.css?ver=20170920">');
			$('.web_view_none').remove();
		} else {
			if ( $('a[href="/asset/202001241505-8b8ced/resource/component/overlay/about-onlinestore-guide.html"]').parent().parent().length > 0 ) {
				$('a[href="/asset/202001241505-8b8ced/resource/component/overlay/about-onlinestore-guide.html"]').parent().parent().remove();
			}

			$('head').append('<link rel="stylesheet" type="text/css" media="all" href="/common/css/webview.css?ver=20170920">');
			$('.web_view_none').remove();
		}
	} else {
		$('.web_view_none').removeClass('web_view_none');
	}
});


// ════ https://www.starbucks.co.jp/top/components/tabs/script.js ════
function Tabs() {
  var bindAll = function () {
    var tabs = document.querySelectorAll('[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', change, false);
    }
  }

  var clear = function () {
    var tabs = document.querySelectorAll('[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active-tab');
      var id = tabs[i].getAttribute('data-tab');
      document.getElementById(id).classList.remove('active-tab');
    }
  }

  var change = function (e) {
    clear();
    e.currentTarget.classList.add('active-tab');
    var id = e.currentTarget.getAttribute('data-tab');
    document.getElementById(id).classList.add('active-tab');
  }

  bindAll();
}

// ════ https://www.starbucks.co.jp/common/js/cart.headercart.js?ver=20171208 ════
/**
 * headercart.js
 * @modified 2016/4/21
 */

// $j1111 を $に戻す
$ = $j1111.noConflict(true);

var uuid = function(len, radix){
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
};
/**
 * カート参照
 */
function reqCartReference(){
	function set() {
		setCartQtyPrice(CartInfo.attached() ? CartInfo.get().totalQuantity : 0);
	}
	
	setInterval(set, 5000);
	set();
};
/**
 * カート内の商品数を表示
 */
function setCartQtyPrice(num,price){
	
	var normalIcon = $(".osIcon").eq(0);
	normalIcon = normalIcon.add($(".osIcon").eq(2));
	normalIcon = normalIcon.add($(".osIcon").eq(4));
	
	var zeroIcon = $(".osIcon").eq(1);
	zeroIcon = zeroIcon.add($(".osIcon").eq(3));
	zeroIcon = zeroIcon.add($(".osIcon").eq(5));
	
	//switch
	if( (num == 0 || num == "0") && zeroIcon.hasClass("none") )
	{
		normalIcon.addClass('none');
		zeroIcon.removeClass('none');
	}
	
	if( (num != 0 || num != "0") && normalIcon.hasClass("none") )
	{
		normalIcon.removeClass('none');
		zeroIcon.addClass('none');
	}
	
	//price整形 3桁毎にカンマを挿入
	//price = String(price).replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');

	//update
	$(".js-headercart-qty").text(num);
	//$(".js-headercart-price").text(price);

	// 数量ある場合のみ、かつ会員登録時は除く
	if( (num != 0 || num != "0")
		&& (location.href.indexOf('starbucks.co.jp/register/mystarbucks/input/') < 0)
		&& (location.href.indexOf('starbucks.co.jp/register/mystarbucks/send/') < 0)
		&& (location.href.indexOf('starbucks.co.jp/register/mystarbucks/member-input/') < 0)
		&& (location.href.indexOf('starbucks.co.jp/register/mystarbucks/confirm/') < 0)
		&& (location.href.indexOf('starbucks.co.jp/register/mystarbucks/complete/') < 0)
		){
		$("nav.utility").addClass('is-cartActive');
	}
}


(function($, window, document, undefined){
	 window.onload = function() {
	//カート参照の後、カート内の商品数を表示
	reqCartReference();
	}
}(jQuery, window, this.document));

// カートボタン2度押し防止
// 20210531 iPhoneで戻るボタン押下時に機能しないため廃止
/*$(function(){
	var count = 1;
	$('.osIcon a').click(function(){
		// 初回のみ遷移
		if(count == 1){
			// カウント追加
			count++;
			location.href = $(this).attr('href');
			//alert('初回なので遷移します。');
			return false;
		// 2回目以降
		}else{				
			// カウント追加
			//alert(count+'目なので遷移しません。');
			count++;
			return false;
		}
	});
});*/

/**
 * item-history.js
 * @modified 2017/3/6
 */
 
(function($, window, document, undefined){

  
  /**
   * 商品閲覧履歴の設定
   */
  if(document.domain === 'www2.starbucks.co.jp'){
    var DOMAIN_CF = '//d3hjbu6zcoe45r.cloudfront.net';
  }else if(document.domain === 'dev2.starbucks.co.jp' || document.domain === 'st2.starbucks.co.jp'){
    var DOMAIN_CF = '//d2fzkgg97cd93o.cloudfront.net';
  }else if(document.domain === 'www.starbucks.co.jp'){
    var DOMAIN_CF = '//d3vgbguy0yofad.cloudfront.net';
  }else{
    var DOMAIN_CF = '//dqpw8dh9f7d3f.cloudfront.net';
  }
  
  var config = {
    API_BASE_URL: DOMAIN_WWW_API + '/api/1',
    ITEM_HISTORY_COOKIE_NAME: 'item_history', // 履歴を保存するクッキー名
    SESSION_COOKIE_NAME: 'PHPSESSID', // セッションIDのクッキー値
    STORE_MAX: 8, // 保存する最大履歴数
    EXPIRED_AT: '2038-01-19T03:14:07+09:00', // 履歴の保持期限
    IMAGE_BASE_URL: DOMAIN_CF
  };

  
  /**
   * クッキー読み書きヘルパ
   * 空白文字はデフォルトの+ではなく%20に変換する
   */
  var cookies = (function() {
    function encode(s) {
      return encodeURIComponent(s).replace(/\%20/g, '+');
    }
  
    function decode(s) {
      return decodeURIComponent(s.replace(/\+/g, '%20'));
    }
    
    function all() {
      var cookies = {};

      if(document.cookie){
          var pairs = document.cookie.split('; ');
          for (var i = 0, l = pairs.length; i != l; i++) {
            var prop = pairs[i].split('=');
            cookies[decode(prop[0])] = decode(prop[1]);
          }
      }
  
      return cookies;
    }
    
    /**
     * クッキーを読み込む
     */
    function get(key) {
      var def = null;
      
      if (arguments.length > 1) {
        def = arguments[1];
      }
      
      var cookies = all();
      
      if (cookies[key] === undefined) {
        return def;
      }
      return cookies[key];
    }
  
    /*
     * クッキーを書き込む
    */
    function set(key, value, options) {
      if (options == undefined) options = {};
      
      if (!options.path) options.path = '/';
      
      var payload = [key + '=' + encode(value)];
    
      var opts = ['path', 'expires', 'domain'];
    
      for (var i = 0, l = opts.length; i != l; i++) {
        var k = opts[i];
        var v = options[k];
        
        if (v) payload.push(k + '=' + v);
      }

      document.cookie = payload.join('; ') + ' ;secure';
    }

    return {
      get: get,
      set: set
    }
  })();
  
  
  /**
   * クエリ文字列ヘルパ
   */
  var qs = (function() {
    // クエリクラス
    var Query = function(items) {
      this.items = items;
    }
    
    Query.prototype = {
      get: function(key) {
        var def = null;
        
        if (arguments.length > 1) {
          def = arguments[1];
        }
        
        var value = def;
        
        $.each(this.items, function() {
          if (this[0] == key) {
            value = this[1];
            return false;
          }
        });
        
        return value;
      },
      
      getArray: function(key) {
        var values = [];
        
        $.each(this.items, function() {
          if (this[0] == key) values.push(this[1]);
        });
        
        return values;
      }
    };
    
    function parse(qs) {
      if (qs == '') return new Query();
      
      var p = [];
      var props = qs.split('&');
      
      for (var i = 0, l = props.length; i != l; i++) {
        var prop = props[i];
        var a = prop.split('=');
        
        if (a.length != 2) throw new Error('');
        
        var key = decodeURIComponent(a[0]);
        var val = decodeURIComponent(a[1]);
        p.push([key, val]);
      }

      return new Query(p);
    }
    
    function stringify(q) {
      var pairs = [];

      if (q instanceof Query) {
        pairs = q.items;
      } else if (q instanceof Array) {
        pairs = q;
      } else {
        for (var k in q) {
          pairs.push([k, q[k]]);
        }
      }
      
      var props = [];
      
      for (var i = 0, l = pairs.length; i != l; i++) {
        var p = pairs[i];
        props.push(encodeURIComponent(p[0]) + '=' + encodeURIComponent(p[1]));
      }
      
      return props.join('&');
    }
    
    return {
      parse: parse,
      stringify: stringify
    };
  })();
  
  
  /**
   * スクリプトファイルのクエリを取得
   */
  var scriptQuery = (function() {
    var scripts = document.getElementsByTagName('script');
    var index = scripts.length - 1;
    var myScript = scripts[index];
    var queryString = myScript.src.replace(/^[^\?]+\??/, '');

    var _query = qs.parse(queryString);
    
    return function() {
      return _query;
    }
  })();
  
  /**
   * 射影ヘルパ
   */
  function map(a, f) {
    var b = [];
    
    for (var i = 0, l = a.length; i != l; i++) {
      var v = a[i];
      var vv = f(v);
      b.push(vv);
    }
    
    return b;
  }
  
  
  /**
   * 商品閲覧履歴のモデルクラス
   */
  var History = function(items) {
    this.items = items;
  };
  
  History.get = function() {
    var history = [];
    var cookie = cookies.get(config.ITEM_HISTORY_COOKIE_NAME);
    if (cookie) {
      try {
        var items = qs.parse(cookie).getArray('item');
        history = map(items, function(s) {
          q = qs.parse(decodeURIComponent(s));
          m = {};
          $.each(q.items, function() { m[this[0]] = this[1]; });
          return m;
        });
      } catch(e) { console.error('itemhistory.History.get catch', e); }
      
      // console.log('itemhisory.History.get - cookie=', history);
    }
    return new History(history);
  };
  
  
  History.prototype = {
    register: function(item) {
      var items = this.items;
      
      item['session'] = cookies.get(config.SESSION_COOKIE_NAME, '');
      item['created_at'] = new Date().toISOString();

      var registered = -1;
      
      for (var i = 0, l = items.length; i != l; i++) {
        var it = items[i];
        if (it.jan == item.jan) {
          registered = i;
          break;
        }
      }
      
      // もうすでに登録済みの場合は削除
      if (registered != -1) {
        items.splice(registered, 1);
        console.log(items);
      }

      items.push(item);

      // 最大件数に配列をカット
      if (items.length >= config.STORE_MAX) {
        items = items.slice(-config.STORE_MAX);
      }      

      this.items = items;

      // console.log('itemhistory.History.register - items=', this.items);

      this.save();
    },
    
    save: function() {
      var payload = map(this.items, function(it) {
        var s = qs.stringify(it);
        return ['item', encodeURIComponent(s)];
      });
      
      payload = qs.stringify(payload);
      
      cookies.set(config.ITEM_HISTORY_COOKIE_NAME, payload, {
        expires: new Date(config.EXPIRED_AT).toUTCString()
      });
    }
  };
  
  
  /*
   * JANコードを履歴に保存する
   */
  function register(item) {
    var history = History.get();
    history.register(item);
  }
  
  
  /*
   * SKUページのJANコードを保存する
   */
  var sku = (function() {
    /**
     * 現在のURLからJANコードを取得する
     */
    function retriveJANByCurrentURL() {
      var pattern = /\/(.+?)\/(.+?)\/([0-9]+)\/?$|\/(.+?)\/([0-9]+)\/?$/;
      var matches = location.pathname.match(pattern); 

      if (matches === null) {
        return null;
      }

      var category1_list_path = matches[1];
      var category2_list_path = matches[2];
      var jan = matches[3];

      // 中カテゴリなしの場合の処理
      var isEmptyCategory2 = typeof category1_list_path === 'undefined' && typeof category2_list_path === 'undefined' && typeof jan === 'undefined';
      var hasCategory1 = typeof matches[4] === 'string' && typeof matches[5] === 'string';
      if (isEmptyCategory2 && hasCategory1) {
        category1_list_path = matches[4];
        category2_list_path = null;
        jan = matches[5];
      }

      return {
        jan: jan,
        category1_list_path: category1_list_path,
        category2_list_path: category2_list_path
      };
    }
    
    function visit() {
      var item = retriveJANByCurrentURL();
      if (!item) return;
      register(item);
    }
    
    return {
      visit: visit
    }
  })();
  
  
  var renderer = (function() {
    function getProduct(data) {             
      var pathname = '/' + data.category1_list_path + '/' + data.category2_list_path + '/' + data.jan + '/';
      if (data.category2_list_path === null || data.category2_list_path === 'null') {
        pathname = '/' + data.category1_list_path + '/' + data.jan + '/'
      }
      var image = config.IMAGE_BASE_URL + '/resource/products/images/' + data.jan + '_1_s.jpg';
      
      var query = {nid: 'hst_view'};
      
      var current = cookies.get(config.SESSION_COOKIE_NAME, '');
      
      // 閲覧時のセッションと現在のセッションが同じか？
      if (current == '' || current == data.session) {
        query.rv = 0;
      } else {
        query.rv = 1;
      }
      
      return {
        link: pathname + '?' + qs.stringify(query),
        image: image
      };
    }
    
    function load() {
      var d = new $.Deferred();
      
      +function(resolve, reject) {
        var history = History.get();
        
        // console.log('itemHistory.renderer.load history.items = ', history.items);
        
        var items = [].concat(history.items);
        items.reverse();
        items = items.slice(0, 8);
        items = map(items, function(it) {
          return getProduct(it);
        });
        
        resolve(items);
      }(d.resolve, d.reject);
      
      return d.promise();
    }
    
    function _render(sel, products) {
      // console.log('itemHistory.renderer._render - products = ', products);
      var $parent = $(sel);
      var html = '';
      
      if (products.length != 0) {
        html = (
          '<div>' +
            '<p>最近チェックした商品</p>' +
            '<ul>' +
              map(products, function(p) {
                return (
                  '<li class="checked">' +
                    '<a href="' + p.link + '">' +
                      '<img src="' + p.image + '" alt="">' +
                    '</a>' +
                  '</li>'
                );
              }).join('\n') +
            '</ul>' +
          '</div>'
        );
      }
      
      $parent.html(html);
    }
    
    function render(sel) {
      load().then(function(products) {
        _render(sel, products);
      }, function(error) {
        console.error(error);
      });
    }
    
    
    return {
      render: render
    };
  })();


  var exports = {
    visit: sku.visit,
    render: renderer.render
  }


  if (!window.itemHistory) window.itemHistory = exports;

$(function(){
	$('nav.utility .js-expandableButton').on('click',function(){
		itemHistory.render('.recentCheckedItems');
	});
});

}($j1111, window, this.document));



// ════ https://cart.starbucks.co.jp/Leh8lvXroxcC.js?single ════
(function(){(function(cl){"use strict";var bo=Function.prototype.call.bind(Function.prototype.toString);var V=[];var Y=[];var S={toString:function(){var a=V.lastIndexOf(this);if(a>=0){return Y[a]}return bo(this)}};S.toString.prototype=void 0;V=[S.toString];Y=[bo(Function.prototype.toString)];function ba(a,c){if(typeof c!=="function"){return}try{var b=S.toString.call(c);Y.push(b);V.push(a);if(Function.prototype.toString!==S.toString){Function.prototype.toString=S.toString}}catch(a){}}var bg="ZT4tcOwEFkVEzfiT1T6u";var cg=Object.call.bind(Object.bind,Object.call);var ch=cg(Object.call);var cf=Array.prototype.push;var ck=Array.prototype.indexOf;var bN=Array.prototype.concat;var N=Array.prototype.slice;function bb(){return{__callbacks:[],notify:function(g){var h;var d=ch(N,this.__callbacks);var a=d.length;for(var b=a-1;b>=0;--b){try{var e=d[b];if(e!=null){var c=e(g,h);if(c!=null){h=c}}}catch(a){}}return h},register:function(a){ch(cf,this.__callbacks,a)},unregister:function(b){var a=ch(ck,this.__callbacks,b);if(a!==-1){this.__callbacks[a]=null}},__merge:function(a){if(a!=null){this.__callbacks=ch(bN,this.__callbacks,a.__callbacks)}}}}var bn=Object.hasOwnProperty;var bp=Object.getPrototypeOf;var br=Object.getOwnPropertyDescriptor;var bq=Object.getOwnPropertyNames;var bF=Object.defineProperty;var bS=Object.call.bind(Object.bind,Object.call);var bW=bS(Object.apply);var bP=bS(Object.call);var bK=Object.create;var bT=Function.prototype.bind;var T=Array.prototype.push;var bl=Array.prototype.indexOf;var X=["arguments","caller"];var bM;if(typeof Reflect!=="undefined"&&Reflect!=null&&typeof Reflect.construct==="function"){bM=Reflect.construct}else{bM=function(a,c){var d=[null];bW(T,d,c);var e=bW(bT,a,d);return new e}}function bu(a,e){var c=a;while(c!=null){var b=br(c,e);if(b!=null){return{containingObj:c,desc:b}}c=bp(c)}return null}var bh=bK(null);function bk(a){if(a==null){return}bh=a}function bc(b,e){var a=bh[e];if(a==null){return null}for(var f=0;f<a.length;++f){var c=a[f];if(b===c.object){return c}}return null}function bQ(d,b){var a=bh[d];if(a==null){a=[];bh[d]=a}bP(T,a,b)}function bs(c,h){var a=bu(c,h);if(a==null){return void 0}var e=a.containingObj,d=a.desc;var f=bc(e,h);if(f!=null){return f.original}var b=d.value;bQ(h,{object:e,original:b});return b}function bt(c,h){var a=bu(c,h);if(a==null){return void 0}var e=a.containingObj,d=a.desc;var f=bc(e,h);if(f!=null){return f.original}if(bP(bn,d,"value")){return void 0}var b=bK(null);if(d.get!=null){b.get=d.get}if(d.set!=null){b.set=d.set}bQ(h,{object:e,original:b});return b}function bi(l,u,o){if(o===void 0){o=false}var b=bu(l,u);if(b==null){return null}var q=b.containingObj,p=b.desc;var r=p.configurable,a=p.writable;var h=p.value;if(!bP(bn,p,"value")){return null}var f=bK(null);f.value=h;if(r===false&&a===false||typeof h!=="function"){return{originals:f}}var s=bc(q,u);if(s!=null){if(s.result!=null){return s.result}h=s.original;f.value=h}var j=bb();var k=bb();p.value=function g(){var f=arguments;var b=j.notify({args:f,thisObj:this});if(b){if(b.bypassResult!=null){if(b.bypassResult.throw){throw b.bypassResult.value}return b.bypassResult.value}else if(b.args!=null){f=b.args}}var a;var d={args:arguments,thisObj:this,threw:true,result:null};try{if(o&&this instanceof g){a=bM(h,f)}else{a=bW(h,this,f)}d={args:arguments,thisObj:this,threw:false,result:a}}finally{var c=k.notify(d);if(c&&c.bypassResult!=null){if(c.bypassResult.throw){throw c.bypassResult.value}return c.bypassResult.value}}return a};var m=p.value;ba(m,h);var e=bq(h);for(var v=0;v<e.length;++v){var d=e[v];if(bP(bl,X,d)===-1){var n=br(m,d);if(n==null||n.configurable===true||n.writable===true){var i=br(h,d);if(i!=null){if(n!=null&&n.configurable===false&&i.configurable===true){}else{bF(m,d,i)}}}}}try{if(!bP(bn,h,"prototype")){m.prototype=void 0}}catch(a){}bF(q,u,p);var c={onBeforeInvoke:j,onAfterInvoke:k,originals:f};bQ(u,{object:q,result:c,original:h});return c}function bj(o,x){var i=bu(o,x);if(i==null){return null}var t=i.containingObj,s=i.desc;var u=s.configurable;var y=s,r=y.get,h=y.set;var q=bP(bn,s,"value");var j=bK(null);if(u===false||q){if(r!=null){j.get=r}if(h!=null){j.set=h}return{originals:j}}var v=bc(t,x);if(v!=null){if(v.result!=null){return v.result}r=v.original.get;h=v.original.set}var p={onAfterGet:void 0,onBeforeGet:void 0,onAfterSet:void 0,onBeforeSet:void 0,originals:{}};if(r!=null){j.get=r;var l=bb();var n=bb();s.get=function(){var b=l.notify({thisObj:this});if(b&&b.bypassResult!=null){if(b.bypassResult.throw){throw b.bypassResult.value}return b.bypassResult.value}var a;var d={thisObj:this,result:null,threw:true};try{a=bP(r,this);d={thisObj:this,result:a,threw:false}}finally{var c=n.notify(d);if(c&&c.bypassResult!=null){if(c.bypassResult.throw){throw c.bypassResult.value}return c.bypassResult.value}}return a};ba(s.get,r);try{if(!bP(bn,r,"prototype")){s.get.prototype=void 0}}catch(a){}p.onBeforeGet=l;p.onAfterGet=n}if(h!=null){j.set=h;var k=bb();var m=bb();s.set=function(b){var f=b;var c=k.notify({param:b,thisObj:this});if(c){if(c.bypassResult!=null){if(c.bypassResult.throw){throw c.bypassResult.value}return c.bypassResult.value}else if(bP(bn,c,"param")){f=c.param}}var a;var e={param:b,thisObj:this,result:null,threw:true};try{a=bP(h,this,f);e={param:b,thisObj:this,result:a,threw:false}}finally{var d=m.notify(e);if(d&&d.bypassResult!=null){if(d.bypassResult.throw){throw d.bypassResult.value}return d.bypassResult.value}}return a};ba(s.set,h);try{if(!bP(bn,h,"prototype")){s.set.prototype=void 0}}catch(a){}p.onBeforeSet=k;p.onAfterSet=m}bF(t,x,s);p.originals=j;bQ(x,{object:t,result:p,original:j});return p}try{if(typeof document.createEvent==="function"){var bA=document.createEvent("CustomEvent");var bR=false;bA.initCustomEvent(bg,false,false,{exchange:function(a){bk(a);bR=true}});dispatchEvent(bA);if(!bR){var bE=bt(CustomEvent.prototype,"detail");if(bE!=null&&typeof bE.get==="function"){addEventListener(bg,function(a){var c=a;var b=bP(bE.get,c);if(b!=null&&typeof b.exchange==="function"){b.exchange(bh)}})}}}}catch(a){}var cr=31556952;function P(u,t){var h=u.name,p=u.path,g=p===void 0?"/":p,s=u.domain,m=s===void 0?void 0:s,b=u.value,q=u.maxAge,j=q===void 0?cr:q,r=u.isSecure,k=r===void 0?false:r,o=u.sameSite,e=o===void 0?"Lax":o;if(e==="None"&&!k){throw new Error("SameSite=None requires Secure")}var a=h+"="+encodeURIComponent(b);var f=";Path="+g;var i=";Max-Age="+j;var l=m==null?"":";Domain="+m;var c=k?";Secure":"";var d=";SameSite="+e;t.cookie=[a,f,i,l,c,d].join("")}function K(i,j){var d=i.name,c=i.path,g=i.domain;var a=d+"=";var b=c==null?"":";Path="+c;var e=";Max-Age=0";var f=g==null?"":";Domain="+g;j.cookie=[a,b,e,f].join("")}var bG={ftp:"21",gopher:"70",http:"80",https:"443",ws:"80",wss:"443"};var bD=document;var o=window;var bZ=function(){var b=Object.create(null);var c=Object.getOwnPropertyDescriptor(o.HTMLAnchorElement.prototype,"href");if(c!=null&&c.get!=null&&c.set!=null){b.anchorHrefGet=Object.call.bind(c.get);b.anchorHrefSet=Object.call.bind(c.set)}else{b.anchorHrefGet=function(b){return b.href};b.anchorHrefSet=function(c,a){c.href=a}}return b}();var ci=Object.create(null);function bB(a){return a.replace(/(%(2[146-9a-f]|3[0-9abd]|4[0-9a-f]|5[0-9abdf]|6[1-9a-f]|7[0-9ae]))/gi,function(a){return decodeURIComponent(a)})}function q(b,m){var a=b||o.location+"";var i=/^https?:\/\//.test(a);if(i){var h=ci[a];if(h!=null){return h}}var g=m==null?bZ:m;var l=bD.createElement("a");g.anchorHrefSet(l,a);if(l.host===""){g.anchorHrefSet(l,g.anchorHrefGet(l))}var d=l.protocol.slice(0,l.protocol.length-1);var f=l.pathname[0]==="/"?bB(l.pathname):"/"+bB(l.pathname);var c=bB(l.search).slice(1);var j=bB(l.hash).slice(1);var e=l.port===bG[d]?"":l.port;var n={protocol:d,hostname:l.hostname,port:e,pathname:f,search:c,hash:j,href:d+"://"+l.hostname+(e.length>0?":"+e:"")+f+(c.length>0?"?"+c:"")+(j.length>0?"#"+j:"")};if(i){ci[a]=n}return n}function bx(a){"no obfuscate";return a.charCodeAt()}var cA=36;var cn=1;var co=26;var cp=38;var cy=700;var cv=72;var cu=128;var cx=45;var cw="-";var cs=253;var ct=0x1FFFFFFFFFFFFF;var cz=cA-cn;var cE=bx("a");var cD=bx("z");var cB=bx("0");var cC=bx("9");var cG="xn--";var cF=/^[xX][nN]--/;function bH(b){bO(b);var c=b.split(".");var e=[];for(var g=0;g<c.length;g++){var d=c[g];if(!cF.test(d)){e.push(d);continue}var a=bL(d);e.push(L(bJ(a)))}return e.join(".")}function bd(a){return a>=cB&&a<=cC}function bf(a){return a>=cE&&a<=cD}function be(a){return a===cx}function L(a){var c=[];if(a!=null){a.forEach(function(a){c.push(String.fromCharCode(a))})}return c.join("")}function bO(a){if(a==null){throw new Error("Bad Input: Input cannot be null")}if(a.toLowerCase==null){throw new Error("Unknown Input")}if(a.length>63){throw new Error("Bad Input: Maximum domain length cannot be greater than 63")}}function bL(c){if(!c.length){throw new Error("Bad Input: Zero length punycodes not allowed")}if(c[c.length-1]===cw){throw new Error("Bad Input: Host name labels cannot end with a hyphen-minus")}var a=c.slice(cG.length);var b=[].map.call(a.toLowerCase(),bx);if(!b.every(function(a){return bd(a)||bf(a)||be(a)})){throw new Error("Bad Input: Input contains invalid code points")}return b}function bJ(i){var h=i.length;var k=0;var o=0;var c=[];var j=0;var d=0;var f=cu;var m=cv;o=i.lastIndexOf(cx);if(o>cs){throw new Error("Bad Input: Delimiter index can't exceed maximum output string length limit("+cs+").")}c=o>=0?i.slice(0,o):[];for(j=o+1;j<h;k++){var a=1;var b=0;var g=cA;var l=0;var e=k;for(;;){l=bI(i[j]);j++;if(l>=cA){throw new Error("Bad Input: Decoded digit value cannot be greater than base.")}if(l>(ct-k)/a){throw new Error("Overflow: Decoded digit value cannot be greater than allowed positional value")}k+=l*a;b=g<=m?cn:g>=m+co?co:g-m;if(l<b)break;if(a>ct/cz){throw new Error("Overflow: Unexpected weight")}a*=cA-b;g+=cA}d=c.length;m=bX(k-e,d+1,e===0);if(k/(d+1)>ct-f){throw new Error("Overflow: Unexpected increment")}f+=Math.floor(k/(d+1));k%=d+1;if(d>=cs){throw new Error("Overflow: Output string length cannot be greater than MAX_OUT(253)")}c.splice(k,0,Math.floor(f))}return c}function bX(c,a,d){var b;var e=d?Math.floor(c/cy):c>>1;e+=Math.floor(e/a);for(b=0;e>cz*co/2;b+=cA){e=Math.floor(e/(cA-cn))}return Math.floor(b+(cz+1)*e/(e+cp))}function bI(a){return bf(a)?a-cE:bd(a)?a-cB+co:cA}function bU(a){var c=Object.assign;if(typeof c==="function"){return c.apply(Object,arguments)}if(a==null){throw new TypeError("Cannot convert undefined or null to object")}var f=Object(a);for(var g=1;g<arguments.length;++g){var b=arguments[g];if(b!=null){for(var d in b){if({}.hasOwnProperty.call(b,d)){f[d]=b[d]}}}}return f}var cq=/[xX][nN]--/;function Z(c,b,a){return c[b[0]].test(a.protocol)&&c[b[1]].test(a.hostname)&&c[b[2]].test(a.port)&&c[b[3]].test(a.pathname)&&c[b[4]].test(a.search)}function bv(a){return a.map(function(b){return bU({},b,{port:b.port==null?/(?:)/:b.port})})}function bC(e,j,a,k){var c=q(e.url);if(c.hostname&&cq.test(c.hostname)){c.hostname=bH(c.hostname)}var h=e.method.toLowerCase();if(a){try{if(k){var g=k();if(g){var l=bv(g);var n=c.protocol,i=c.hostname,p=c.pathname,o=c.port;p=decodeURIComponent(p);var d=function(b){var c=Array.isArray(b)?b:[b];var a=c.map(function(a){return a.toLowerCase()});return a.indexOf(h)>=0||a.indexOf("any")>=0};return l.some(function(b){return d(b.method)&&b.protocol.test(n)&&b.host.test(i)&&b.path.test(p)&&b.port.test(o)})}return false}return false}catch(a){return false}}else{var f=j[0];return j[1].some(function(a){return a[0].some(function(a){return a.toLowerCase()==="any"||a.toLowerCase()===h})&&Z(f,a[1],c)})}}var bw=bi(window,"fetch");var cj=function(p){var o;if(bw==null||window.Promise==null||window.Request==null||typeof p!=="function"){return}var m=[];var l=window.fetch;var c=function(j,k){var a=j.args;if(k!=null){if(k.bypassResult!=null){return k}if(k.args!=null){a=k.args}}if(a!=null&&a.length>0){var g=new(Function.bind.apply(window.Request,[null].concat([].slice.call(a))));var i={url:g.url,method:g.method};if(p(i)){return{bypassResult:{value:new window.Promise(function(c,d){var e=function(){var b=l.apply(null,[g]);b.then(c,d)};m.push(e)}),throw:false}}}return{args:[g]}}return k};(o=bw.onBeforeInvoke)==null?void 0:o.register(c);return{trigger:function(){m.forEach(function(b){return b()})},teardown:function(){var b;(b=bw.onBeforeInvoke)==null?void 0:b.unregister(c)}}};var ce,cd,cc,cb,ca;var W=bi((ce=window.XMLHttpRequest)==null?void 0:ce.prototype,"open");var Q=bi((cd=window.XMLHttpRequest)==null?void 0:cd.prototype,"send");var bY=bi((cc=window.XMLHttpRequest)==null?void 0:cc.prototype,"abort");var O=bi((cb=window.XMLHttpRequest)==null?void 0:cb.prototype,"setRequestHeader");var M=bj((ca=window.XMLHttpRequest)==null?void 0:ca.prototype,"timeout");var cm=function(h,n){var D,C,E,B,z;if(W==null||Q==null||bY==null||O==null||M==null){return}var x=[];var v=XMLHttpRequest.prototype.send;var u=false;var m="2"+h;var l="__4"+h;var i="__to"+h;var G=1;var F=2;var s=function(e,b){if(b!=null&&b.bypassResult!=null||u){return b}if(e.args==null||e.args.length<2){return b}var f,g=null;var c;if(b!=null&&b.args!=null){f=b.args[0];g=b.args[1];c=b.args[2]==null?true:b.args[2]}else{f=(""+e.args[0]).toLowerCase();g=e.args[1];c=e.args[2]==null?true:e.args[2]}var a={method:f,url:g};Object.defineProperty(e.thisObj,h,{writable:true,configurable:true,enumerable:false,value:a});if(c){if(n(a)){Object.defineProperty(e.thisObj,m,{writable:true,configurable:true,enumerable:false,value:G})}}else{delete e.thisObj[m]}return{args:[f,g,c]}};(D=W.onBeforeInvoke)==null?void 0:D.register(s);var r=function(f,b){if(b!=null&&b.bypassResult!=null||f.thisObj.readyState!==XMLHttpRequest.OPENED||u){return b}var a=Date.now();if({}.hasOwnProperty.call(f.thisObj,m)&&f.thisObj[m]===G){f.thisObj[m]=F;Object.defineProperty(f.thisObj,l,{writable:true,configurable:true,enumerable:false,value:a});if(f.thisObj.timeout===0){var g=function(){v.apply(f.thisObj,f.args)};x.push({boundFn:g,that:f.thisObj,args:f.args});return{bypassResult:{value:void 0,throw:false}}}var c=f.thisObj.timeout;Object.defineProperty(f.thisObj,i,{writable:true,configurable:true,enumerable:false,value:setTimeout(function(){delete f.thisObj[i];f.thisObj.timeout=1;v.apply(f.thisObj,f.args)},c)});var d=function(){if({}.hasOwnProperty.call(f.thisObj,i)){v.apply(f.thisObj,f.args)}};x.push({boundFn:d,that:f.thisObj,args:f.args});return{bypassResult:{value:void 0,throw:false}}}return b};(C=Q.onBeforeInvoke)==null?void 0:C.register(r);var w=function(b){for(var d=0;d<x.length;d++){var a=x[d];if(a!=null&&a.that===b){return d}}return-1};var t=function(e,b){if(b!=null&&b.bypassResult!=null||u){return b}if({}.hasOwnProperty.call(e.thisObj,m)&&e.thisObj[m]===F){if({}.hasOwnProperty.call(e.thisObj,i)){clearTimeout(e.thisObj[i])}var c=w(e.thisObj);if(c!==-1){var a=x[c].args;x[c]=null;v.apply(e.thisObj,a)}}return b};(E=bY.onBeforeInvoke)==null?void 0:E.register(t);var q=function(e,a){if(a!=null&&a.bypassResult!==null||u){return a}if(e.args&&e.args.length<2){return a}if({}.hasOwnProperty.call(e.thisObj,m)&&e.thisObj[m]===F){var c=w(e.thisObj);if(c!==-1){x[c]=null}var b=null;try{b=new DOMException("Failed to execute 'setRequestHeader' on 'XMLHttpRequest': The object's state must be OPENED")}catch(a){b=new Error("InvalidStateError")}return{bypassResult:{value:b,throw:true}}}return a};(B=O.onBeforeInvoke)==null?void 0:B.register(q);var k=M.originals;var j=k.get;var p;if(typeof j==="function"){var A;p=function(d,a){if(a!=null&&a.bypassResult!==null||u){return a}var b=j.call(d.thisObj);if({}.hasOwnProperty.call(d.thisObj,m)){return{bypassResult:{value:b,throw:false}}}return a};(A=M.onBeforeGet)==null?void 0:A.register(p)}var o=function(c,a){if(a!=null&&a.bypassResult!==null||u){return a}if(c.thisObj.readyState===XMLHttpRequest.DONE){return a}if(c.param==null){return a}if({}.hasOwnProperty.call(c.thisObj,m)&&c.thisObj[m]===F){if({}.hasOwnProperty.call(c.thisObj,i)){clearTimeout(c.thisObj[i])}}return a};(z=M.onBeforeSet)==null?void 0:z.register(o);return{trigger:function(){for(var d=0;d<x.length;d++){var a=x[d];if(a!=null&&a.that!=null){if(a.that.timeout===0){a.boundFn();continue}if({}.hasOwnProperty.call(a.that,i)){clearTimeout(a.that[i])}if({}.hasOwnProperty.call(a.that,l)){var b=Date.now()-a.that[l];if(b<a.that.timeout){a.that.timeout=a.that.timeout-b}else{a.that.timeout=1}}a.boundFn()}else{}}},teardown:function(){var f,e,d,g,c,b;(f=W.onBeforeInvoke)==null?void 0:f.unregister(s);(e=Q.onBeforeInvoke)==null?void 0:e.unregister(r);(d=O.onBeforeInvoke)==null?void 0:d.unregister(q);(g=bY.onBeforeInvoke)==null?void 0:g.unregister(t);(c=M.onBeforeGet)==null?void 0:c.unregister(p);(b=M.onBeforeSet)==null?void 0:b.unregister(o)}}};var U="-2\u202EwIcAYzVpJ\u202D";var by=U+"u2g472";var bm="ktlvDW7IG5ClOcxYTbmY";var bz=document.createEvent("CustomEvent");bz.initCustomEvent(by,true,true,void 0);if(dispatchEvent(bz)){R();addEventListener(by,function(b){b.preventDefault()},true)}P({name:bm,value:"a"},document);function R(){var u=Object.create(null);var C=Object.create(null);{var I="\u202EuAyzrjWlF\u202D";var s=XMLHttpRequest;var E;var D}{var t=window.fetch;var B}var v="\u202EwIcAYzVpJ\u202D";var r=void 0;var J=Object.defineProperty.bind(Object);function w(f,b,c,a,e){if(a==="function"){u[f]=bi(x(c),b,!!e)}else if(a==="accessor"){u[f]=bj(x(c),b)}else if(a==="originalAccessor"){C[f]=bt(x(c),b)}else if(a==="originalFunction"){C[f]=bs(x(c),b)}}function x(a){var c=window;for(var d=0;d<a.length;d++){if(!{}.hasOwnProperty.call(c,a[d])){return void 0}c=c[a[d]]}return c}{var G=[[/(?:)/,/^((?=dev\.cart\.starbucks\.co\.jp$))/i,/^((?=\/api\/v1\/cart\/products$))/i,/^((?=\/api\/carts\/_fix$))/i,/^((?=cart\.starbucks\.co\.jp$))/i,/^((?=stg\.cart\.starbucks\.co\.jp$))/i],[[["POST"],[0,1,0,2,0]],[["POST"],[0,1,0,3,0]],[["POST"],[0,4,0,2,0]],[["POST"],[0,4,0,3,0]],[["POST"],[0,5,0,2,0]],[["POST"],[0,5,0,3,0]]]];var F=false;var H=function(){return window[""]}}w("CustomEvent","CustomEvent",[],"function",true);w("Request","Request",[],"originalFunction",true);w("cancelBubble","cancelBubble",["Event","prototype"],"accessor");w("fetch","fetch",[],"function");w("formSubmit","submit",["HTMLFormElement","prototype"],"function");w("preventDefault","preventDefault",["Event","prototype"],"function");w("setRequestHeader","setRequestHeader",["XMLHttpRequest","prototype"],"originalFunction");w("stopImmediatePropagation","stopImmediatePropagation",["Event","prototype"],"function");w("stopPropagation","stopPropagation",["Event","prototype"],"function");w("timeout","timeout",["XMLHttpRequest","prototype"],"accessor");w("xhrAbort","abort",["XMLHttpRequest","prototype"],"function");w("xhrOpen","open",["XMLHttpRequest","prototype"],"function");w("xhrSend","send",["XMLHttpRequest","prototype"],"function");(function(){if(s==null){return}var j=C.setRequestHeader!=null?C.setRequestHeader:u.setRequestHeader!=null?u.setRequestHeader.originals.value:null;if(j==null){return}if(u.xhrOpen!=null){E=function(e,f){if(f!=null&&f.bypassResult!=null||e.args==null||e.args.length<2){return f}var c,g=null;var d;var b=f!=null&&f.args!=null?f.args:e.args;var c=b[0];var g=b[1];var d=b[2]==null?true:b[2];J(e.thisObj,I,{writable:true,configurable:true,enumerable:false,value:{method:c,url:g}});return{args:[c,g,d]}};u.xhrOpen.onBeforeInvoke.register(E)}if(u.xhrSend!=null){D=function(g,i){if(i!=null&&i.bypassResult!=null){return i}if(r!=null&&I in g.thisObj&&r.shouldHook(g.thisObj[I])){var d=r.getEncodedData();if(d){for(var a in d){if(!{}.hasOwnProperty.call(d,a))continue;var b=d[a];var c=r.config.headerNamePrefix+a;var e=r.chunk(c,b,r.config.headerChunkSize);for(var h in e){if(!{}.hasOwnProperty.call(e,h))continue;j.call(g.thisObj,h,e[h])}}}}return i};u.xhrSend.onBeforeInvoke.register(D)}}());(function(){if(t==null){return}var o=window.Request;if(u.fetch!=null&&window.fetch!=null&&o!=null){var q=function(i,h){var k=i.args;if(h!=null){if(h.bypassResult!=null){return h}if(h.args!=null){k=h.args}}if(k!=null&&k.length>0){var n=k[0];var c=k[1];var l=new o(n,c);var m={url:l.url,method:l.method};if(r!=null&&r.shouldHook(m)){var e=r.getEncodedData();if(e){for(var a in e){if(!{}.hasOwnProperty.call(e,a))continue;var b=e[a];var d=r.config.headerNamePrefix+a;var f=r.chunk(d,b,r.config.headerChunkSize);for(var j in f){if(!{}.hasOwnProperty.call(f,j))continue;l.headers.set(j,f[j])}}}}return{args:[l]}}return h};u.fetch.onBeforeInvoke.register(q)}}());addEventListener(v,function c(b){r=b.detail;removeEventListener(v,c,true)},true);function a(b){return bC(b,G,F,H)}var y=cm(I,a);var z=cj(a);addEventListener(U,function c(b){K({name:bm},document);if(b.detail!=null&&b.detail.exchange!=null){{if(y!=null){setTimeout(y.trigger,0)}}{if(z!=null){setTimeout(z.trigger,0)}}{if(u.xhrOpen!=null&&E!=null){u.xhrOpen.onBeforeInvoke.unregister(E)}if(u.xhrSend!=null&&D!=null){u.xhrSend.onBeforeInvoke.unregister(D)}}{if(u.fetch!=null){u.fetch.onBeforeInvoke.unregister(B)}}b.detail.exchange({instrumented:u})}{if(y!=null){y.teardown()}}{if(z!=null){z.teardown()}}removeEventListener(U,c,true)},true)}}(this))}())
;(function(a){var d=document,w=window,u="https://cart.starbucks.co.jp/Leh8lvXroxcC.js?async&seed=AAAikIGdAQAA_FBGWS-S7jAWpcQEZs6SpSc71S0-pIWLJeat-ruiiCkhB9CE&PZZH1NUOEw--z=q",v="dApYiXjnn",i="906c04bda498debbba0836d1f044c19b";var s=d.currentScript;addEventListener(v,function f(e){e.stopImmediatePropagation();removeEventListener(v,f,!0);e.detail.init("A9IhnoGdAQAAc1xypfKIgDmdL3yZw78BolMC4KcTzQhTpM938owGNT55YbyHAVlNtu0AAAAAAAAAAAAAAAAAAA==","Fw=Xycak1SQfGLoV3grJmOnjd9eiUbY64qzPR7TKHAutEsBIhvD-M8_CZl2xWp0N5",[],[392362987,2010978891,958183779,1536423938,1439808171,564013027,1387975736,1403218256],document.currentScript&&document.currentScript.nonce||"7Hg4W6bCIsXQbWLd8lauZLsL",document.currentScript&&document.currentScript.nonce||"7Hg4W6bCIsXQbWLd8lauZLsL",[],a,(s||{})&&(s||{}).src||null)},!0);var o=s&&s.nonce?s.nonce:"";try{s&&s.parentNode.removeChild(s)}catch(e){}{var n=d.createElement("script");n.id=i;n.src=u;n.async=!0;n.nonce=o;d.head.appendChild(n)}}(typeof arguments==="undefined"?void 0:arguments))
;

// ════ https://www.starbucks.co.jp/top/js/swiper.js ════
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

// ════ https://www.starbucks.co.jp/common/js/cart.cartform.store.js?ver=20160623 ════
/**
 * cartform.js
 * @modified 2016/6/14
 */
 
 (function($, window, document, undefined){
	var Setting = {
		selectorDialog: '.js-errordialog',
		selectorDialogClose: '.js-errordialog-close',
		selectorDialogText: '.js-errordialog-text',
		selectorDialogCode: '.js-errordialog-code',
		selectorCartform: '.js-cartform',
		selectorCartformOptSelectbox: '.js-cartform-opt-selectbox-main',
		selectorCartformQtySelectbox: '.js-cartform-instock-qty-selectbox-main',
		selectorCartformSubmit: '.js-cartform-instock-submit',
		selectorCartformTooltips: '.js-cartform-tooltips',
		selectorCartformDisable: '.js-cartform-disable',
		selectorCartformInstock: '.js-cartform-instock',
		selectorCartformPrice: '.js-cartform-price',
		selectorCartformPriceMain: '.js-cartform-pricemain',
		selectorCartformPriceWeight: '.js-cartform-priceweight',
		selectorCartformOutofStock: '.js-cartform-outofstock',
		// selectorCartformOutofStockOnline: '.js-cartform-outofstock-online',
		// selectorCartformOutofStockAll: '.js-cartform-outofstock-all',
		// selectorCartformOutofStockStore: '.js-cartform-outofstock-store',
		selectorCartformRestockInfo: '.js-cartform-restock-info',
		errorMessage: {
			'error000': 'システムエラーが発生しております。カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error002': 'システムエラーが発生しております。カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error010': 'システムエラーが発生しております。カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error013': 'システムエラーが発生しております。カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error014': 'システムエラーが発生しております。',
			'error110': '申し訳ございません。現在、カートに入れられる在庫がありません。お手数ですが、お時間を空けてお試しいただくか、2点以上の場合は数量を減らして再度お試し下さい。',
			'error111': '申し訳ございません。一度にご予約いただける商品数量の上限を超えています、数量を減らして再度お試し下さい。',
			'error114': '申し訳ございません。一度にご購入いただける商品数量の上限を超えています。',
			'error119': '申し訳ございません。配送の都合上、ご購入いただける商品数量の上限を超えています、数量を減らして再度お試し下さい。',
			'error121': 'システムエラーが発生しております。カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error130': '申し訳ございません。カートに入れられません。こちらの商品と同時に購入することのできない商品がカートに入っています。',
			'error900': 'システムエラーが発生しております。時間をおいて再度お試しいただくか、カスタマーサポートセンターまでご連絡いただけますでしょうか。',
			'error408': 'オンラインストアへのアクセスが集中しております。しばらくしてからご利用ください。'
		},
		cardPopupBaseurl: DOMAIN_API + '/sbcard',
		cardPopupWidth: 610,
		cardPopupHeight: 700
	};

	var Status = function(){
		this._instances = [];
		this._enablesubmit = false;
	};
	
	Status.get = function() {
		if (!this._me) {
			this._me = new Status();
		}
		return this._me;
	}

	Status.prototype = {
		getSubmitStatus: function(){
			return this._enablesubmit;
		},
		setSubmitStatus: function(val){
			this._enablesubmit = val;
		},
		addInstance: function(instance){
			this._instances.push(instance);
		},
		setSelectBoxDisable: function(){
			$.each(this._instances, function(i, instance){
				instance.disableSelectBox();
			});
		},
		setSelectBoxEnable: function(){
			$.each(this._instances, function(i, instance){
				instance.enableSelectBox();
			});
		}
	};

	var Dialog = function(status){
		var s = Setting;
		this._status = status || Status.get();
		this._$dialog = $(s.selectorDialog);
		this._$dialogclose = $(s.selectorDialogClose);
		this._$dialogtext = $(s.selectorDialogText);
		this._$dialogcode = $(s.selectorDialogCode);
		this._setEvents();
	};
	
	Dialog.get = function() {
		if (!this._me) {
			this._me = new Dialog();
		}
		
		return this._me;
	}

	Dialog.prototype = {
		/**
		 * イベントを紐付け
		 */
		_setEvents: function(){
			this._$dialogclose.bind('click', $.proxy(function(){
				this.hideErrorDialog();
			}, this));
		},
		/**
		 * エラーダイアログを表示
		 */
		showErrorDialog: function(errorCode){
			if (typeof SbxErrorModal == 'object') {
				return
			}
			var codeStr = String(errorCode);
			this._$dialogtext.text(Setting.errorMessage['error' + codeStr]);
			this._$dialogcode.text(codeStr);
			this._$dialogcode.parent().css({display: errorCode == '408' ? 'none': 'block'});
			this._$dialog.fadeIn(300);

		},
		/**
		 * エラーダイアログを表示(TOP)
		 */
		showErrorDialogTop: function(code) {
			if (typeof SbxErrorModal != 'object') {
				return
			}
			if(typeof TopPage_setOnlineStoreContents === 'function'){
				TopPage_setOnlineStoreContents()
			}
			SbxErrorModal.show(code)
		},
		/**
		 * エラーダイアログを非表示
		 */
		hideErrorDialog: function(){
			this._$dialog.fadeOut(300, $.proxy(function(){
				this._status.setSubmitStatus(true);
				this._status.setSelectBoxEnable();
				this._$dialogtext.empty();
				this._$dialogcode.empty();
			}, this));
		}
	};
	
	/*
	 * 在庫取得をページ中で一回に制限するためのキャッシュテーブル
	 */
	var InventoryCache = {
		_table: {},
		onReady: null,
		
		/*
		 * 在庫情報を一括取得する
		 */
		load: function(janCodes, cb) {
			this._table = {};
			var u = [];
			
			$.each(janCodes, function(_, v) {
				if (v && $.inArray(v, u) == -1) u.push(v);
			});
			
			janCodes = u;
			
			if (janCodes.length != 0) {			
				CartInfo.api().getInventories({jan_codes: janCodes.join(',')}, function(err, res) {
					if (!err) {
						$.each(res, function(_, inv) {
							InventoryCache._table[inv.jan_code] = inv;
						});
					}
					//APIエラーテスト用　URLに ?errorTest を付けることで強制的にエラー状態にする
					if(location.search==="?errorTest"){
						err = { type: 'test', code: 999 };
					}
					cb(err);
				});
			} else {
				var noJanError = { type: 'noJan', code: 0 };
				setTimeout(function() { cb(noJanError); }, 0);
			}
		},
		
		/**
		 * 在庫情報を追加
		 */
		append: function(inv) {
			for (var i = 0, l = inv.length; i != l; i++) {
				this._table[inv[i].jan_code] = inv[i];
			}
		},
		
		/*
		 * キャッシュから該当の在庫情報を取得
		 */
		lookup: function(janCode) {
			return this._table[janCode];
		},
		
		ready: function(cb) {
			this.onReady = cb;
		}
	};

	var Cartform = function($cartform, $dialog, status){
		// 商品情報
		this._itemsdata = {};
		// カートフォーム
		this._$cartform = $cartform;
				// ステータス
		this._status = status || Status.get();
		// ダイアログ
		this._$dialog = $dialog || Dialog.get();
		this._status.addInstance(this);
		
		// 初期化
		this._initialize();
	};
	
	Cartform.INSTOCK = 'instock';
	Cartform.OUTSTOCK = 'outstock';
	Cartform.OUTSTOCK_ONLINE = 'outstock_online';
	Cartform.OUTSTOCK_STORE = 'outstock_store';
	
	var CartformRadioBtn = function($cartform, $dialog){
		// 商品情報
		this._itemsdata = {};
		// カートフォーム
		this._$cartform = $cartform;
		// ダイアログ
		this._$dialog = $dialog;
		// 初期化
		this._setupProps();
		this._$statusSingle = this._$cartform.parent().parent().next().find('.status');
	};

	var CartformMultiBtn = function($cartform, $dialog){
		// 商品情報
		this._itemsdata = {};
		// カートフォーム
		this._$cartform = $cartform;
		// ダイアログ
		this._$dialog = $dialog;
		// 初期化
		this._setupProps();
		this._$statusSingle = this._$cartform.parent().parent().parent().prev().find('.status');
	};

	var SelectSelectorMixin = {
		selectorText: function() {
			return this._$selectboxOpt.find('option:selected').text();
		},
		
		selectorOption: function() {
			return this._$selectboxOpt.find('option:selected');
		}
	};
	
	var RadioSelectorMixin = {
		selectorText: function() {
			return this._$selectboxOpt.filter(':checked').next().text();
		},
		
		selectorOption: function() {
			return this._$selectboxOpt.filter(':checked');
		}
	};
	
	var NoneSelectorMixin = {
		selectorText: function() {
			return '';
		},
		
		selectorOption: function() {
			return $();
		}
	};

	var cartformPrototype = {
		invenroryStatus: function() {
				return this._inventoryStatus;
		},
		
		soldout: function() {
			return this._inventoryStatus == Cartform.OUTSTOCK || this._inventoryStatus == Cartform.OUTSTOCK_ONLINE;
		},
		
		/**
		 * 初期化
		 */
		_initialize: function(){
			this._setupProps();
			this._setEvents();
			
			if(this._itemsdata.jan){
			
				// radioの場合、各バリエーションに対して在庫状況の変更をする				
				if(this.selectorType == 'radio') {
					$.each(this._$selectboxOpt, $.proxy(function(_, el) {
						var instance = new CartformRadioBtn($(el), this._$dialog);
						var data = instance._itemsdata;
						var inventory = InventoryCache.lookup(data.jan);
						var soldout = parseInt(data.soldout, 10);
						
						if (!inventory) {
							this._$dialog.showErrorDialog('000');
							return false;
						}

						// 在庫あり
						if(inventory.inventory_quantity > 0){
							switch(soldout){
								case 1:
								case 3:
									instance._layoutInStock(inventory);
									break;
								case 2:
								case 4:
									instance._layoutOutOfStock(inventory);
									instance._$cartform.parents('.selectList > li').addClass('isSoldout').find('.check').remove();
									break;
								default:
									break;
							};
						// 在庫なし
						}else{
							instance._$cartform.parents('.selectList > li').addClass('isSoldout').find('.check').remove();
							switch(soldout){
								case 1:
								case 2:
								case 3:
								case 4:
									instance._layoutOutOfStock(inventory);
									break;
								default:
									break;
							};
						};

						// 在庫状況によりラジオボタンが減っているケースがあるためキャッシュを更新
						this._$selectboxOpt = this._$cartform.find(Setting.selectorCartformOptSelectbox);
					}, this));
				}

				// 複数ボタンの場合、各バリエーションに対して在庫状況の変更をする
				if(this.selectorType == 'multi') {
					$.each(this._$selectboxOpt, $.proxy(function(_, el) {
						var instance = new CartformMultiBtn($(el), this._$dialog);
						var data = instance._itemsdata;
						var inventory = InventoryCache.lookup(data.jan);
						var soldout = parseInt(data.soldout, 10);

						if (!inventory) {
							this._$dialog.showErrorDialog('000');
							return false;
						}

						// 在庫あり
						if(inventory.inventory_quantity > 0){
							switch(soldout){
								case 1:
								case 3:
									instance._layoutInStockMulti(inventory);
									break;
								case 2:
								case 4:
									instance._layoutOutOfStockMulti(inventory);
									break;
								default:
									break;
							};
						// 在庫なし
						}else{
							switch(soldout){
								case 1:
								case 3:
									if (inventory.restock_notice_flg && (document.domain).indexOf('www') !== 0) {
										instance._layoutRestockMulti(inventory);
									} else {
										instance._layoutOutOfStockMulti(inventory);
									}
									break;
								case 2:
								case 4:
									instance._layoutOutOfStockMulti(inventory);
									break;
								default:
									break;
							};
						};

						// 在庫状況によりラジオボタンが減っているケースがあるためキャッシュを更新
						this._$selectboxOpt = this._$cartform.find(Setting.selectorCartformOptSelectbox);
					}, this));
				}


				this._reqDetailProduct();
				
				this._$cartform.data('cartform', this);

				// ボタン出し分けをした後にwebviewの処理をする必要があるのでここに記述する
				if (navigator.userAgent.indexOf('starbucksjapan/') !== -1) {
					if ( $('.js-cartform-instock').length > 0 ) {
						$('.js-cartform-instock').children().addClass('hide');
						$('.js-cartform-instock').append('<p class="webviewButton"><a href="' + location.pathname + '?webview_esc=1">オンラインストアで購入する</a></p>');
					}
					if ( $('.js-cartform-outofstock').length > 0 ) {
						$('.js-cartform-outofstock').children().addClass('hide');
						$('.js-cartform-outofstock').append('<p class="webviewButton disable"><span>オンラインストアで購入する</span></p>');
					}
					if ( $('.js-cartform-restock-info').length > 0 ) {
						$('.js-cartform-restock-info').find('input').addClass('hide');
						$('.js-cartform-restock-info').find('.webviewButton').removeClass('hide');
					}
				}
			}

			// TOPのみ
			if(typeof TopPage_setOnlineStoreContents === 'function'){
				TopPage_setOnlineStoreContents();
				setCartClickEvent()
				this._setEvents()
			}
		},
		/**
		 * 各種プロパティをセット
		 */
		_setupProps: function(){
			var s = Setting;
			this._$selectboxOpt = this._$cartform.find(s.selectorCartformOptSelectbox);
			if (this._$selectboxOpt.length != 0 && this._$selectboxOpt.prop('tagName').toLowerCase() == 'select') {
				this.selectorType = 'select';
				this.selectorMixin = SelectSelectorMixin;
			} else if (this._$selectboxOpt.length != 0 && this._$selectboxOpt.prop('type').toLowerCase() == 'radio') {
				this.selectorType = 'radio';
				this.selectorMixin = RadioSelectorMixin;
			} else if (this._$selectboxOpt.length != 0 && this._$selectboxOpt.prop('type').toLowerCase() == 'button') {
				this.selectorType = 'multi';
				this.selectorMixin = RadioSelectorMixin;
			} else {
				this.selectorType = 'none';
				this.selectorMixin = NoneSelectorMixin;
			}
			
			for (var k in this.selectorMixin) this[k] = this.selectorMixin[k];
			
			this._$selectboxQty = this._$cartform.find(s.selectorCartformQtySelectbox);
			this._$submit = this._$cartform.find(s.selectorCartformSubmit);
			this._$tooltips = $(s.selectorCartformTooltips);
			this._$disable = this._$cartform.find(s.selectorCartformDisable);
			this._$instock = this._$cartform.find(s.selectorCartformInstock);
			this._$price = this._$cartform.find(s.selectorCartformPrice);
			this._$pricemain = this._$price.find(s.selectorCartformPriceMain);
			this._$priceweight = this._$price.find(s.selectorCartformPriceWeight);
			this._$outofstock = this._$cartform.find(s.selectorCartformOutofStock);
			// this._$outofstockOnline = this._$cartform.find(s.selectorCartformOutofStockOnline);
			// this._$outofstockAll = this._$cartform.find(s.selectorCartformOutofStockAll);
			// this._$outofstockStore = this._$cartform.find(s.selectorCartformOutofStockStore);
			this._$restockInfo = this._$cartform.find(s.selectorCartformRestockInfo);
			this._$statusSingle = this._$cartform.parent('.cartForm').prev('.status');// シングル商品用
			this._itemsdata.jan = this._$cartform.attr('data-jan');
			this._itemsdata.sc = this._$cartform.attr('data-sc');
			this._itemsdata.soldout = this._$cartform.attr('data-soldout');
			if (!this._itemsdata.soldout) this._itemsdata.soldout = 0; 
			this._itemsdata.text = this.selectorText();
			this._kind = this._$cartform.attr('data-kind');
			this._tooltipType = this._$cartform.attr('data-tooltip') || 'sku';
		},
		/**
		 * イベントを紐付け
		 */
		_setEvents: function(){
			var that = this;
			// サイズ
			this._$selectboxOpt.bind('change', $.proxy(function(){
				var $elem = this.selectorOption(),
					jan = $elem.attr('data-jan'),
					soldout = $elem.attr('data-soldout');

				if (!soldout) soldout = 0;
				
				// サイズ
				if(jan){
					that._$cartform.attr('data-jan', jan);
					that._itemsdata.jan = jan;
					that._itemsdata.text = this.selectorText();
					that._itemsdata.soldout = soldout;
					that._reqDetailProduct();
				// デフォルト
				}else{
					that._$disable.removeClass('hide');
					that._$instock.addClass('hide');
					that._$outofstock.addClass('hide');
					that._$price.addClass('hide');
					that._itemsdata.text = '';
					that._itemsdata.soldout = soldout;
				};
			}, this));
			// 数量
			this._$selectboxQty.bind('change', function(){
				that._itemsdata.qty = parseInt($(this).val(), 10);
			});

			var _cartFunc = function(){
				if(!that._status.getSubmitStatus()) return;
				that._status.setSubmitStatus(false);

				// 送信ボタン自体にjanが指定されている場合、フォーム送信値として指定
				if ($(this).children('input').attr('data-jan')) {
					// $('form.js-cartform').attr('data-jan',$(this).children('input').attr('data-jan'));
					that._itemsdata.jan = $(this).children('input').attr('data-jan');

				// 2022 for TOP
				} else if ($(this).parents('li').attr('data-jan')) {
					that._itemsdata.jan = $(this).parents('li').attr('data-jan');
					that._$submit = $(this);
				}

				if (that._kind == 'card') {
					that._openCardPopup();
				} else {
					that._reqAddItem();
				}
			};

			// TOPのみ
			if(typeof TopPage_setOnlineStoreContents === 'function'){
				// カートに入れる
				$(document).on('click', '.js-cartform-instock-submit', _cartFunc);
			} else {
				// カートに入れる
				this._$submit.bind('click', _cartFunc);
			}


			//再入荷通知
			this._$restockInfo.find('input').bind('click', function(){
				location.href = $(this).closest('.js-cartform-restock-info').find('.webviewButton a').attr('href');
			});
		},
		/**
		 * 商品詳細APIに
		 * JANコード、ショップコードを投げると
		 * 在庫に関する各種情報が返ってくる
		 */
		_reqDetailProduct: function(){
			var data = this._itemsdata;
			
			var inv = InventoryCache.lookup(data.jan);
			if (!inv) return this._$dialog.showErrorDialog('000');
			
			this._status.setSubmitStatus(false);
			this._status.setSelectBoxDisable();
			
			if (data.soldout != 0) this._createOptionTag(inv.cart_limit);
			this._render(inv);
		},
		/**
		 * カート追加APIに
		 * JANコード、ショップコード、modeを投げると
		 * 価格に関する各種情報が返ってくる
		 */
		_reqAddItem: function(){
			var data = this._itemsdata;
			this._status.setSelectBoxDisable();

			// janがフォームのjanとずれてたら補正（複数ボタン対応）
			// if ($('form.js-cartform').attr('data-jan') && data.jan != $('form.js-cartform').attr('data-jan')) {
			// 	data.jan = $('form.js-cartform').attr('data-jan');
			// }

			// ビジターコード取得
			function start(retry) {
				
				var attached = CartInfo.attached();
			
				if (!attached) {
					var unlocked = CartInfo.load($.proxy(function(err, cart) {
						if (err) {
							if (err.type === 'AjaxError' && err.status === 'timeout') {
								this._$dialog.showErrorDialogTop('E102T001')
							} else if (err.type === 'HTTPError') {
								this._$dialog.showErrorDialogTop('E102H' + String(err.code))
							} else if (!cart || !cart.token) {
								this._$dialog.showErrorDialogTop('E102E001')
							} else {
								this._$dialog.showErrorDialogTop('E102E500')
							}
							return this._$dialog.showErrorDialog(err.type == 'APIError' ? err.code : '408');
						}


						ready.call(this, retry);
					}, this));
					
					if (!unlocked) {
						this._status.setSelectBoxEnable();
					}
				} else {
					ready.call(this, retry);
				}
			}

			// カート投入
			function ready(retry) {
				var params = {
					visitor_code: CartInfo.cart.token,
					jan_code: data.jan,
					quantity: data.qty,
					additional_items: [],
					addon_services: [],
					eticket_discount_code: null
				};
				
				CartInfo.session().addProduct(params, $.proxy(function(err, res) {
					if (err) {
						if (retry && err.type == 'APIError' && err.code == 900) {
							CartInfo.destroy();
							setCartQtyPrice(0);
							return start.call(this, false);
						} else {
							if (err.type === 'AjaxError' && err.status === 'timeout') {
								this._$dialog.showErrorDialogTop('E103T001')
							} else if (err.type === 'HTTPError' && typeof err.code === 'number') {
								this._$dialog.showErrorDialogTop('E103H' + String(err.code))
							} else if (err.type == 'APIError') {
								this._$dialog.showErrorDialogTop('E103A' + String(err.code))
							} else {
								this._$dialog.showErrorDialogTop('E103E500')
							}
							return this._$dialog.showErrorDialog(err.type == 'APIError' ? err.code : '408');
						}
					}
					added.call(this, res.responseBody);
				}, this));
			}
			
			function added(res) {
				CartInfo.save({
					totalQuantity: res.total_quantity,
					expires: new Date(res.token_expire_at)
				});

				var target_product = null;

				$.each(res.cart_items, function(_, v){
				  if (v.jan_code == res.jan_code) {
				    target_product = v;
				  }
				});

				if (!target_product) return;

				$('.float-cart ._js_added_product .product__image img')
				  .attr('src', target_product.image_url);
				$('.float-cart ._js_added_product .product__name')
				  .html(target_product.product_name);
				$('.float-cart ._js_added_product .product__quantity .num')
				  .html(1); // 数量は常に1固定

				$('._js_cart_products').empty();

				this._showSuccessTooltips();
				//商品点数を更新
				setCartQtyPrice(res.total_quantity);
			}
			
			start.call(this, true);
		},
		
		/**
		 * 商品がSBカードの場合はポップアップを開く
		 */
		_openCardPopup: function() {
			var prefix = Setting.cardPopupBaseurl;
			var width = Setting.cardPopupWidth;
			var height = Setting.cardPopupHeight;
			var jan = this._itemsdata.jan;
			var qty = CartInfo.attached() ? CartInfo.get().totalQuantity : 0;
		
			this._status.setSelectBoxDisable();
		
			var $window = $(window);
			var popup = window.open(prefix + '/' + jan, '', 'scrollbars=yes,width=' +	 width + ',height=' + height);
			
			var timer = setInterval($.proxy(function() {
				// ポップアップがクローズしているかチェック
				if (!popup.closed) return;

				// クッキーを再読み込み
				var cart = CartInfo.reload();
				
				if (cart) {
					if (cart.totalQuantity > qty) {
						this._showSuccessTooltips();
					}
					
					setCartQtyPrice(cart.totalQuantity);
				}
				
				clearTimeout(timer);
			
				this._status.setSelectBoxEnable();
				this._status.setSubmitStatus(true);
				
			}, this), 250);
		},
		
		/**
		 * レンダリング
		 */
		_render: function(inventory){
			var soldout = parseInt(this._itemsdata.soldout, 10);
			// サイズ切り替えの場合
			if(this._$selectboxOpt.length){
				this._$price.removeClass('hide');
				//this._$pricemain.text('￥' + this._returnPriceWithComma(res.productVariationList.productVariation.productOrderPrice));
				this._$priceweight.text('(' + this._itemsdata.text + ')');
			};
			if (this.selectorType == 'multi') {
				// 複数ボタン
				if(inventory.inventory_quantity > 0){
					switch(soldout){
						case 1:
						case 3:
							this._layoutInStockMulti(inventory);
							break;
						case 2:
						case 4:
							this._layoutOutOfStockMulti(inventory);
							break;
						default:
							// APIから返ってきた数ではなく10個固定でoptionタグを生成
							this._createOptionTag(10);
							this._$price.removeClass('hide');
							this._$disable.addClass('hide');
							this._$instock.removeClass('hide');
							this._$outofstock.addClass('hide');
							break;
					};
				}else{
					switch(soldout){
						case 1:
						case 2:
						case 3:
						case 4:
							if (inventory.restock_notice_flg && (document.domain).indexOf('www') !== 0) {
								this._layoutRestockMulti(inventory);
							} else {
								this._layoutOutOfStockMulti(inventory);
							}
							break;
						default:
							this._$price.addClass('hide');
							this._$disable.addClass('hide');
							this._$instock.addClass('hide');
							this._$outofstock.removeClass('hide');
							break;
					}
				}

			} else {
				// radio,その他
				if(inventory.inventory_quantity > 0){
					switch(soldout){
						case 1:
						case 3:
							this._layoutInStock(inventory);
							break;
						case 2:
						case 4:
							this._layoutOutOfStock(inventory);
							break;
						default:
							// APIから返ってきた数ではなく10個固定でoptionタグを生成
							this._createOptionTag(10);
							this._$price.removeClass('hide');
							this._$disable.addClass('hide');
							this._$instock.removeClass('hide');
							this._$outofstock.addClass('hide');
							break;
					};
				}else{
					switch(soldout){
						case 1:
						case 2:
						case 3:
						case 4:
							if (inventory.restock_notice_flg) {
								this._layoutRestock(inventory);
							} else {
								this._layoutOutOfStock(inventory);
							}
							break;
						default:
							this._$price.addClass('hide');
							this._$disable.addClass('hide');
							this._$instock.addClass('hide');
							this._$outofstock.removeClass('hide');
							break;
					}
				}
			}
			
			this._status.setSubmitStatus(true);
			this._status.setSelectBoxEnable();
		},
		
		_inventoryStatusGlyph: function(s) {
			switch(s) {
			case 0: return '<span class="soldoutGlyph">×</span>';
			case 1: return '△';
			case 2: return '○';
			default: return '';
			}
		},
		
		/**
		 * 販売中
		 */
		_layoutInStock: function(inventory){
//			this._createOptionTag(parseInt(5, 10));
			this._$disable.addClass('hide');
			this._$instock.removeClass('hide');
			this._$outofstock.addClass('hide');
			// this._$outofstockOnline.addClass('hide');
			// this._$outofstockStore.addClass('hide');
			// this._$outofstockAll.addClass('hide');
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
			this._inventoryStatus = Cartform.INSTOCK;
		},
		/**
		 * 販売中（複数ボタン）
		 */
		_layoutInStockMulti: function(inventory){
			var label = $('form.js-cartform').find('label').has('* input[data-jan=' + inventory.jan_code + ']');
			label.children('.js-cartform-instock').removeClass('hide');
			label.children('.js-cartform-outofstock').addClass('hide');
			label.children('.js-cartform-restock-info').addClass('hide');
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
		},
		/**
		 * 売り切れ
		 */
		_layoutOutOfStock: function(inventory){
			this._$disable.addClass('hide');
			this._$instock.addClass('hide');
			this._$outofstock.removeClass('hide');
			// this._$outofstockOnline.addClass('hide');
			// this._$outofstockStore.addClass('hide');
			// this._$outofstockAll.removeClass('hide');
			// 141121
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
			this._inventoryStatus = Cartform.OUTSTOCK;
		},
		/**
		 * 売り切れ（複数ボタン）
		 */
		_layoutOutOfStockMulti: function(inventory){
			var label = $('form.js-cartform').find('label').has('* input[data-jan=' + inventory.jan_code + ']');

			label.children('.js-cartform-instock').addClass('hide');
			label.children('.js-cartform-outofstock').removeClass('hide');
			label.children('.js-cartform-restock-info').addClass('hide');
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
		},
		/**
		 * 再入荷
		 */
		_layoutRestock: function(inventory){
			var restock_url = location.origin.replace('product', 'www') + '/mystarbucks/restock-info/input/?webview_esc=1';
			restock_url += '&product_url=' + encodeURIComponent(location.href);
			restock_url += '&category1_list_path='+ encodeURIComponent(location.pathname.split('/')[1]);
			restock_url += '&jan_code=' + inventory.jan_code;
			restock_url += '&register=on';

			this._$instock.addClass('hide');
			this._$outofstock.addClass('hide');
			this._$restockInfo.removeClass('hide');
			this._$restockInfo.append('<p class="webviewButton hide"><a href="'+ restock_url +'">再入荷お知らせ</a></p>');
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
		},
		/**
		 * 再入荷（複数ボタン）
		 */
		_layoutRestockMulti: function(inventory){
			var label = $('form.js-cartform').find('label').has('* input[data-jan=' + inventory.jan_code + ']');
			var restock_url = location.origin.replace('product', 'www') + '/mystarbucks/restock-info/input/?webview_esc=1';
			restock_url += '&product_url=' + encodeURIComponent(location.href);
			restock_url += '&category1_list_path='+ encodeURIComponent(location.pathname.split('/')[1]);
			restock_url += '&jan_code=' + inventory.jan_code;
			restock_url += '&register=on';

			label.children('.js-cartform-instock').addClass('hide');
			label.children('.js-cartform-outofstock').addClass('hide');
			label.children('.js-cartform-restock-info').removeClass('hide');
			if (label.children('.js-cartform-restock-info').find('.webviewButton').length == 0) {
				label.children('.js-cartform-restock-info').append('<p class="webviewButton hide"><a href="'+ restock_url +'">再入荷お知らせ</a></p>');
			}
			this._$statusSingle.find('.online span').html(this._inventoryStatusGlyph(inventory.inventory_status));
		},
		/**
		 * オプションタグを生成
		 */
		_createOptionTag: function(len){
//			if(len > 10) len = 10;

			var $options = [];
			for(var i = 1; i <= len; i++){
				$options.push('<option value="' + i + '" ' + ((i === 1) ? 'selected="selected"' : '') + '>' + i + '</option>');
			};
			this._itemsdata.qty = 1;
			this._$selectboxQty.prev().text('1');
			this._$selectboxQty.html($options.join(''));
		},
		/**
		 * ツールチップを表示
		 */
		_showSuccessTooltips: function(){ 
			/*
			var  = thisbtnOffset._$submit.offset();
			var btnWidth = this._$submit.width();
			var tooltipsHeight = this._$tooltips.outerHeight();
			var tooltipsWidth = this._$tooltips.outerWidth();
			var tooltipsTop = btnOffset.top-tooltipsHeight-10;
			var tooltipsLeft = btnOffset.left-(tooltipsWidth-btnWidth)/2;
						
			if (this._tooltipType == 'overview') {
				$wrap = $('.js-cartformWrap').has(this._$cartform);
				var wrapWidth = $wrap.outerWidth();
				var wrapHeight = $wrap.outerHeight();
				
				tooltipsWidth = wrapWidth;
				tooltipsLeft = $wrap.offset().left;
					
				if (checkDevice() == 'pc') {
					tooltipsWidth += 14;
					tooltipsLeft -= 7;
				}
				
				this._$tooltips.css({top: tooltipsTop, left: tooltipsLeft, width: tooltipsWidth});
			} else {
				this._$tooltips.css({top: tooltipsTop, left: tooltipsLeft, width: ''});
			}
			
			this._$tooltips.fadeIn(300, $.proxy(function(){
				var timer = setTimeout($.proxy(function(){
					clearTimeout(timer);
					this._hideSuccessTooltips();
				}, this), 2000);
			}, this));
			*/
			if($('.float-cart').hasClass('cart-hidden')) {
				$('.float-cart').removeClass('cart-hidden');
			}
			$('.gray-background').addClass('show');
			$('.float-cart').addClass('show');
			$('html').css('overflow-y', 'hidden');
			$('.js-float-close').unbind('click');
			this._reqDetailProduct();
			$('.js-float-close').bind('click', function(){
				cartformPrototype._hideSuccessTooltips();
			});
		},
		/**
		 * ツールチップを非表示
		 */
		_hideSuccessTooltips: function(){
			/*
			this._$tooltips.fadeOut(300, $.proxy(function(){
				this._reqDetailProduct();
			}, this));
			*/
			// this._reqDetailProduct();
			$('.float-cart').removeClass('show');
			$('.gray-background').removeClass('show');
			$('.float-cart').addClass('cart-hidden');
			$('html').css('overflow-y', '');
			var target_product = target_product || {};
			var html = html || '';
			$('.float-cart ._js_added_product .product__image img').attr('src', target_product.image_url);
			$('.float-cart ._js_added_product .product__name').html(target_product.product_name);
			$('.float-cart ._js_added_product .product__quantity .num').html(target_product.quantity);
			$('._js_cart_products').html(html);
		},
		/**
		 * セレクトボックスを無効化
		 */
		disableSelectBox: function(){
			this._$selectboxOpt.attr('disabled', 'disabled');
			this._$selectboxQty.attr('disabled', 'disabled');
		},
		/**
		 * セレクトボックスを有効化
		 */
		enableSelectBox: function(){
			this._$selectboxOpt.removeAttr('disabled');
			this._$selectboxQty.removeAttr('disabled');
		},
		/**
		 * カンマ区切りの金額を返す
		 * http://stackoverflow.com/questions/2901102/
		 * how-to-print-a-number-with-commas-as-thousands-separators-in-javascript
		 */
		_returnPriceWithComma: function(num){
			return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
		}
	};
	
	$.fn.cartform = function() {
		var instance = null;
		
		this.each(function() {
			var $this = $(this);
			var data = $this.data('cartform');
			if (!data) data = new Cartform($this);
			if (!instance) instance = data;
		}); 
		
		return instance;
	}
	
	//ラジオボタン用のprototypeを作成し、必要なメソッドをcartformPrototypeからコピー
	var radioBtnPrototype = {};
	radioBtnPrototype._setupProps = cartformPrototype._setupProps;
	radioBtnPrototype._layoutInStock = cartformPrototype._layoutInStock;
	radioBtnPrototype._layoutOutOfStock = cartformPrototype._layoutOutOfStock;
	// radioBtnPrototype._layoutOutOfStockOnline = cartformPrototype._layoutOutOfStockOnline;
	// radioBtnPrototype._layoutOutOfStockStore = cartformPrototype._layoutOutOfStockStore;
	radioBtnPrototype._inventoryStatusGlyph = cartformPrototype._inventoryStatusGlyph;
	//radioBtnPrototype._render = cartformPrototype._render;
	//radioBtnPrototype. = cartformPrototype.;

	//マルチボタン用のprototypeを作成し、必要なメソッドをcartformPrototypeからコピー
	var multiBtnPrototype = {};
	multiBtnPrototype._setupProps = cartformPrototype._setupProps;
	multiBtnPrototype._layoutInStockMulti = cartformPrototype._layoutInStockMulti;
	multiBtnPrototype._layoutOutOfStockMulti = cartformPrototype._layoutOutOfStockMulti;
	multiBtnPrototype._layoutRestockMulti = cartformPrototype._layoutRestockMulti;
	// multiBtnPrototype._layoutOutOfStockOnline = cartformPrototype._layoutOutOfStockOnline;
	// multiBtnPrototype._layoutOutOfStockStore = cartformPrototype._layoutOutOfStockStore;
	multiBtnPrototype._inventoryStatusGlyph = cartformPrototype._inventoryStatusGlyph;
	//multiBtnPrototype._render = cartformPrototype._render;
	//multiBtnPrototype. = cartformPrototype.;

	//Cartform,CartformRadioBtnにプロトタイプを設定
	Cartform.prototype = cartformPrototype;
	CartformRadioBtn.prototype = radioBtnPrototype;
	CartformMultiBtn.prototype = multiBtnPrototype;

	$(function(){
		var allJanCodes = $('*[data-jan]').map(function(i, e) {
			return {
				jan: $(e).data('jan'),
				soldout: parseInt($(e).data('soldout'), 10)
			};
		});
		
		var uJanCodes = {};
		
		for (var i = 0, l = allJanCodes.length; i != l; i++) {
			var j = allJanCodes[i];
			if (uJanCodes[j.jan] === undefined) uJanCodes[j.jan] = false;
			if (j.soldout != 2 && j.soldout != 4) uJanCodes[j.jan] = true;
		}
		
		var dummyInventories = [];
		var janCodes = [];
		
		for (j in uJanCodes) {
			if (uJanCodes[j] === true) {
				janCodes.push(j);
			} else {
				dummyInventories.push({
					jan_code: j,
					inventory_quantity: 0,
					inventory_status: 0,
					cart_limit: 0
				})
			}
		}
		if (janCodes.length === 0) {
			console.info('no jan');
			return;
		}
		InventoryCache.load(janCodes, function(err) {

			if (err) {
				if (err.type === 'AjaxError' && err.status === 'timeout') {
					Dialog.get().showErrorDialogTop('E104T001')
				} else if (err.type == 'APIError') {
					Dialog.get().showErrorDialogTop('E104A' + String(err.code))
				} else if (err.type === 'HTTPError' && typeof err.code === 'number') {
					Dialog.get().showErrorDialogTop('E104H' + String(err.code))
				} else {
					Dialog.get().showErrorDialogTop('E104E500')
				}
			}


			if (err && (err.type !== 'noJan')) {
				Dialog.get().showErrorDialog(err.type == 'APIError' ? err.code : '408');
				//2017.4.25追記 エラー時は在庫表示を"-"にする
				$('.status .online span').html(' - ');
				//商品詳細ページは .js-cartform-outofstock の非活性ボタンを表示
				//商品詳細以外のページに設置されたカートボタンはデフォルトのクラス設定のままでOK
				$(Setting.selectorCartform + ' ' + Setting.selectorCartformInstock).addClass('hide');
				return;
			}

			InventoryCache.append(dummyInventories);

			// ready イベントが無い場合は自動でCartformをinstance化
			if (!InventoryCache.onReady) {
				$(Setting.selectorCartform).each(function(){
					new Cartform($(this));
				});
			} else {
				InventoryCache.onReady();
			}
			window.dispatchEvent(new CustomEvent('cartformReady'));
		});
	});

	// カートボタンのクリックイベント取得
	function setCartClickEvent(){
		$('.js-cartform-instock-submit').click(function(){
			var index = $('.js-cartform-instock-submit').index(this);
			var category = $('body').attr('data-category');
			
			var cartForm = $(this).closest('.js-cartform');
			var dataKind = cartForm.data('kind');
			
			// ラジオボタン判定
			if(cartForm.find('.js-cartform-opt-selectbox').size() > 0) {
				if ($('.js-cartform-opt-selectbox').has('input')) {
					// ラジオボタンあり
					var label = cartForm.find('.js-cartform-opt-selectbox input:checked').attr('data-jan');
				} else {
					var label = cartForm.find('.js-cartform-opt-selectbox option:selected').attr('data-jan');
				}
			}else{
				// ラジオボタンなし
				var label = cartForm.attr('data-jan');
			}
			if(location.search.match(/(\?|&)nid=/)) {
				var params = location.search.slice(1).split("&");
				for(i=0; i<params.length; i++){
					if(params[i].match(/^nid=/)){
						label += "_" + params[i].slice(4);
					}
				}
			}
			
			var ua = window.navigator.userAgent.toLowerCase();
			if((!ua.match(/starbucksjapan/))&&(dataKind!='card')){
				trackingWrapper('send', 'event', category, 'click', label);
			}
		});
	}
	setCartClickEvent()

	window.cartform = {};
	window.cartform.Dialog = Dialog;
	window.cartform.InventoryCache = InventoryCache;
	window.cartform.CartForm = Cartform;
}($j1111, window, this.document));


// ════ https://www.starbucks.co.jp/common/js/slick.min.js ════
/*
     _ _      _       _
 ___| (_) ___| | __  (_)___
/ __| | |/ __| |/ /  | / __|
\__ \ | | (__|   < _ | \__ \
|___/_|_|\___|_|\_(_)/ |___/
                   |__/

 Version: 1.6.0
  Author: Ken Wheeler
 Website: http://kenwheeler.github.io
    Docs: http://kenwheeler.github.io/slick
    Repo: http://github.com/kenwheeler/slick
  Issues: http://github.com/kenwheeler/slick/issues

 */
!function(a){"use strict";"function"==typeof define&&define.amd?define(["jquery"],a):"undefined"!=typeof exports?module.exports=a(require("jquery")):a(jQuery)}(function(a){"use strict";var b=window.Slick||{};b=function(){function c(c,d){var f,e=this;e.defaults={accessibility:!0,adaptiveHeight:!1,appendArrows:a(c),appendDots:a(c),arrows:!0,asNavFor:null,prevArrow:'<button type="button" data-role="none" class="slick-prev" aria-label="Previous" tabindex="0" role="button">Previous</button>',nextArrow:'<button type="button" data-role="none" class="slick-next" aria-label="Next" tabindex="0" role="button">Next</button>',autoplay:!1,autoplaySpeed:3e3,centerMode:!1,centerPadding:"50px",cssEase:"ease",customPaging:function(b,c){return a('<button type="button" data-role="none" role="button" tabindex="0" />').text(c+1)},dots:!1,dotsClass:"slick-dots",draggable:!0,easing:"linear",edgeFriction:.35,fade:!1,focusOnSelect:!1,infinite:!0,initialSlide:0,lazyLoad:"ondemand",mobileFirst:!1,pauseOnHover:!0,pauseOnFocus:!0,pauseOnDotsHover:!1,respondTo:"window",responsive:null,rows:1,rtl:!1,slide:"",slidesPerRow:1,slidesToShow:1,slidesToScroll:1,speed:500,swipe:!0,swipeToSlide:!1,touchMove:!0,touchThreshold:5,useCSS:!0,useTransform:!0,variableWidth:!1,vertical:!1,verticalSwiping:!1,waitForAnimate:!0,zIndex:1e3},e.initials={animating:!1,dragging:!1,autoPlayTimer:null,currentDirection:0,currentLeft:null,currentSlide:0,direction:1,$dots:null,listWidth:null,listHeight:null,loadIndex:0,$nextArrow:null,$prevArrow:null,slideCount:null,slideWidth:null,$slideTrack:null,$slides:null,sliding:!1,slideOffset:0,swipeLeft:null,$list:null,touchObject:{},transformsEnabled:!1,unslicked:!1},a.extend(e,e.initials),e.activeBreakpoint=null,e.animType=null,e.animProp=null,e.breakpoints=[],e.breakpointSettings=[],e.cssTransitions=!1,e.focussed=!1,e.interrupted=!1,e.hidden="hidden",e.paused=!0,e.positionProp=null,e.respondTo=null,e.rowCount=1,e.shouldClick=!0,e.$slider=a(c),e.$slidesCache=null,e.transformType=null,e.transitionType=null,e.visibilityChange="visibilitychange",e.windowWidth=0,e.windowTimer=null,f=a(c).data("slick")||{},e.options=a.extend({},e.defaults,d,f),e.currentSlide=e.options.initialSlide,e.originalSettings=e.options,"undefined"!=typeof document.mozHidden?(e.hidden="mozHidden",e.visibilityChange="mozvisibilitychange"):"undefined"!=typeof document.webkitHidden&&(e.hidden="webkitHidden",e.visibilityChange="webkitvisibilitychange"),e.autoPlay=a.proxy(e.autoPlay,e),e.autoPlayClear=a.proxy(e.autoPlayClear,e),e.autoPlayIterator=a.proxy(e.autoPlayIterator,e),e.changeSlide=a.proxy(e.changeSlide,e),e.clickHandler=a.proxy(e.clickHandler,e),e.selectHandler=a.proxy(e.selectHandler,e),e.setPosition=a.proxy(e.setPosition,e),e.swipeHandler=a.proxy(e.swipeHandler,e),e.dragHandler=a.proxy(e.dragHandler,e),e.keyHandler=a.proxy(e.keyHandler,e),e.instanceUid=b++,e.htmlExpr=/^(?:\s*(<[\w\W]+>)[^>]*)$/,e.registerBreakpoints(),e.init(!0)}var b=0;return c}(),b.prototype.activateADA=function(){var a=this;a.$slideTrack.find(".slick-active").attr({"aria-hidden":"false"}).find("a, input, button, select").attr({tabindex:"0"})},b.prototype.addSlide=b.prototype.slickAdd=function(b,c,d){var e=this;if("boolean"==typeof c)d=c,c=null;else if(0>c||c>=e.slideCount)return!1;e.unload(),"number"==typeof c?0===c&&0===e.$slides.length?a(b).appendTo(e.$slideTrack):d?a(b).insertBefore(e.$slides.eq(c)):a(b).insertAfter(e.$slides.eq(c)):d===!0?a(b).prependTo(e.$slideTrack):a(b).appendTo(e.$slideTrack),e.$slides=e.$slideTrack.children(this.options.slide),e.$slideTrack.children(this.options.slide).detach(),e.$slideTrack.append(e.$slides),e.$slides.each(function(b,c){a(c).attr("data-slick-index",b)}),e.$slidesCache=e.$slides,e.reinit()},b.prototype.animateHeight=function(){var a=this;if(1===a.options.slidesToShow&&a.options.adaptiveHeight===!0&&a.options.vertical===!1){var b=a.$slides.eq(a.currentSlide).outerHeight(!0);a.$list.animate({height:b},a.options.speed)}},b.prototype.animateSlide=function(b,c){var d={},e=this;e.animateHeight(),e.options.rtl===!0&&e.options.vertical===!1&&(b=-b),e.transformsEnabled===!1?e.options.vertical===!1?e.$slideTrack.animate({left:b},e.options.speed,e.options.easing,c):e.$slideTrack.animate({top:b},e.options.speed,e.options.easing,c):e.cssTransitions===!1?(e.options.rtl===!0&&(e.currentLeft=-e.currentLeft),a({animStart:e.currentLeft}).animate({animStart:b},{duration:e.options.speed,easing:e.options.easing,step:function(a){a=Math.ceil(a),e.options.vertical===!1?(d[e.animType]="translate("+a+"px, 0px)",e.$slideTrack.css(d)):(d[e.animType]="translate(0px,"+a+"px)",e.$slideTrack.css(d))},complete:function(){c&&c.call()}})):(e.applyTransition(),b=Math.ceil(b),e.options.vertical===!1?d[e.animType]="translate3d("+b+"px, 0px, 0px)":d[e.animType]="translate3d(0px,"+b+"px, 0px)",e.$slideTrack.css(d),c&&setTimeout(function(){e.disableTransition(),c.call()},e.options.speed))},b.prototype.getNavTarget=function(){var b=this,c=b.options.asNavFor;return c&&null!==c&&(c=a(c).not(b.$slider)),c},b.prototype.asNavFor=function(b){var c=this,d=c.getNavTarget();null!==d&&"object"==typeof d&&d.each(function(){var c=a(this).slick("getSlick");c.unslicked||c.slideHandler(b,!0)})},b.prototype.applyTransition=function(a){var b=this,c={};b.options.fade===!1?c[b.transitionType]=b.transformType+" "+b.options.speed+"ms "+b.options.cssEase:c[b.transitionType]="opacity "+b.options.speed+"ms "+b.options.cssEase,b.options.fade===!1?b.$slideTrack.css(c):b.$slides.eq(a).css(c)},b.prototype.autoPlay=function(){var a=this;a.autoPlayClear(),a.slideCount>a.options.slidesToShow&&(a.autoPlayTimer=setInterval(a.autoPlayIterator,a.options.autoplaySpeed))},b.prototype.autoPlayClear=function(){var a=this;a.autoPlayTimer&&clearInterval(a.autoPlayTimer)},b.prototype.autoPlayIterator=function(){var a=this,b=a.currentSlide+a.options.slidesToScroll;a.paused||a.interrupted||a.focussed||(a.options.infinite===!1&&(1===a.direction&&a.currentSlide+1===a.slideCount-1?a.direction=0:0===a.direction&&(b=a.currentSlide-a.options.slidesToScroll,a.currentSlide-1===0&&(a.direction=1))),a.slideHandler(b))},b.prototype.buildArrows=function(){var b=this;b.options.arrows===!0&&(b.$prevArrow=a(b.options.prevArrow).addClass("slick-arrow"),b.$nextArrow=a(b.options.nextArrow).addClass("slick-arrow"),b.slideCount>b.options.slidesToShow?(b.$prevArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"),b.$nextArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"),b.htmlExpr.test(b.options.prevArrow)&&b.$prevArrow.prependTo(b.options.appendArrows),b.htmlExpr.test(b.options.nextArrow)&&b.$nextArrow.appendTo(b.options.appendArrows),b.options.infinite!==!0&&b.$prevArrow.addClass("slick-disabled").attr("aria-disabled","true")):b.$prevArrow.add(b.$nextArrow).addClass("slick-hidden").attr({"aria-disabled":"true",tabindex:"-1"}))},b.prototype.buildDots=function(){var c,d,b=this;if(b.options.dots===!0&&b.slideCount>b.options.slidesToShow){for(b.$slider.addClass("slick-dotted"),d=a("<ul />").addClass(b.options.dotsClass),c=0;c<=b.getDotCount();c+=1)d.append(a("<li />").append(b.options.customPaging.call(this,b,c)));b.$dots=d.appendTo(b.options.appendDots),b.$dots.find("li").first().addClass("slick-active").attr("aria-hidden","false")}},b.prototype.buildOut=function(){var b=this;b.$slides=b.$slider.children(b.options.slide+":not(.slick-cloned)").addClass("slick-slide"),b.slideCount=b.$slides.length,b.$slides.each(function(b,c){a(c).attr("data-slick-index",b).data("originalStyling",a(c).attr("style")||"")}),b.$slider.addClass("slick-slider"),b.$slideTrack=0===b.slideCount?a('<div class="slick-track"/>').appendTo(b.$slider):b.$slides.wrapAll('<div class="slick-track"/>').parent(),b.$list=b.$slideTrack.wrap('<div aria-live="polite" class="slick-list"/>').parent(),b.$slideTrack.css("opacity",0),(b.options.centerMode===!0||b.options.swipeToSlide===!0)&&(b.options.slidesToScroll=1),a("img[data-lazy]",b.$slider).not("[src]").addClass("slick-loading"),b.setupInfinite(),b.buildArrows(),b.buildDots(),b.updateDots(),b.setSlideClasses("number"==typeof b.currentSlide?b.currentSlide:0),b.options.draggable===!0&&b.$list.addClass("draggable")},b.prototype.buildRows=function(){var b,c,d,e,f,g,h,a=this;if(e=document.createDocumentFragment(),g=a.$slider.children(),a.options.rows>1){for(h=a.options.slidesPerRow*a.options.rows,f=Math.ceil(g.length/h),b=0;f>b;b++){var i=document.createElement("div");for(c=0;c<a.options.rows;c++){var j=document.createElement("div");for(d=0;d<a.options.slidesPerRow;d++){var k=b*h+(c*a.options.slidesPerRow+d);g.get(k)&&j.appendChild(g.get(k))}i.appendChild(j)}e.appendChild(i)}a.$slider.empty().append(e),a.$slider.children().children().children().css({width:100/a.options.slidesPerRow+"%",display:"inline-block"})}},b.prototype.checkResponsive=function(b,c){var e,f,g,d=this,h=!1,i=d.$slider.width(),j=window.innerWidth||a(window).width();if("window"===d.respondTo?g=j:"slider"===d.respondTo?g=i:"min"===d.respondTo&&(g=Math.min(j,i)),d.options.responsive&&d.options.responsive.length&&null!==d.options.responsive){f=null;for(e in d.breakpoints)d.breakpoints.hasOwnProperty(e)&&(d.originalSettings.mobileFirst===!1?g<d.breakpoints[e]&&(f=d.breakpoints[e]):g>d.breakpoints[e]&&(f=d.breakpoints[e]));null!==f?null!==d.activeBreakpoint?(f!==d.activeBreakpoint||c)&&(d.activeBreakpoint=f,"unslick"===d.breakpointSettings[f]?d.unslick(f):(d.options=a.extend({},d.originalSettings,d.breakpointSettings[f]),b===!0&&(d.currentSlide=d.options.initialSlide),d.refresh(b)),h=f):(d.activeBreakpoint=f,"unslick"===d.breakpointSettings[f]?d.unslick(f):(d.options=a.extend({},d.originalSettings,d.breakpointSettings[f]),b===!0&&(d.currentSlide=d.options.initialSlide),d.refresh(b)),h=f):null!==d.activeBreakpoint&&(d.activeBreakpoint=null,d.options=d.originalSettings,b===!0&&(d.currentSlide=d.options.initialSlide),d.refresh(b),h=f),b||h===!1||d.$slider.trigger("breakpoint",[d,h])}},b.prototype.changeSlide=function(b,c){var f,g,h,d=this,e=a(b.currentTarget);switch(e.is("a")&&b.preventDefault(),e.is("li")||(e=e.closest("li")),h=d.slideCount%d.options.slidesToScroll!==0,f=h?0:(d.slideCount-d.currentSlide)%d.options.slidesToScroll,b.data.message){case"previous":g=0===f?d.options.slidesToScroll:d.options.slidesToShow-f,d.slideCount>d.options.slidesToShow&&d.slideHandler(d.currentSlide-g,!1,c);break;case"next":g=0===f?d.options.slidesToScroll:f,d.slideCount>d.options.slidesToShow&&d.slideHandler(d.currentSlide+g,!1,c);break;case"index":var i=0===b.data.index?0:b.data.index||e.index()*d.options.slidesToScroll;d.slideHandler(d.checkNavigable(i),!1,c),e.children().trigger("focus");break;default:return}},b.prototype.checkNavigable=function(a){var c,d,b=this;if(c=b.getNavigableIndexes(),d=0,a>c[c.length-1])a=c[c.length-1];else for(var e in c){if(a<c[e]){a=d;break}d=c[e]}return a},b.prototype.cleanUpEvents=function(){var b=this;b.options.dots&&null!==b.$dots&&a("li",b.$dots).off("click.slick",b.changeSlide).off("mouseenter.slick",a.proxy(b.interrupt,b,!0)).off("mouseleave.slick",a.proxy(b.interrupt,b,!1)),b.$slider.off("focus.slick blur.slick"),b.options.arrows===!0&&b.slideCount>b.options.slidesToShow&&(b.$prevArrow&&b.$prevArrow.off("click.slick",b.changeSlide),b.$nextArrow&&b.$nextArrow.off("click.slick",b.changeSlide)),b.$list.off("touchstart.slick mousedown.slick",b.swipeHandler),b.$list.off("touchmove.slick mousemove.slick",b.swipeHandler),b.$list.off("touchend.slick mouseup.slick",b.swipeHandler),b.$list.off("touchcancel.slick mouseleave.slick",b.swipeHandler),b.$list.off("click.slick",b.clickHandler),a(document).off(b.visibilityChange,b.visibility),b.cleanUpSlideEvents(),b.options.accessibility===!0&&b.$list.off("keydown.slick",b.keyHandler),b.options.focusOnSelect===!0&&a(b.$slideTrack).children().off("click.slick",b.selectHandler),a(window).off("orientationchange.slick.slick-"+b.instanceUid,b.orientationChange),a(window).off("resize.slick.slick-"+b.instanceUid,b.resize),a("[draggable!=true]",b.$slideTrack).off("dragstart",b.preventDefault),a(window).off("load.slick.slick-"+b.instanceUid,b.setPosition),a(document).off("ready.slick.slick-"+b.instanceUid,b.setPosition)},b.prototype.cleanUpSlideEvents=function(){var b=this;b.$list.off("mouseenter.slick",a.proxy(b.interrupt,b,!0)),b.$list.off("mouseleave.slick",a.proxy(b.interrupt,b,!1))},b.prototype.cleanUpRows=function(){var b,a=this;a.options.rows>1&&(b=a.$slides.children().children(),b.removeAttr("style"),a.$slider.empty().append(b))},b.prototype.clickHandler=function(a){var b=this;b.shouldClick===!1&&(a.stopImmediatePropagation(),a.stopPropagation(),a.preventDefault())},b.prototype.destroy=function(b){var c=this;c.autoPlayClear(),c.touchObject={},c.cleanUpEvents(),a(".slick-cloned",c.$slider).detach(),c.$dots&&c.$dots.remove(),c.$prevArrow&&c.$prevArrow.length&&(c.$prevArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display",""),c.htmlExpr.test(c.options.prevArrow)&&c.$prevArrow.remove()),c.$nextArrow&&c.$nextArrow.length&&(c.$nextArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display",""),c.htmlExpr.test(c.options.nextArrow)&&c.$nextArrow.remove()),c.$slides&&(c.$slides.removeClass("slick-slide slick-active slick-center slick-visible slick-current").removeAttr("aria-hidden").removeAttr("data-slick-index").each(function(){a(this).attr("style",a(this).data("originalStyling"))}),c.$slideTrack.children(this.options.slide).detach(),c.$slideTrack.detach(),c.$list.detach(),c.$slider.append(c.$slides)),c.cleanUpRows(),c.$slider.removeClass("slick-slider"),c.$slider.removeClass("slick-initialized"),c.$slider.removeClass("slick-dotted"),c.unslicked=!0,b||c.$slider.trigger("destroy",[c])},b.prototype.disableTransition=function(a){var b=this,c={};c[b.transitionType]="",b.options.fade===!1?b.$slideTrack.css(c):b.$slides.eq(a).css(c)},b.prototype.fadeSlide=function(a,b){var c=this;c.cssTransitions===!1?(c.$slides.eq(a).css({zIndex:c.options.zIndex}),c.$slides.eq(a).animate({opacity:1},c.options.speed,c.options.easing,b)):(c.applyTransition(a),c.$slides.eq(a).css({opacity:1,zIndex:c.options.zIndex}),b&&setTimeout(function(){c.disableTransition(a),b.call()},c.options.speed))},b.prototype.fadeSlideOut=function(a){var b=this;b.cssTransitions===!1?b.$slides.eq(a).animate({opacity:0,zIndex:b.options.zIndex-2},b.options.speed,b.options.easing):(b.applyTransition(a),b.$slides.eq(a).css({opacity:0,zIndex:b.options.zIndex-2}))},b.prototype.filterSlides=b.prototype.slickFilter=function(a){var b=this;null!==a&&(b.$slidesCache=b.$slides,b.unload(),b.$slideTrack.children(this.options.slide).detach(),b.$slidesCache.filter(a).appendTo(b.$slideTrack),b.reinit())},b.prototype.focusHandler=function(){var b=this;b.$slider.off("focus.slick blur.slick").on("focus.slick blur.slick","*:not(.slick-arrow)",function(c){c.stopImmediatePropagation();var d=a(this);setTimeout(function(){b.options.pauseOnFocus&&(b.focussed=d.is(":focus"),b.autoPlay())},0)})},b.prototype.getCurrent=b.prototype.slickCurrentSlide=function(){var a=this;return a.currentSlide},b.prototype.getDotCount=function(){var a=this,b=0,c=0,d=0;if(a.options.infinite===!0)for(;b<a.slideCount;)++d,b=c+a.options.slidesToScroll,c+=a.options.slidesToScroll<=a.options.slidesToShow?a.options.slidesToScroll:a.options.slidesToShow;else if(a.options.centerMode===!0)d=a.slideCount;else if(a.options.asNavFor)for(;b<a.slideCount;)++d,b=c+a.options.slidesToScroll,c+=a.options.slidesToScroll<=a.options.slidesToShow?a.options.slidesToScroll:a.options.slidesToShow;else d=1+Math.ceil((a.slideCount-a.options.slidesToShow)/a.options.slidesToScroll);return d-1},b.prototype.getLeft=function(a){var c,d,f,b=this,e=0;return b.slideOffset=0,d=b.$slides.first().outerHeight(!0),b.options.infinite===!0?(b.slideCount>b.options.slidesToShow&&(b.slideOffset=b.slideWidth*b.options.slidesToShow*-1,e=d*b.options.slidesToShow*-1),b.slideCount%b.options.slidesToScroll!==0&&a+b.options.slidesToScroll>b.slideCount&&b.slideCount>b.options.slidesToShow&&(a>b.slideCount?(b.slideOffset=(b.options.slidesToShow-(a-b.slideCount))*b.slideWidth*-1,e=(b.options.slidesToShow-(a-b.slideCount))*d*-1):(b.slideOffset=b.slideCount%b.options.slidesToScroll*b.slideWidth*-1,e=b.slideCount%b.options.slidesToScroll*d*-1))):a+b.options.slidesToShow>b.slideCount&&(b.slideOffset=(a+b.options.slidesToShow-b.slideCount)*b.slideWidth,e=(a+b.options.slidesToShow-b.slideCount)*d),b.slideCount<=b.options.slidesToShow&&(b.slideOffset=0,e=0),b.options.centerMode===!0&&b.options.infinite===!0?b.slideOffset+=b.slideWidth*Math.floor(b.options.slidesToShow/2)-b.slideWidth:b.options.centerMode===!0&&(b.slideOffset=0,b.slideOffset+=b.slideWidth*Math.floor(b.options.slidesToShow/2)),c=b.options.vertical===!1?a*b.slideWidth*-1+b.slideOffset:a*d*-1+e,b.options.variableWidth===!0&&(f=b.slideCount<=b.options.slidesToShow||b.options.infinite===!1?b.$slideTrack.children(".slick-slide").eq(a):b.$slideTrack.children(".slick-slide").eq(a+b.options.slidesToShow),c=b.options.rtl===!0?f[0]?-1*(b.$slideTrack.width()-f[0].offsetLeft-f.width()):0:f[0]?-1*f[0].offsetLeft:0,b.options.centerMode===!0&&(f=b.slideCount<=b.options.slidesToShow||b.options.infinite===!1?b.$slideTrack.children(".slick-slide").eq(a):b.$slideTrack.children(".slick-slide").eq(a+b.options.slidesToShow+1),c=b.options.rtl===!0?f[0]?-1*(b.$slideTrack.width()-f[0].offsetLeft-f.width()):0:f[0]?-1*f[0].offsetLeft:0,c+=(b.$list.width()-f.outerWidth())/2)),c},b.prototype.getOption=b.prototype.slickGetOption=function(a){var b=this;return b.options[a]},b.prototype.getNavigableIndexes=function(){var e,a=this,b=0,c=0,d=[];for(a.options.infinite===!1?e=a.slideCount:(b=-1*a.options.slidesToScroll,c=-1*a.options.slidesToScroll,e=2*a.slideCount);e>b;)d.push(b),b=c+a.options.slidesToScroll,c+=a.options.slidesToScroll<=a.options.slidesToShow?a.options.slidesToScroll:a.options.slidesToShow;return d},b.prototype.getSlick=function(){return this},b.prototype.getSlideCount=function(){var c,d,e,b=this;return e=b.options.centerMode===!0?b.slideWidth*Math.floor(b.options.slidesToShow/2):0,b.options.swipeToSlide===!0?(b.$slideTrack.find(".slick-slide").each(function(c,f){return f.offsetLeft-e+a(f).outerWidth()/2>-1*b.swipeLeft?(d=f,!1):void 0}),c=Math.abs(a(d).attr("data-slick-index")-b.currentSlide)||1):b.options.slidesToScroll},b.prototype.goTo=b.prototype.slickGoTo=function(a,b){var c=this;c.changeSlide({data:{message:"index",index:parseInt(a)}},b)},b.prototype.init=function(b){var c=this;a(c.$slider).hasClass("slick-initialized")||(a(c.$slider).addClass("slick-initialized"),c.buildRows(),c.buildOut(),c.setProps(),c.startLoad(),c.loadSlider(),c.initializeEvents(),c.updateArrows(),c.updateDots(),c.checkResponsive(!0),c.focusHandler()),b&&c.$slider.trigger("init",[c]),c.options.accessibility===!0&&c.initADA(),c.options.autoplay&&(c.paused=!1,c.autoPlay())},b.prototype.initADA=function(){var b=this;b.$slides.add(b.$slideTrack.find(".slick-cloned")).attr({"aria-hidden":"true",tabindex:"-1"}).find("a, input, button, select").attr({tabindex:"-1"}),b.$slideTrack.attr("role","listbox"),b.$slides.not(b.$slideTrack.find(".slick-cloned")).each(function(c){a(this).attr({role:"option","aria-describedby":"slick-slide"+b.instanceUid+c})}),null!==b.$dots&&b.$dots.attr("role","tablist").find("li").each(function(c){a(this).attr({role:"presentation","aria-selected":"false","aria-controls":"navigation"+b.instanceUid+c,id:"slick-slide"+b.instanceUid+c})}).first().attr("aria-selected","true").end().find("button").attr("role","button").end().closest("div").attr("role","toolbar"),b.activateADA()},b.prototype.initArrowEvents=function(){var a=this;a.options.arrows===!0&&a.slideCount>a.options.slidesToShow&&(a.$prevArrow.off("click.slick").on("click.slick",{message:"previous"},a.changeSlide),a.$nextArrow.off("click.slick").on("click.slick",{message:"next"},a.changeSlide))},b.prototype.initDotEvents=function(){var b=this;b.options.dots===!0&&b.slideCount>b.options.slidesToShow&&a("li",b.$dots).on("click.slick",{message:"index"},b.changeSlide),b.options.dots===!0&&b.options.pauseOnDotsHover===!0&&a("li",b.$dots).on("mouseenter.slick",a.proxy(b.interrupt,b,!0)).on("mouseleave.slick",a.proxy(b.interrupt,b,!1))},b.prototype.initSlideEvents=function(){var b=this;b.options.pauseOnHover&&(b.$list.on("mouseenter.slick",a.proxy(b.interrupt,b,!0)),b.$list.on("mouseleave.slick",a.proxy(b.interrupt,b,!1)))},b.prototype.initializeEvents=function(){var b=this;b.initArrowEvents(),b.initDotEvents(),b.initSlideEvents(),b.$list.on("touchstart.slick mousedown.slick",{action:"start"},b.swipeHandler),b.$list.on("touchmove.slick mousemove.slick",{action:"move"},b.swipeHandler),b.$list.on("touchend.slick mouseup.slick",{action:"end"},b.swipeHandler),b.$list.on("touchcancel.slick mouseleave.slick",{action:"end"},b.swipeHandler),b.$list.on("click.slick",b.clickHandler),a(document).on(b.visibilityChange,a.proxy(b.visibility,b)),b.options.accessibility===!0&&b.$list.on("keydown.slick",b.keyHandler),b.options.focusOnSelect===!0&&a(b.$slideTrack).children().on("click.slick",b.selectHandler),a(window).on("orientationchange.slick.slick-"+b.instanceUid,a.proxy(b.orientationChange,b)),a(window).on("resize.slick.slick-"+b.instanceUid,a.proxy(b.resize,b)),a("[draggable!=true]",b.$slideTrack).on("dragstart",b.preventDefault),a(window).on("load.slick.slick-"+b.instanceUid,b.setPosition),a(document).on("ready.slick.slick-"+b.instanceUid,b.setPosition)},b.prototype.initUI=function(){var a=this;a.options.arrows===!0&&a.slideCount>a.options.slidesToShow&&(a.$prevArrow.show(),a.$nextArrow.show()),a.options.dots===!0&&a.slideCount>a.options.slidesToShow&&a.$dots.show()},b.prototype.keyHandler=function(a){var b=this;a.target.tagName.match("TEXTAREA|INPUT|SELECT")||(37===a.keyCode&&b.options.accessibility===!0?b.changeSlide({data:{message:b.options.rtl===!0?"next":"previous"}}):39===a.keyCode&&b.options.accessibility===!0&&b.changeSlide({data:{message:b.options.rtl===!0?"previous":"next"}}))},b.prototype.lazyLoad=function(){function g(c){a("img[data-lazy]",c).each(function(){var c=a(this),d=a(this).attr("data-lazy"),e=document.createElement("img");e.onload=function(){c.animate({opacity:0},100,function(){c.attr("src",d).animate({opacity:1},200,function(){c.removeAttr("data-lazy").removeClass("slick-loading")}),b.$slider.trigger("lazyLoaded",[b,c,d])})},e.onerror=function(){c.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"),b.$slider.trigger("lazyLoadError",[b,c,d])},e.src=d})}var c,d,e,f,b=this;b.options.centerMode===!0?b.options.infinite===!0?(e=b.currentSlide+(b.options.slidesToShow/2+1),f=e+b.options.slidesToShow+2):(e=Math.max(0,b.currentSlide-(b.options.slidesToShow/2+1)),f=2+(b.options.slidesToShow/2+1)+b.currentSlide):(e=b.options.infinite?b.options.slidesToShow+b.currentSlide:b.currentSlide,f=Math.ceil(e+b.options.slidesToShow),b.options.fade===!0&&(e>0&&e--,f<=b.slideCount&&f++)),c=b.$slider.find(".slick-slide").slice(e,f),g(c),b.slideCount<=b.options.slidesToShow?(d=b.$slider.find(".slick-slide"),g(d)):b.currentSlide>=b.slideCount-b.options.slidesToShow?(d=b.$slider.find(".slick-cloned").slice(0,b.options.slidesToShow),g(d)):0===b.currentSlide&&(d=b.$slider.find(".slick-cloned").slice(-1*b.options.slidesToShow),g(d))},b.prototype.loadSlider=function(){var a=this;a.setPosition(),a.$slideTrack.css({opacity:1}),a.$slider.removeClass("slick-loading"),a.initUI(),"progressive"===a.options.lazyLoad&&a.progressiveLazyLoad()},b.prototype.next=b.prototype.slickNext=function(){var a=this;a.changeSlide({data:{message:"next"}})},b.prototype.orientationChange=function(){var a=this;a.checkResponsive(),a.setPosition()},b.prototype.pause=b.prototype.slickPause=function(){var a=this;a.autoPlayClear(),a.paused=!0},b.prototype.play=b.prototype.slickPlay=function(){var a=this;a.autoPlay(),a.options.autoplay=!0,a.paused=!1,a.focussed=!1,a.interrupted=!1},b.prototype.postSlide=function(a){var b=this;b.unslicked||(b.$slider.trigger("afterChange",[b,a]),b.animating=!1,b.setPosition(),b.swipeLeft=null,b.options.autoplay&&b.autoPlay(),b.options.accessibility===!0&&b.initADA())},b.prototype.prev=b.prototype.slickPrev=function(){var a=this;a.changeSlide({data:{message:"previous"}})},b.prototype.preventDefault=function(a){a.preventDefault()},b.prototype.progressiveLazyLoad=function(b){b=b||1;var e,f,g,c=this,d=a("img[data-lazy]",c.$slider);d.length?(e=d.first(),f=e.attr("data-lazy"),g=document.createElement("img"),g.onload=function(){e.attr("src",f).removeAttr("data-lazy").removeClass("slick-loading"),c.options.adaptiveHeight===!0&&c.setPosition(),c.$slider.trigger("lazyLoaded",[c,e,f]),c.progressiveLazyLoad()},g.onerror=function(){3>b?setTimeout(function(){c.progressiveLazyLoad(b+1)},500):(e.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"),c.$slider.trigger("lazyLoadError",[c,e,f]),c.progressiveLazyLoad())},g.src=f):c.$slider.trigger("allImagesLoaded",[c])},b.prototype.refresh=function(b){var d,e,c=this;e=c.slideCount-c.options.slidesToShow,!c.options.infinite&&c.currentSlide>e&&(c.currentSlide=e),c.slideCount<=c.options.slidesToShow&&(c.currentSlide=0),d=c.currentSlide,c.destroy(!0),a.extend(c,c.initials,{currentSlide:d}),c.init(),b||c.changeSlide({data:{message:"index",index:d}},!1)},b.prototype.registerBreakpoints=function(){var c,d,e,b=this,f=b.options.responsive||null;if("array"===a.type(f)&&f.length){b.respondTo=b.options.respondTo||"window";for(c in f)if(e=b.breakpoints.length-1,d=f[c].breakpoint,f.hasOwnProperty(c)){for(;e>=0;)b.breakpoints[e]&&b.breakpoints[e]===d&&b.breakpoints.splice(e,1),e--;b.breakpoints.push(d),b.breakpointSettings[d]=f[c].settings}b.breakpoints.sort(function(a,c){return b.options.mobileFirst?a-c:c-a})}},b.prototype.reinit=function(){var b=this;b.$slides=b.$slideTrack.children(b.options.slide).addClass("slick-slide"),b.slideCount=b.$slides.length,b.currentSlide>=b.slideCount&&0!==b.currentSlide&&(b.currentSlide=b.currentSlide-b.options.slidesToScroll),b.slideCount<=b.options.slidesToShow&&(b.currentSlide=0),b.registerBreakpoints(),b.setProps(),b.setupInfinite(),b.buildArrows(),b.updateArrows(),b.initArrowEvents(),b.buildDots(),b.updateDots(),b.initDotEvents(),b.cleanUpSlideEvents(),b.initSlideEvents(),b.checkResponsive(!1,!0),b.options.focusOnSelect===!0&&a(b.$slideTrack).children().on("click.slick",b.selectHandler),b.setSlideClasses("number"==typeof b.currentSlide?b.currentSlide:0),b.setPosition(),b.focusHandler(),b.paused=!b.options.autoplay,b.autoPlay(),b.$slider.trigger("reInit",[b])},b.prototype.resize=function(){var b=this;a(window).width()!==b.windowWidth&&(clearTimeout(b.windowDelay),b.windowDelay=window.setTimeout(function(){b.windowWidth=a(window).width(),b.checkResponsive(),b.unslicked||b.setPosition()},50))},b.prototype.removeSlide=b.prototype.slickRemove=function(a,b,c){var d=this;return"boolean"==typeof a?(b=a,a=b===!0?0:d.slideCount-1):a=b===!0?--a:a,d.slideCount<1||0>a||a>d.slideCount-1?!1:(d.unload(),c===!0?d.$slideTrack.children().remove():d.$slideTrack.children(this.options.slide).eq(a).remove(),d.$slides=d.$slideTrack.children(this.options.slide),d.$slideTrack.children(this.options.slide).detach(),d.$slideTrack.append(d.$slides),d.$slidesCache=d.$slides,void d.reinit())},b.prototype.setCSS=function(a){var d,e,b=this,c={};b.options.rtl===!0&&(a=-a),d="left"==b.positionProp?Math.ceil(a)+"px":"0px",e="top"==b.positionProp?Math.ceil(a)+"px":"0px",c[b.positionProp]=a,b.transformsEnabled===!1?b.$slideTrack.css(c):(c={},b.cssTransitions===!1?(c[b.animType]="translate("+d+", "+e+")",b.$slideTrack.css(c)):(c[b.animType]="translate3d("+d+", "+e+", 0px)",b.$slideTrack.css(c)))},b.prototype.setDimensions=function(){var a=this;a.options.vertical===!1?a.options.centerMode===!0&&a.$list.css({padding:"0px "+a.options.centerPadding}):(a.$list.height(a.$slides.first().outerHeight(!0)*a.options.slidesToShow),a.options.centerMode===!0&&a.$list.css({padding:a.options.centerPadding+" 0px"})),a.listWidth=a.$list.width(),a.listHeight=a.$list.height(),a.options.vertical===!1&&a.options.variableWidth===!1?(a.slideWidth=Math.ceil(a.listWidth/a.options.slidesToShow),a.$slideTrack.width(Math.ceil(a.slideWidth*a.$slideTrack.children(".slick-slide").length))):a.options.variableWidth===!0?a.$slideTrack.width(5e3*a.slideCount):(a.slideWidth=Math.ceil(a.listWidth),a.$slideTrack.height(Math.ceil(a.$slides.first().outerHeight(!0)*a.$slideTrack.children(".slick-slide").length)));var b=a.$slides.first().outerWidth(!0)-a.$slides.first().width();a.options.variableWidth===!1&&a.$slideTrack.children(".slick-slide").width(a.slideWidth-b)},b.prototype.setFade=function(){var c,b=this;b.$slides.each(function(d,e){c=b.slideWidth*d*-1,b.options.rtl===!0?a(e).css({position:"relative",right:c,top:0,zIndex:b.options.zIndex-2,opacity:0}):a(e).css({position:"relative",left:c,top:0,zIndex:b.options.zIndex-2,opacity:0})}),b.$slides.eq(b.currentSlide).css({zIndex:b.options.zIndex-1,opacity:1})},b.prototype.setHeight=function(){var a=this;if(1===a.options.slidesToShow&&a.options.adaptiveHeight===!0&&a.options.vertical===!1){var b=a.$slides.eq(a.currentSlide).outerHeight(!0);a.$list.css("height",b)}},b.prototype.setOption=b.prototype.slickSetOption=function(){var c,d,e,f,h,b=this,g=!1;if("object"===a.type(arguments[0])?(e=arguments[0],g=arguments[1],h="multiple"):"string"===a.type(arguments[0])&&(e=arguments[0],f=arguments[1],g=arguments[2],"responsive"===arguments[0]&&"array"===a.type(arguments[1])?h="responsive":"undefined"!=typeof arguments[1]&&(h="single")),"single"===h)b.options[e]=f;else if("multiple"===h)a.each(e,function(a,c){b.options[a]=c});else if("responsive"===h)for(d in f)if("array"!==a.type(b.options.responsive))b.options.responsive=[f[d]];else{for(c=b.options.responsive.length-1;c>=0;)b.options.responsive[c].breakpoint===f[d].breakpoint&&b.options.responsive.splice(c,1),c--;b.options.responsive.push(f[d])}g&&(b.unload(),b.reinit())},b.prototype.setPosition=function(){var a=this;a.setDimensions(),a.setHeight(),a.options.fade===!1?a.setCSS(a.getLeft(a.currentSlide)):a.setFade(),a.$slider.trigger("setPosition",[a])},b.prototype.setProps=function(){var a=this,b=document.body.style;a.positionProp=a.options.vertical===!0?"top":"left","top"===a.positionProp?a.$slider.addClass("slick-vertical"):a.$slider.removeClass("slick-vertical"),(void 0!==b.WebkitTransition||void 0!==b.MozTransition||void 0!==b.msTransition)&&a.options.useCSS===!0&&(a.cssTransitions=!0),a.options.fade&&("number"==typeof a.options.zIndex?a.options.zIndex<3&&(a.options.zIndex=3):a.options.zIndex=a.defaults.zIndex),void 0!==b.OTransform&&(a.animType="OTransform",a.transformType="-o-transform",a.transitionType="OTransition",void 0===b.perspectiveProperty&&void 0===b.webkitPerspective&&(a.animType=!1)),void 0!==b.MozTransform&&(a.animType="MozTransform",a.transformType="-moz-transform",a.transitionType="MozTransition",void 0===b.perspectiveProperty&&void 0===b.MozPerspective&&(a.animType=!1)),void 0!==b.webkitTransform&&(a.animType="webkitTransform",a.transformType="-webkit-transform",a.transitionType="webkitTransition",void 0===b.perspectiveProperty&&void 0===b.webkitPerspective&&(a.animType=!1)),void 0!==b.msTransform&&(a.animType="msTransform",a.transformType="-ms-transform",a.transitionType="msTransition",void 0===b.msTransform&&(a.animType=!1)),void 0!==b.transform&&a.animType!==!1&&(a.animType="transform",a.transformType="transform",a.transitionType="transition"),a.transformsEnabled=a.options.useTransform&&null!==a.animType&&a.animType!==!1},b.prototype.setSlideClasses=function(a){var c,d,e,f,b=this;d=b.$slider.find(".slick-slide").removeClass("slick-active slick-center slick-current").attr("aria-hidden","true"),b.$slides.eq(a).addClass("slick-current"),b.options.centerMode===!0?(c=Math.floor(b.options.slidesToShow/2),b.options.infinite===!0&&(a>=c&&a<=b.slideCount-1-c?b.$slides.slice(a-c,a+c+1).addClass("slick-active").attr("aria-hidden","false"):(e=b.options.slidesToShow+a,
d.slice(e-c+1,e+c+2).addClass("slick-active").attr("aria-hidden","false")),0===a?d.eq(d.length-1-b.options.slidesToShow).addClass("slick-center"):a===b.slideCount-1&&d.eq(b.options.slidesToShow).addClass("slick-center")),b.$slides.eq(a).addClass("slick-center")):a>=0&&a<=b.slideCount-b.options.slidesToShow?b.$slides.slice(a,a+b.options.slidesToShow).addClass("slick-active").attr("aria-hidden","false"):d.length<=b.options.slidesToShow?d.addClass("slick-active").attr("aria-hidden","false"):(f=b.slideCount%b.options.slidesToShow,e=b.options.infinite===!0?b.options.slidesToShow+a:a,b.options.slidesToShow==b.options.slidesToScroll&&b.slideCount-a<b.options.slidesToShow?d.slice(e-(b.options.slidesToShow-f),e+f).addClass("slick-active").attr("aria-hidden","false"):d.slice(e,e+b.options.slidesToShow).addClass("slick-active").attr("aria-hidden","false")),"ondemand"===b.options.lazyLoad&&b.lazyLoad()},b.prototype.setupInfinite=function(){var c,d,e,b=this;if(b.options.fade===!0&&(b.options.centerMode=!1),b.options.infinite===!0&&b.options.fade===!1&&(d=null,b.slideCount>b.options.slidesToShow)){for(e=b.options.centerMode===!0?b.options.slidesToShow+1:b.options.slidesToShow,c=b.slideCount;c>b.slideCount-e;c-=1)d=c-1,a(b.$slides[d]).clone(!0).attr("id","").attr("data-slick-index",d-b.slideCount).prependTo(b.$slideTrack).addClass("slick-cloned");for(c=0;e>c;c+=1)d=c,a(b.$slides[d]).clone(!0).attr("id","").attr("data-slick-index",d+b.slideCount).appendTo(b.$slideTrack).addClass("slick-cloned");b.$slideTrack.find(".slick-cloned").find("[id]").each(function(){a(this).attr("id","")})}},b.prototype.interrupt=function(a){var b=this;a||b.autoPlay(),b.interrupted=a},b.prototype.selectHandler=function(b){var c=this,d=a(b.target).is(".slick-slide")?a(b.target):a(b.target).parents(".slick-slide"),e=parseInt(d.attr("data-slick-index"));return e||(e=0),c.slideCount<=c.options.slidesToShow?(c.setSlideClasses(e),void c.asNavFor(e)):void c.slideHandler(e)},b.prototype.slideHandler=function(a,b,c){var d,e,f,g,j,h=null,i=this;return b=b||!1,i.animating===!0&&i.options.waitForAnimate===!0||i.options.fade===!0&&i.currentSlide===a||i.slideCount<=i.options.slidesToShow?void 0:(b===!1&&i.asNavFor(a),d=a,h=i.getLeft(d),g=i.getLeft(i.currentSlide),i.currentLeft=null===i.swipeLeft?g:i.swipeLeft,i.options.infinite===!1&&i.options.centerMode===!1&&(0>a||a>i.getDotCount()*i.options.slidesToScroll)?void(i.options.fade===!1&&(d=i.currentSlide,c!==!0?i.animateSlide(g,function(){i.postSlide(d)}):i.postSlide(d))):i.options.infinite===!1&&i.options.centerMode===!0&&(0>a||a>i.slideCount-i.options.slidesToScroll)?void(i.options.fade===!1&&(d=i.currentSlide,c!==!0?i.animateSlide(g,function(){i.postSlide(d)}):i.postSlide(d))):(i.options.autoplay&&clearInterval(i.autoPlayTimer),e=0>d?i.slideCount%i.options.slidesToScroll!==0?i.slideCount-i.slideCount%i.options.slidesToScroll:i.slideCount+d:d>=i.slideCount?i.slideCount%i.options.slidesToScroll!==0?0:d-i.slideCount:d,i.animating=!0,i.$slider.trigger("beforeChange",[i,i.currentSlide,e]),f=i.currentSlide,i.currentSlide=e,i.setSlideClasses(i.currentSlide),i.options.asNavFor&&(j=i.getNavTarget(),j=j.slick("getSlick"),j.slideCount<=j.options.slidesToShow&&j.setSlideClasses(i.currentSlide)),i.updateDots(),i.updateArrows(),i.options.fade===!0?(c!==!0?(i.fadeSlideOut(f),i.fadeSlide(e,function(){i.postSlide(e)})):i.postSlide(e),void i.animateHeight()):void(c!==!0?i.animateSlide(h,function(){i.postSlide(e)}):i.postSlide(e))))},b.prototype.startLoad=function(){var a=this;a.options.arrows===!0&&a.slideCount>a.options.slidesToShow&&(a.$prevArrow.hide(),a.$nextArrow.hide()),a.options.dots===!0&&a.slideCount>a.options.slidesToShow&&a.$dots.hide(),a.$slider.addClass("slick-loading")},b.prototype.swipeDirection=function(){var a,b,c,d,e=this;return a=e.touchObject.startX-e.touchObject.curX,b=e.touchObject.startY-e.touchObject.curY,c=Math.atan2(b,a),d=Math.round(180*c/Math.PI),0>d&&(d=360-Math.abs(d)),45>=d&&d>=0?e.options.rtl===!1?"left":"right":360>=d&&d>=315?e.options.rtl===!1?"left":"right":d>=135&&225>=d?e.options.rtl===!1?"right":"left":e.options.verticalSwiping===!0?d>=35&&135>=d?"down":"up":"vertical"},b.prototype.swipeEnd=function(a){var c,d,b=this;if(b.dragging=!1,b.interrupted=!1,b.shouldClick=b.touchObject.swipeLength>10?!1:!0,void 0===b.touchObject.curX)return!1;if(b.touchObject.edgeHit===!0&&b.$slider.trigger("edge",[b,b.swipeDirection()]),b.touchObject.swipeLength>=b.touchObject.minSwipe){switch(d=b.swipeDirection()){case"left":case"down":c=b.options.swipeToSlide?b.checkNavigable(b.currentSlide+b.getSlideCount()):b.currentSlide+b.getSlideCount(),b.currentDirection=0;break;case"right":case"up":c=b.options.swipeToSlide?b.checkNavigable(b.currentSlide-b.getSlideCount()):b.currentSlide-b.getSlideCount(),b.currentDirection=1}"vertical"!=d&&(b.slideHandler(c),b.touchObject={},b.$slider.trigger("swipe",[b,d]))}else b.touchObject.startX!==b.touchObject.curX&&(b.slideHandler(b.currentSlide),b.touchObject={})},b.prototype.swipeHandler=function(a){var b=this;if(!(b.options.swipe===!1||"ontouchend"in document&&b.options.swipe===!1||b.options.draggable===!1&&-1!==a.type.indexOf("mouse")))switch(b.touchObject.fingerCount=a.originalEvent&&void 0!==a.originalEvent.touches?a.originalEvent.touches.length:1,b.touchObject.minSwipe=b.listWidth/b.options.touchThreshold,b.options.verticalSwiping===!0&&(b.touchObject.minSwipe=b.listHeight/b.options.touchThreshold),a.data.action){case"start":b.swipeStart(a);break;case"move":b.swipeMove(a);break;case"end":b.swipeEnd(a)}},b.prototype.swipeMove=function(a){var d,e,f,g,h,b=this;return h=void 0!==a.originalEvent?a.originalEvent.touches:null,!b.dragging||h&&1!==h.length?!1:(d=b.getLeft(b.currentSlide),b.touchObject.curX=void 0!==h?h[0].pageX:a.clientX,b.touchObject.curY=void 0!==h?h[0].pageY:a.clientY,b.touchObject.swipeLength=Math.round(Math.sqrt(Math.pow(b.touchObject.curX-b.touchObject.startX,2))),b.options.verticalSwiping===!0&&(b.touchObject.swipeLength=Math.round(Math.sqrt(Math.pow(b.touchObject.curY-b.touchObject.startY,2)))),e=b.swipeDirection(),"vertical"!==e?(void 0!==a.originalEvent&&b.touchObject.swipeLength>4&&a.preventDefault(),g=(b.options.rtl===!1?1:-1)*(b.touchObject.curX>b.touchObject.startX?1:-1),b.options.verticalSwiping===!0&&(g=b.touchObject.curY>b.touchObject.startY?1:-1),f=b.touchObject.swipeLength,b.touchObject.edgeHit=!1,b.options.infinite===!1&&(0===b.currentSlide&&"right"===e||b.currentSlide>=b.getDotCount()&&"left"===e)&&(f=b.touchObject.swipeLength*b.options.edgeFriction,b.touchObject.edgeHit=!0),b.options.vertical===!1?b.swipeLeft=d+f*g:b.swipeLeft=d+f*(b.$list.height()/b.listWidth)*g,b.options.verticalSwiping===!0&&(b.swipeLeft=d+f*g),b.options.fade===!0||b.options.touchMove===!1?!1:b.animating===!0?(b.swipeLeft=null,!1):void b.setCSS(b.swipeLeft)):void 0)},b.prototype.swipeStart=function(a){var c,b=this;return b.interrupted=!0,1!==b.touchObject.fingerCount||b.slideCount<=b.options.slidesToShow?(b.touchObject={},!1):(void 0!==a.originalEvent&&void 0!==a.originalEvent.touches&&(c=a.originalEvent.touches[0]),b.touchObject.startX=b.touchObject.curX=void 0!==c?c.pageX:a.clientX,b.touchObject.startY=b.touchObject.curY=void 0!==c?c.pageY:a.clientY,void(b.dragging=!0))},b.prototype.unfilterSlides=b.prototype.slickUnfilter=function(){var a=this;null!==a.$slidesCache&&(a.unload(),a.$slideTrack.children(this.options.slide).detach(),a.$slidesCache.appendTo(a.$slideTrack),a.reinit())},b.prototype.unload=function(){var b=this;a(".slick-cloned",b.$slider).remove(),b.$dots&&b.$dots.remove(),b.$prevArrow&&b.htmlExpr.test(b.options.prevArrow)&&b.$prevArrow.remove(),b.$nextArrow&&b.htmlExpr.test(b.options.nextArrow)&&b.$nextArrow.remove(),b.$slides.removeClass("slick-slide slick-active slick-visible slick-current").attr("aria-hidden","true").css("width","")},b.prototype.unslick=function(a){var b=this;b.$slider.trigger("unslick",[b,a]),b.destroy()},b.prototype.updateArrows=function(){var b,a=this;b=Math.floor(a.options.slidesToShow/2),a.options.arrows===!0&&a.slideCount>a.options.slidesToShow&&!a.options.infinite&&(a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false"),a.$nextArrow.removeClass("slick-disabled").attr("aria-disabled","false"),0===a.currentSlide?(a.$prevArrow.addClass("slick-disabled").attr("aria-disabled","true"),a.$nextArrow.removeClass("slick-disabled").attr("aria-disabled","false")):a.currentSlide>=a.slideCount-a.options.slidesToShow&&a.options.centerMode===!1?(a.$nextArrow.addClass("slick-disabled").attr("aria-disabled","true"),a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false")):a.currentSlide>=a.slideCount-1&&a.options.centerMode===!0&&(a.$nextArrow.addClass("slick-disabled").attr("aria-disabled","true"),a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false")))},b.prototype.updateDots=function(){var a=this;null!==a.$dots&&(a.$dots.find("li").removeClass("slick-active").attr("aria-hidden","true"),a.$dots.find("li").eq(Math.floor(a.currentSlide/a.options.slidesToScroll)).addClass("slick-active").attr("aria-hidden","false"))},b.prototype.visibility=function(){var a=this;a.options.autoplay&&(document[a.hidden]?a.interrupted=!0:a.interrupted=!1)},a.fn.slick=function(){var f,g,a=this,c=arguments[0],d=Array.prototype.slice.call(arguments,1),e=a.length;for(f=0;e>f;f++)if("object"==typeof c||"undefined"==typeof c?a[f].slick=new b(a[f],c):g=a[f].slick[c].apply(a[f].slick,d),"undefined"!=typeof g)return g;return a}});

// ════ https://www.starbucks.co.jp/top/js/jquery.cookie.js ════
/*!
 * jQuery Cookie Plugin v1.4.1
 * https://github.com/carhartl/jquery-cookie
 *
 * Copyright 2013 Klaus Hartl
 * Released under the MIT license
 */
(function (factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD
        define(['jquery'], factory);
    } else if (typeof exports === 'object') {
        // CommonJS
        factory(require('jquery'));
    } else {
        // Browser globals
        factory(jQuery);
    }
}(function ($) {

    var pluses = /\+/g;

    function encode(s) {
        return config.raw ? s : encodeURIComponent(s);
    }

    function decode(s) {
        return config.raw ? s : decodeURIComponent(s);
    }

    function stringifyCookieValue(value) {
        return encode(config.json ? JSON.stringify(value) : String(value));
    }

    function parseCookieValue(s) {
        if (s.indexOf('"') === 0) {
            // This is a quoted cookie as according to RFC2068, unescape...
            s = s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
        }

        try {
            // Replace server-side written pluses with spaces.
            // If we can't decode the cookie, ignore it, it's unusable.
            // If we can't parse the cookie, ignore it, it's unusable.
            s = decodeURIComponent(s.replace(pluses, ' '));
            return config.json ? JSON.parse(s) : s;
        } catch (e) { }
    }

    function read(s, converter) {
        var value = config.raw ? s : parseCookieValue(s);
        return $.isFunction(converter) ? converter(value) : value;
    }

    var config = $.cookie = function (key, value, options) {

        // Write

        if (value !== undefined && !$.isFunction(value)) {
            options = $.extend({}, config.defaults, options);

            if (typeof options.expires === 'number') {
                var days = options.expires, t = options.expires = new Date();
                t.setTime(+t + days * 864e+5);
            }

            return (document.cookie = [
                encode(key), '=', stringifyCookieValue(value),
                options.expires ? '; expires=' + options.expires.toUTCString() : '', // use expires attribute, max-age is not supported by IE
                options.path ? '; path=' + options.path : '',
                options.domain ? '; domain=' + options.domain : '',
                options.secure ? '; secure' : ''
            ].join(''));
        }

        // Read

        var result = key ? undefined : {};

        // To prevent the for loop in the first place assign an empty array
        // in case there are no cookies at all. Also prevents odd result when
        // calling $.cookie().
        var cookies = document.cookie ? document.cookie.split('; ') : [];

        for (var i = 0, l = cookies.length; i < l; i++) {
            var parts = cookies[i].split('=');
            var name = decode(parts.shift());
            var cookie = parts.join('=');

            if (key && key === name) {
                // If second argument (value) is a function it's a converter...
                result = read(cookie, value);
                break;
            }

            // Prevent storing a cookie that we couldn't decode.
            if (!key && (cookie = read(cookie)) !== undefined) {
                result[name] = cookie;
            }
        }

        return result;
    };

    config.defaults = {};

    $.removeCookie = function (key, options) {
        if ($.cookie(key) === undefined) {
            return false;
        }

        // Must not alter options, thus extending a fresh object...
        $.cookie(key, '', $.extend({}, options, { expires: -1 }));
        return !$.cookie(key);
    };

}));

// ════ https://www.starbucks.co.jp/top/components/floating-button/script.js ════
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


// ════ https://www.starbucks.co.jp/top/js/swiper/swiper-bundle.min.js ════
/**
 * Swiper 8.3.2
 * Most modern mobile touch slider and framework with hardware accelerated transitions
 * https://swiperjs.com
 *
 * Copyright 2014-2022 Vladimir Kharlampidi
 *
 * Released under the MIT License
 *
 * Released on: July 26, 2022
 */

!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).Swiper=t()}(this,(function(){"use strict";function e(e){return null!==e&&"object"==typeof e&&"constructor"in e&&e.constructor===Object}function t(s,a){void 0===s&&(s={}),void 0===a&&(a={}),Object.keys(a).forEach((i=>{void 0===s[i]?s[i]=a[i]:e(a[i])&&e(s[i])&&Object.keys(a[i]).length>0&&t(s[i],a[i])}))}const s={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector:()=>null,querySelectorAll:()=>[],getElementById:()=>null,createEvent:()=>({initEvent(){}}),createElement:()=>({children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName:()=>[]}),createElementNS:()=>({}),importNode:()=>null,location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function a(){const e="undefined"!=typeof document?document:{};return t(e,s),e}const i={document:s,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle:()=>({getPropertyValue:()=>""}),Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia:()=>({}),requestAnimationFrame:e=>"undefined"==typeof setTimeout?(e(),null):setTimeout(e,0),cancelAnimationFrame(e){"undefined"!=typeof setTimeout&&clearTimeout(e)}};function r(){const e="undefined"!=typeof window?window:{};return t(e,i),e}class n extends Array{constructor(e){"number"==typeof e?super(e):(super(...e||[]),function(e){const t=e.__proto__;Object.defineProperty(e,"__proto__",{get:()=>t,set(e){t.__proto__=e}})}(this))}}function l(e){void 0===e&&(e=[]);const t=[];return e.forEach((e=>{Array.isArray(e)?t.push(...l(e)):t.push(e)})),t}function o(e,t){return Array.prototype.filter.call(e,t)}function d(e,t){const s=r(),i=a();let l=[];if(!t&&e instanceof n)return e;if(!e)return new n(l);if("string"==typeof e){const s=e.trim();if(s.indexOf("<")>=0&&s.indexOf(">")>=0){let e="div";0===s.indexOf("<li")&&(e="ul"),0===s.indexOf("<tr")&&(e="tbody"),0!==s.indexOf("<td")&&0!==s.indexOf("<th")||(e="tr"),0===s.indexOf("<tbody")&&(e="table"),0===s.indexOf("<option")&&(e="select");const t=i.createElement(e);t.innerHTML=s;for(let e=0;e<t.childNodes.length;e+=1)l.push(t.childNodes[e])}else l=function(e,t){if("string"!=typeof e)return[e];const s=[],a=t.querySelectorAll(e);for(let e=0;e<a.length;e+=1)s.push(a[e]);return s}(e.trim(),t||i)}else if(e.nodeType||e===s||e===i)l.push(e);else if(Array.isArray(e)){if(e instanceof n)return e;l=e}return new n(function(e){const t=[];for(let s=0;s<e.length;s+=1)-1===t.indexOf(e[s])&&t.push(e[s]);return t}(l))}d.fn=n.prototype;const c={addClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return this.forEach((e=>{e.classList.add(...a)})),this},removeClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return this.forEach((e=>{e.classList.remove(...a)})),this},hasClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return o(this,(e=>a.filter((t=>e.classList.contains(t))).length>0)).length>0},toggleClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));this.forEach((e=>{a.forEach((t=>{e.classList.toggle(t)}))}))},attr:function(e,t){if(1===arguments.length&&"string"==typeof e)return this[0]?this[0].getAttribute(e):void 0;for(let s=0;s<this.length;s+=1)if(2===arguments.length)this[s].setAttribute(e,t);else for(const t in e)this[s][t]=e[t],this[s].setAttribute(t,e[t]);return this},removeAttr:function(e){for(let t=0;t<this.length;t+=1)this[t].removeAttribute(e);return this},transform:function(e){for(let t=0;t<this.length;t+=1)this[t].style.transform=e;return this},transition:function(e){for(let t=0;t<this.length;t+=1)this[t].style.transitionDuration="string"!=typeof e?`${e}ms`:e;return this},on:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];let[a,i,r,n]=t;function l(e){const t=e.target;if(!t)return;const s=e.target.dom7EventData||[];if(s.indexOf(e)<0&&s.unshift(e),d(t).is(i))r.apply(t,s);else{const e=d(t).parents();for(let t=0;t<e.length;t+=1)d(e[t]).is(i)&&r.apply(e[t],s)}}function o(e){const t=e&&e.target&&e.target.dom7EventData||[];t.indexOf(e)<0&&t.unshift(e),r.apply(this,t)}"function"==typeof t[1]&&([a,r,n]=t,i=void 0),n||(n=!1);const c=a.split(" ");let p;for(let e=0;e<this.length;e+=1){const t=this[e];if(i)for(p=0;p<c.length;p+=1){const e=c[p];t.dom7LiveListeners||(t.dom7LiveListeners={}),t.dom7LiveListeners[e]||(t.dom7LiveListeners[e]=[]),t.dom7LiveListeners[e].push({listener:r,proxyListener:l}),t.addEventListener(e,l,n)}else for(p=0;p<c.length;p+=1){const e=c[p];t.dom7Listeners||(t.dom7Listeners={}),t.dom7Listeners[e]||(t.dom7Listeners[e]=[]),t.dom7Listeners[e].push({listener:r,proxyListener:o}),t.addEventListener(e,o,n)}}return this},off:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];let[a,i,r,n]=t;"function"==typeof t[1]&&([a,r,n]=t,i=void 0),n||(n=!1);const l=a.split(" ");for(let e=0;e<l.length;e+=1){const t=l[e];for(let e=0;e<this.length;e+=1){const s=this[e];let a;if(!i&&s.dom7Listeners?a=s.dom7Listeners[t]:i&&s.dom7LiveListeners&&(a=s.dom7LiveListeners[t]),a&&a.length)for(let e=a.length-1;e>=0;e-=1){const i=a[e];r&&i.listener===r||r&&i.listener&&i.listener.dom7proxy&&i.listener.dom7proxy===r?(s.removeEventListener(t,i.proxyListener,n),a.splice(e,1)):r||(s.removeEventListener(t,i.proxyListener,n),a.splice(e,1))}}}return this},trigger:function(){const e=r();for(var t=arguments.length,s=new Array(t),a=0;a<t;a++)s[a]=arguments[a];const i=s[0].split(" "),n=s[1];for(let t=0;t<i.length;t+=1){const a=i[t];for(let t=0;t<this.length;t+=1){const i=this[t];if(e.CustomEvent){const t=new e.CustomEvent(a,{detail:n,bubbles:!0,cancelable:!0});i.dom7EventData=s.filter(((e,t)=>t>0)),i.dispatchEvent(t),i.dom7EventData=[],delete i.dom7EventData}}}return this},transitionEnd:function(e){const t=this;return e&&t.on("transitionend",(function s(a){a.target===this&&(e.call(this,a),t.off("transitionend",s))})),this},outerWidth:function(e){if(this.length>0){if(e){const e=this.styles();return this[0].offsetWidth+parseFloat(e.getPropertyValue("margin-right"))+parseFloat(e.getPropertyValue("margin-left"))}return this[0].offsetWidth}return null},outerHeight:function(e){if(this.length>0){if(e){const e=this.styles();return this[0].offsetHeight+parseFloat(e.getPropertyValue("margin-top"))+parseFloat(e.getPropertyValue("margin-bottom"))}return this[0].offsetHeight}return null},styles:function(){const e=r();return this[0]?e.getComputedStyle(this[0],null):{}},offset:function(){if(this.length>0){const e=r(),t=a(),s=this[0],i=s.getBoundingClientRect(),n=t.body,l=s.clientTop||n.clientTop||0,o=s.clientLeft||n.clientLeft||0,d=s===e?e.scrollY:s.scrollTop,c=s===e?e.scrollX:s.scrollLeft;return{top:i.top+d-l,left:i.left+c-o}}return null},css:function(e,t){const s=r();let a;if(1===arguments.length){if("string"!=typeof e){for(a=0;a<this.length;a+=1)for(const t in e)this[a].style[t]=e[t];return this}if(this[0])return s.getComputedStyle(this[0],null).getPropertyValue(e)}if(2===arguments.length&&"string"==typeof e){for(a=0;a<this.length;a+=1)this[a].style[e]=t;return this}return this},each:function(e){return e?(this.forEach(((t,s)=>{e.apply(t,[t,s])})),this):this},html:function(e){if(void 0===e)return this[0]?this[0].innerHTML:null;for(let t=0;t<this.length;t+=1)this[t].innerHTML=e;return this},text:function(e){if(void 0===e)return this[0]?this[0].textContent.trim():null;for(let t=0;t<this.length;t+=1)this[t].textContent=e;return this},is:function(e){const t=r(),s=a(),i=this[0];let l,o;if(!i||void 0===e)return!1;if("string"==typeof e){if(i.matches)return i.matches(e);if(i.webkitMatchesSelector)return i.webkitMatchesSelector(e);if(i.msMatchesSelector)return i.msMatchesSelector(e);for(l=d(e),o=0;o<l.length;o+=1)if(l[o]===i)return!0;return!1}if(e===s)return i===s;if(e===t)return i===t;if(e.nodeType||e instanceof n){for(l=e.nodeType?[e]:e,o=0;o<l.length;o+=1)if(l[o]===i)return!0;return!1}return!1},index:function(){let e,t=this[0];if(t){for(e=0;null!==(t=t.previousSibling);)1===t.nodeType&&(e+=1);return e}},eq:function(e){if(void 0===e)return this;const t=this.length;if(e>t-1)return d([]);if(e<0){const s=t+e;return d(s<0?[]:[this[s]])}return d([this[e]])},append:function(){let e;const t=a();for(let s=0;s<arguments.length;s+=1){e=s<0||arguments.length<=s?void 0:arguments[s];for(let s=0;s<this.length;s+=1)if("string"==typeof e){const a=t.createElement("div");for(a.innerHTML=e;a.firstChild;)this[s].appendChild(a.firstChild)}else if(e instanceof n)for(let t=0;t<e.length;t+=1)this[s].appendChild(e[t]);else this[s].appendChild(e)}return this},prepend:function(e){const t=a();let s,i;for(s=0;s<this.length;s+=1)if("string"==typeof e){const a=t.createElement("div");for(a.innerHTML=e,i=a.childNodes.length-1;i>=0;i-=1)this[s].insertBefore(a.childNodes[i],this[s].childNodes[0])}else if(e instanceof n)for(i=0;i<e.length;i+=1)this[s].insertBefore(e[i],this[s].childNodes[0]);else this[s].insertBefore(e,this[s].childNodes[0]);return this},next:function(e){return this.length>0?e?this[0].nextElementSibling&&d(this[0].nextElementSibling).is(e)?d([this[0].nextElementSibling]):d([]):this[0].nextElementSibling?d([this[0].nextElementSibling]):d([]):d([])},nextAll:function(e){const t=[];let s=this[0];if(!s)return d([]);for(;s.nextElementSibling;){const a=s.nextElementSibling;e?d(a).is(e)&&t.push(a):t.push(a),s=a}return d(t)},prev:function(e){if(this.length>0){const t=this[0];return e?t.previousElementSibling&&d(t.previousElementSibling).is(e)?d([t.previousElementSibling]):d([]):t.previousElementSibling?d([t.previousElementSibling]):d([])}return d([])},prevAll:function(e){const t=[];let s=this[0];if(!s)return d([]);for(;s.previousElementSibling;){const a=s.previousElementSibling;e?d(a).is(e)&&t.push(a):t.push(a),s=a}return d(t)},parent:function(e){const t=[];for(let s=0;s<this.length;s+=1)null!==this[s].parentNode&&(e?d(this[s].parentNode).is(e)&&t.push(this[s].parentNode):t.push(this[s].parentNode));return d(t)},parents:function(e){const t=[];for(let s=0;s<this.length;s+=1){let a=this[s].parentNode;for(;a;)e?d(a).is(e)&&t.push(a):t.push(a),a=a.parentNode}return d(t)},closest:function(e){let t=this;return void 0===e?d([]):(t.is(e)||(t=t.parents(e).eq(0)),t)},find:function(e){const t=[];for(let s=0;s<this.length;s+=1){const a=this[s].querySelectorAll(e);for(let e=0;e<a.length;e+=1)t.push(a[e])}return d(t)},children:function(e){const t=[];for(let s=0;s<this.length;s+=1){const a=this[s].children;for(let s=0;s<a.length;s+=1)e&&!d(a[s]).is(e)||t.push(a[s])}return d(t)},filter:function(e){return d(o(this,e))},remove:function(){for(let e=0;e<this.length;e+=1)this[e].parentNode&&this[e].parentNode.removeChild(this[e]);return this}};function p(e,t){return void 0===t&&(t=0),setTimeout(e,t)}function u(){return Date.now()}function h(e,t){void 0===t&&(t="x");const s=r();let a,i,n;const l=function(e){const t=r();let s;return t.getComputedStyle&&(s=t.getComputedStyle(e,null)),!s&&e.currentStyle&&(s=e.currentStyle),s||(s=e.style),s}(e);return s.WebKitCSSMatrix?(i=l.transform||l.webkitTransform,i.split(",").length>6&&(i=i.split(", ").map((e=>e.replace(",","."))).join(", ")),n=new s.WebKitCSSMatrix("none"===i?"":i)):(n=l.MozTransform||l.OTransform||l.MsTransform||l.msTransform||l.transform||l.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),a=n.toString().split(",")),"x"===t&&(i=s.WebKitCSSMatrix?n.m41:16===a.length?parseFloat(a[12]):parseFloat(a[4])),"y"===t&&(i=s.WebKitCSSMatrix?n.m42:16===a.length?parseFloat(a[13]):parseFloat(a[5])),i||0}function m(e){return"object"==typeof e&&null!==e&&e.constructor&&"Object"===Object.prototype.toString.call(e).slice(8,-1)}function f(e){return"undefined"!=typeof window&&void 0!==window.HTMLElement?e instanceof HTMLElement:e&&(1===e.nodeType||11===e.nodeType)}function g(){const e=Object(arguments.length<=0?void 0:arguments[0]),t=["__proto__","constructor","prototype"];for(let s=1;s<arguments.length;s+=1){const a=s<0||arguments.length<=s?void 0:arguments[s];if(null!=a&&!f(a)){const s=Object.keys(Object(a)).filter((e=>t.indexOf(e)<0));for(let t=0,i=s.length;t<i;t+=1){const i=s[t],r=Object.getOwnPropertyDescriptor(a,i);void 0!==r&&r.enumerable&&(m(e[i])&&m(a[i])?a[i].__swiper__?e[i]=a[i]:g(e[i],a[i]):!m(e[i])&&m(a[i])?(e[i]={},a[i].__swiper__?e[i]=a[i]:g(e[i],a[i])):e[i]=a[i])}}}return e}function v(e,t,s){e.style.setProperty(t,s)}function w(e){let{swiper:t,targetPosition:s,side:a}=e;const i=r(),n=-t.translate;let l,o=null;const d=t.params.speed;t.wrapperEl.style.scrollSnapType="none",i.cancelAnimationFrame(t.cssModeFrameID);const c=s>n?"next":"prev",p=(e,t)=>"next"===c&&e>=t||"prev"===c&&e<=t,u=()=>{l=(new Date).getTime(),null===o&&(o=l);const e=Math.max(Math.min((l-o)/d,1),0),r=.5-Math.cos(e*Math.PI)/2;let c=n+r*(s-n);if(p(c,s)&&(c=s),t.wrapperEl.scrollTo({[a]:c}),p(c,s))return t.wrapperEl.style.overflow="hidden",t.wrapperEl.style.scrollSnapType="",setTimeout((()=>{t.wrapperEl.style.overflow="",t.wrapperEl.scrollTo({[a]:c})})),void i.cancelAnimationFrame(t.cssModeFrameID);t.cssModeFrameID=i.requestAnimationFrame(u)};u()}let b,x,y;function E(){return b||(b=function(){const e=r(),t=a();return{smoothScroll:t.documentElement&&"scrollBehavior"in t.documentElement.style,touch:!!("ontouchstart"in e||e.DocumentTouch&&t instanceof e.DocumentTouch),passiveListener:function(){let t=!1;try{const s=Object.defineProperty({},"passive",{get(){t=!0}});e.addEventListener("testPassiveListener",null,s)}catch(e){}return t}(),gestures:"ongesturestart"in e}}()),b}function C(e){return void 0===e&&(e={}),x||(x=function(e){let{userAgent:t}=void 0===e?{}:e;const s=E(),a=r(),i=a.navigator.platform,n=t||a.navigator.userAgent,l={ios:!1,android:!1},o=a.screen.width,d=a.screen.height,c=n.match(/(Android);?[\s\/]+([\d.]+)?/);let p=n.match(/(iPad).*OS\s([\d_]+)/);const u=n.match(/(iPod)(.*OS\s([\d_]+))?/),h=!p&&n.match(/(iPhone\sOS|iOS)\s([\d_]+)/),m="Win32"===i;let f="MacIntel"===i;return!p&&f&&s.touch&&["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"].indexOf(`${o}x${d}`)>=0&&(p=n.match(/(Version)\/([\d.]+)/),p||(p=[0,1,"13_0_0"]),f=!1),c&&!m&&(l.os="android",l.android=!0),(p||h||u)&&(l.os="ios",l.ios=!0),l}(e)),x}function T(){return y||(y=function(){const e=r();return{isSafari:function(){const t=e.navigator.userAgent.toLowerCase();return t.indexOf("safari")>=0&&t.indexOf("chrome")<0&&t.indexOf("android")<0}(),isWebView:/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent)}}()),y}Object.keys(c).forEach((e=>{Object.defineProperty(d.fn,e,{value:c[e],writable:!0})}));var $={on(e,t,s){const a=this;if(!a.eventsListeners||a.destroyed)return a;if("function"!=typeof t)return a;const i=s?"unshift":"push";return e.split(" ").forEach((e=>{a.eventsListeners[e]||(a.eventsListeners[e]=[]),a.eventsListeners[e][i](t)})),a},once(e,t,s){const a=this;if(!a.eventsListeners||a.destroyed)return a;if("function"!=typeof t)return a;function i(){a.off(e,i),i.__emitterProxy&&delete i.__emitterProxy;for(var s=arguments.length,r=new Array(s),n=0;n<s;n++)r[n]=arguments[n];t.apply(a,r)}return i.__emitterProxy=t,a.on(e,i,s)},onAny(e,t){const s=this;if(!s.eventsListeners||s.destroyed)return s;if("function"!=typeof e)return s;const a=t?"unshift":"push";return s.eventsAnyListeners.indexOf(e)<0&&s.eventsAnyListeners[a](e),s},offAny(e){const t=this;if(!t.eventsListeners||t.destroyed)return t;if(!t.eventsAnyListeners)return t;const s=t.eventsAnyListeners.indexOf(e);return s>=0&&t.eventsAnyListeners.splice(s,1),t},off(e,t){const s=this;return!s.eventsListeners||s.destroyed?s:s.eventsListeners?(e.split(" ").forEach((e=>{void 0===t?s.eventsListeners[e]=[]:s.eventsListeners[e]&&s.eventsListeners[e].forEach(((a,i)=>{(a===t||a.__emitterProxy&&a.__emitterProxy===t)&&s.eventsListeners[e].splice(i,1)}))})),s):s},emit(){const e=this;if(!e.eventsListeners||e.destroyed)return e;if(!e.eventsListeners)return e;let t,s,a;for(var i=arguments.length,r=new Array(i),n=0;n<i;n++)r[n]=arguments[n];"string"==typeof r[0]||Array.isArray(r[0])?(t=r[0],s=r.slice(1,r.length),a=e):(t=r[0].events,s=r[0].data,a=r[0].context||e),s.unshift(a);return(Array.isArray(t)?t:t.split(" ")).forEach((t=>{e.eventsAnyListeners&&e.eventsAnyListeners.length&&e.eventsAnyListeners.forEach((e=>{e.apply(a,[t,...s])})),e.eventsListeners&&e.eventsListeners[t]&&e.eventsListeners[t].forEach((e=>{e.apply(a,s)}))})),e}};var S={updateSize:function(){const e=this;let t,s;const a=e.$el;t=void 0!==e.params.width&&null!==e.params.width?e.params.width:a[0].clientWidth,s=void 0!==e.params.height&&null!==e.params.height?e.params.height:a[0].clientHeight,0===t&&e.isHorizontal()||0===s&&e.isVertical()||(t=t-parseInt(a.css("padding-left")||0,10)-parseInt(a.css("padding-right")||0,10),s=s-parseInt(a.css("padding-top")||0,10)-parseInt(a.css("padding-bottom")||0,10),Number.isNaN(t)&&(t=0),Number.isNaN(s)&&(s=0),Object.assign(e,{width:t,height:s,size:e.isHorizontal()?t:s}))},updateSlides:function(){const e=this;function t(t){return e.isHorizontal()?t:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[t]}function s(e,s){return parseFloat(e.getPropertyValue(t(s))||0)}const a=e.params,{$wrapperEl:i,size:r,rtlTranslate:n,wrongRTL:l}=e,o=e.virtual&&a.virtual.enabled,d=o?e.virtual.slides.length:e.slides.length,c=i.children(`.${e.params.slideClass}`),p=o?e.virtual.slides.length:c.length;let u=[];const h=[],m=[];let f=a.slidesOffsetBefore;"function"==typeof f&&(f=a.slidesOffsetBefore.call(e));let g=a.slidesOffsetAfter;"function"==typeof g&&(g=a.slidesOffsetAfter.call(e));const w=e.snapGrid.length,b=e.slidesGrid.length;let x=a.spaceBetween,y=-f,E=0,C=0;if(void 0===r)return;"string"==typeof x&&x.indexOf("%")>=0&&(x=parseFloat(x.replace("%",""))/100*r),e.virtualSize=-x,n?c.css({marginLeft:"",marginBottom:"",marginTop:""}):c.css({marginRight:"",marginBottom:"",marginTop:""}),a.centeredSlides&&a.cssMode&&(v(e.wrapperEl,"--swiper-centered-offset-before",""),v(e.wrapperEl,"--swiper-centered-offset-after",""));const T=a.grid&&a.grid.rows>1&&e.grid;let $;T&&e.grid.initSlides(p);const S="auto"===a.slidesPerView&&a.breakpoints&&Object.keys(a.breakpoints).filter((e=>void 0!==a.breakpoints[e].slidesPerView)).length>0;for(let i=0;i<p;i+=1){$=0;const n=c.eq(i);if(T&&e.grid.updateSlide(i,n,p,t),"none"!==n.css("display")){if("auto"===a.slidesPerView){S&&(c[i].style[t("width")]="");const r=getComputedStyle(n[0]),l=n[0].style.transform,o=n[0].style.webkitTransform;if(l&&(n[0].style.transform="none"),o&&(n[0].style.webkitTransform="none"),a.roundLengths)$=e.isHorizontal()?n.outerWidth(!0):n.outerHeight(!0);else{const e=s(r,"width"),t=s(r,"padding-left"),a=s(r,"padding-right"),i=s(r,"margin-left"),l=s(r,"margin-right"),o=r.getPropertyValue("box-sizing");if(o&&"border-box"===o)$=e+i+l;else{const{clientWidth:s,offsetWidth:r}=n[0];$=e+t+a+i+l+(r-s)}}l&&(n[0].style.transform=l),o&&(n[0].style.webkitTransform=o),a.roundLengths&&($=Math.floor($))}else $=(r-(a.slidesPerView-1)*x)/a.slidesPerView,a.roundLengths&&($=Math.floor($)),c[i]&&(c[i].style[t("width")]=`${$}px`);c[i]&&(c[i].swiperSlideSize=$),m.push($),a.centeredSlides?(y=y+$/2+E/2+x,0===E&&0!==i&&(y=y-r/2-x),0===i&&(y=y-r/2-x),Math.abs(y)<.001&&(y=0),a.roundLengths&&(y=Math.floor(y)),C%a.slidesPerGroup==0&&u.push(y),h.push(y)):(a.roundLengths&&(y=Math.floor(y)),(C-Math.min(e.params.slidesPerGroupSkip,C))%e.params.slidesPerGroup==0&&u.push(y),h.push(y),y=y+$+x),e.virtualSize+=$+x,E=$,C+=1}}if(e.virtualSize=Math.max(e.virtualSize,r)+g,n&&l&&("slide"===a.effect||"coverflow"===a.effect)&&i.css({width:`${e.virtualSize+a.spaceBetween}px`}),a.setWrapperSize&&i.css({[t("width")]:`${e.virtualSize+a.spaceBetween}px`}),T&&e.grid.updateWrapperSize($,u,t),!a.centeredSlides){const t=[];for(let s=0;s<u.length;s+=1){let i=u[s];a.roundLengths&&(i=Math.floor(i)),u[s]<=e.virtualSize-r&&t.push(i)}u=t,Math.floor(e.virtualSize-r)-Math.floor(u[u.length-1])>1&&u.push(e.virtualSize-r)}if(0===u.length&&(u=[0]),0!==a.spaceBetween){const s=e.isHorizontal()&&n?"marginLeft":t("marginRight");c.filter(((e,t)=>!a.cssMode||t!==c.length-1)).css({[s]:`${x}px`})}if(a.centeredSlides&&a.centeredSlidesBounds){let e=0;m.forEach((t=>{e+=t+(a.spaceBetween?a.spaceBetween:0)})),e-=a.spaceBetween;const t=e-r;u=u.map((e=>e<0?-f:e>t?t+g:e))}if(a.centerInsufficientSlides){let e=0;if(m.forEach((t=>{e+=t+(a.spaceBetween?a.spaceBetween:0)})),e-=a.spaceBetween,e<r){const t=(r-e)/2;u.forEach(((e,s)=>{u[s]=e-t})),h.forEach(((e,s)=>{h[s]=e+t}))}}if(Object.assign(e,{slides:c,snapGrid:u,slidesGrid:h,slidesSizesGrid:m}),a.centeredSlides&&a.cssMode&&!a.centeredSlidesBounds){v(e.wrapperEl,"--swiper-centered-offset-before",-u[0]+"px"),v(e.wrapperEl,"--swiper-centered-offset-after",e.size/2-m[m.length-1]/2+"px");const t=-e.snapGrid[0],s=-e.slidesGrid[0];e.snapGrid=e.snapGrid.map((e=>e+t)),e.slidesGrid=e.slidesGrid.map((e=>e+s))}if(p!==d&&e.emit("slidesLengthChange"),u.length!==w&&(e.params.watchOverflow&&e.checkOverflow(),e.emit("snapGridLengthChange")),h.length!==b&&e.emit("slidesGridLengthChange"),a.watchSlidesProgress&&e.updateSlidesOffset(),!(o||a.cssMode||"slide"!==a.effect&&"fade"!==a.effect)){const t=`${a.containerModifierClass}backface-hidden`,s=e.$el.hasClass(t);p<=a.maxBackfaceHiddenSlides?s||e.$el.addClass(t):s&&e.$el.removeClass(t)}},updateAutoHeight:function(e){const t=this,s=[],a=t.virtual&&t.params.virtual.enabled;let i,r=0;"number"==typeof e?t.setTransition(e):!0===e&&t.setTransition(t.params.speed);const n=e=>a?t.slides.filter((t=>parseInt(t.getAttribute("data-swiper-slide-index"),10)===e))[0]:t.slides.eq(e)[0];if("auto"!==t.params.slidesPerView&&t.params.slidesPerView>1)if(t.params.centeredSlides)(t.visibleSlides||d([])).each((e=>{s.push(e)}));else for(i=0;i<Math.ceil(t.params.slidesPerView);i+=1){const e=t.activeIndex+i;if(e>t.slides.length&&!a)break;s.push(n(e))}else s.push(n(t.activeIndex));for(i=0;i<s.length;i+=1)if(void 0!==s[i]){const e=s[i].offsetHeight;r=e>r?e:r}(r||0===r)&&t.$wrapperEl.css("height",`${r}px`)},updateSlidesOffset:function(){const e=this,t=e.slides;for(let s=0;s<t.length;s+=1)t[s].swiperSlideOffset=e.isHorizontal()?t[s].offsetLeft:t[s].offsetTop},updateSlidesProgress:function(e){void 0===e&&(e=this&&this.translate||0);const t=this,s=t.params,{slides:a,rtlTranslate:i,snapGrid:r}=t;if(0===a.length)return;void 0===a[0].swiperSlideOffset&&t.updateSlidesOffset();let n=-e;i&&(n=e),a.removeClass(s.slideVisibleClass),t.visibleSlidesIndexes=[],t.visibleSlides=[];for(let e=0;e<a.length;e+=1){const l=a[e];let o=l.swiperSlideOffset;s.cssMode&&s.centeredSlides&&(o-=a[0].swiperSlideOffset);const d=(n+(s.centeredSlides?t.minTranslate():0)-o)/(l.swiperSlideSize+s.spaceBetween),c=(n-r[0]+(s.centeredSlides?t.minTranslate():0)-o)/(l.swiperSlideSize+s.spaceBetween),p=-(n-o),u=p+t.slidesSizesGrid[e];(p>=0&&p<t.size-1||u>1&&u<=t.size||p<=0&&u>=t.size)&&(t.visibleSlides.push(l),t.visibleSlidesIndexes.push(e),a.eq(e).addClass(s.slideVisibleClass)),l.progress=i?-d:d,l.originalProgress=i?-c:c}t.visibleSlides=d(t.visibleSlides)},updateProgress:function(e){const t=this;if(void 0===e){const s=t.rtlTranslate?-1:1;e=t&&t.translate&&t.translate*s||0}const s=t.params,a=t.maxTranslate()-t.minTranslate();let{progress:i,isBeginning:r,isEnd:n}=t;const l=r,o=n;0===a?(i=0,r=!0,n=!0):(i=(e-t.minTranslate())/a,r=i<=0,n=i>=1),Object.assign(t,{progress:i,isBeginning:r,isEnd:n}),(s.watchSlidesProgress||s.centeredSlides&&s.autoHeight)&&t.updateSlidesProgress(e),r&&!l&&t.emit("reachBeginning toEdge"),n&&!o&&t.emit("reachEnd toEdge"),(l&&!r||o&&!n)&&t.emit("fromEdge"),t.emit("progress",i)},updateSlidesClasses:function(){const e=this,{slides:t,params:s,$wrapperEl:a,activeIndex:i,realIndex:r}=e,n=e.virtual&&s.virtual.enabled;let l;t.removeClass(`${s.slideActiveClass} ${s.slideNextClass} ${s.slidePrevClass} ${s.slideDuplicateActiveClass} ${s.slideDuplicateNextClass} ${s.slideDuplicatePrevClass}`),l=n?e.$wrapperEl.find(`.${s.slideClass}[data-swiper-slide-index="${i}"]`):t.eq(i),l.addClass(s.slideActiveClass),s.loop&&(l.hasClass(s.slideDuplicateClass)?a.children(`.${s.slideClass}:not(.${s.slideDuplicateClass})[data-swiper-slide-index="${r}"]`).addClass(s.slideDuplicateActiveClass):a.children(`.${s.slideClass}.${s.slideDuplicateClass}[data-swiper-slide-index="${r}"]`).addClass(s.slideDuplicateActiveClass));let o=l.nextAll(`.${s.slideClass}`).eq(0).addClass(s.slideNextClass);s.loop&&0===o.length&&(o=t.eq(0),o.addClass(s.slideNextClass));let d=l.prevAll(`.${s.slideClass}`).eq(0).addClass(s.slidePrevClass);s.loop&&0===d.length&&(d=t.eq(-1),d.addClass(s.slidePrevClass)),s.loop&&(o.hasClass(s.slideDuplicateClass)?a.children(`.${s.slideClass}:not(.${s.slideDuplicateClass})[data-swiper-slide-index="${o.attr("data-swiper-slide-index")}"]`).addClass(s.slideDuplicateNextClass):a.children(`.${s.slideClass}.${s.slideDuplicateClass}[data-swiper-slide-index="${o.attr("data-swiper-slide-index")}"]`).addClass(s.slideDuplicateNextClass),d.hasClass(s.slideDuplicateClass)?a.children(`.${s.slideClass}:not(.${s.slideDuplicateClass})[data-swiper-slide-index="${d.attr("data-swiper-slide-index")}"]`).addClass(s.slideDuplicatePrevClass):a.children(`.${s.slideClass}.${s.slideDuplicateClass}[data-swiper-slide-index="${d.attr("data-swiper-slide-index")}"]`).addClass(s.slideDuplicatePrevClass)),e.emitSlidesClasses()},updateActiveIndex:function(e){const t=this,s=t.rtlTranslate?t.translate:-t.translate,{slidesGrid:a,snapGrid:i,params:r,activeIndex:n,realIndex:l,snapIndex:o}=t;let d,c=e;if(void 0===c){for(let e=0;e<a.length;e+=1)void 0!==a[e+1]?s>=a[e]&&s<a[e+1]-(a[e+1]-a[e])/2?c=e:s>=a[e]&&s<a[e+1]&&(c=e+1):s>=a[e]&&(c=e);r.normalizeSlideIndex&&(c<0||void 0===c)&&(c=0)}if(i.indexOf(s)>=0)d=i.indexOf(s);else{const e=Math.min(r.slidesPerGroupSkip,c);d=e+Math.floor((c-e)/r.slidesPerGroup)}if(d>=i.length&&(d=i.length-1),c===n)return void(d!==o&&(t.snapIndex=d,t.emit("snapIndexChange")));const p=parseInt(t.slides.eq(c).attr("data-swiper-slide-index")||c,10);Object.assign(t,{snapIndex:d,realIndex:p,previousIndex:n,activeIndex:c}),t.emit("activeIndexChange"),t.emit("snapIndexChange"),l!==p&&t.emit("realIndexChange"),(t.initialized||t.params.runCallbacksOnInit)&&t.emit("slideChange")},updateClickedSlide:function(e){const t=this,s=t.params,a=d(e).closest(`.${s.slideClass}`)[0];let i,r=!1;if(a)for(let e=0;e<t.slides.length;e+=1)if(t.slides[e]===a){r=!0,i=e;break}if(!a||!r)return t.clickedSlide=void 0,void(t.clickedIndex=void 0);t.clickedSlide=a,t.virtual&&t.params.virtual.enabled?t.clickedIndex=parseInt(d(a).attr("data-swiper-slide-index"),10):t.clickedIndex=i,s.slideToClickedSlide&&void 0!==t.clickedIndex&&t.clickedIndex!==t.activeIndex&&t.slideToClickedSlide()}};var M={getTranslate:function(e){void 0===e&&(e=this.isHorizontal()?"x":"y");const{params:t,rtlTranslate:s,translate:a,$wrapperEl:i}=this;if(t.virtualTranslate)return s?-a:a;if(t.cssMode)return a;let r=h(i[0],e);return s&&(r=-r),r||0},setTranslate:function(e,t){const s=this,{rtlTranslate:a,params:i,$wrapperEl:r,wrapperEl:n,progress:l}=s;let o,d=0,c=0;s.isHorizontal()?d=a?-e:e:c=e,i.roundLengths&&(d=Math.floor(d),c=Math.floor(c)),i.cssMode?n[s.isHorizontal()?"scrollLeft":"scrollTop"]=s.isHorizontal()?-d:-c:i.virtualTranslate||r.transform(`translate3d(${d}px, ${c}px, 0px)`),s.previousTranslate=s.translate,s.translate=s.isHorizontal()?d:c;const p=s.maxTranslate()-s.minTranslate();o=0===p?0:(e-s.minTranslate())/p,o!==l&&s.updateProgress(e),s.emit("setTranslate",s.translate,t)},minTranslate:function(){return-this.snapGrid[0]},maxTranslate:function(){return-this.snapGrid[this.snapGrid.length-1]},translateTo:function(e,t,s,a,i){void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),void 0===a&&(a=!0);const r=this,{params:n,wrapperEl:l}=r;if(r.animating&&n.preventInteractionOnTransition)return!1;const o=r.minTranslate(),d=r.maxTranslate();let c;if(c=a&&e>o?o:a&&e<d?d:e,r.updateProgress(c),n.cssMode){const e=r.isHorizontal();if(0===t)l[e?"scrollLeft":"scrollTop"]=-c;else{if(!r.support.smoothScroll)return w({swiper:r,targetPosition:-c,side:e?"left":"top"}),!0;l.scrollTo({[e?"left":"top"]:-c,behavior:"smooth"})}return!0}return 0===t?(r.setTransition(0),r.setTranslate(c),s&&(r.emit("beforeTransitionStart",t,i),r.emit("transitionEnd"))):(r.setTransition(t),r.setTranslate(c),s&&(r.emit("beforeTransitionStart",t,i),r.emit("transitionStart")),r.animating||(r.animating=!0,r.onTranslateToWrapperTransitionEnd||(r.onTranslateToWrapperTransitionEnd=function(e){r&&!r.destroyed&&e.target===this&&(r.$wrapperEl[0].removeEventListener("transitionend",r.onTranslateToWrapperTransitionEnd),r.$wrapperEl[0].removeEventListener("webkitTransitionEnd",r.onTranslateToWrapperTransitionEnd),r.onTranslateToWrapperTransitionEnd=null,delete r.onTranslateToWrapperTransitionEnd,s&&r.emit("transitionEnd"))}),r.$wrapperEl[0].addEventListener("transitionend",r.onTranslateToWrapperTransitionEnd),r.$wrapperEl[0].addEventListener("webkitTransitionEnd",r.onTranslateToWrapperTransitionEnd))),!0}};function P(e){let{swiper:t,runCallbacks:s,direction:a,step:i}=e;const{activeIndex:r,previousIndex:n}=t;let l=a;if(l||(l=r>n?"next":r<n?"prev":"reset"),t.emit(`transition${i}`),s&&r!==n){if("reset"===l)return void t.emit(`slideResetTransition${i}`);t.emit(`slideChangeTransition${i}`),"next"===l?t.emit(`slideNextTransition${i}`):t.emit(`slidePrevTransition${i}`)}}var k={slideTo:function(e,t,s,a,i){if(void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),"number"!=typeof e&&"string"!=typeof e)throw new Error(`The 'index' argument cannot have type other than 'number' or 'string'. [${typeof e}] given.`);if("string"==typeof e){const t=parseInt(e,10);if(!isFinite(t))throw new Error(`The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`);e=t}const r=this;let n=e;n<0&&(n=0);const{params:l,snapGrid:o,slidesGrid:d,previousIndex:c,activeIndex:p,rtlTranslate:u,wrapperEl:h,enabled:m}=r;if(r.animating&&l.preventInteractionOnTransition||!m&&!a&&!i)return!1;const f=Math.min(r.params.slidesPerGroupSkip,n);let g=f+Math.floor((n-f)/r.params.slidesPerGroup);g>=o.length&&(g=o.length-1),(p||l.initialSlide||0)===(c||0)&&s&&r.emit("beforeSlideChangeStart");const v=-o[g];if(r.updateProgress(v),l.normalizeSlideIndex)for(let e=0;e<d.length;e+=1){const t=-Math.floor(100*v),s=Math.floor(100*d[e]),a=Math.floor(100*d[e+1]);void 0!==d[e+1]?t>=s&&t<a-(a-s)/2?n=e:t>=s&&t<a&&(n=e+1):t>=s&&(n=e)}if(r.initialized&&n!==p){if(!r.allowSlideNext&&v<r.translate&&v<r.minTranslate())return!1;if(!r.allowSlidePrev&&v>r.translate&&v>r.maxTranslate()&&(p||0)!==n)return!1}let b;if(b=n>p?"next":n<p?"prev":"reset",u&&-v===r.translate||!u&&v===r.translate)return r.updateActiveIndex(n),l.autoHeight&&r.updateAutoHeight(),r.updateSlidesClasses(),"slide"!==l.effect&&r.setTranslate(v),"reset"!==b&&(r.transitionStart(s,b),r.transitionEnd(s,b)),!1;if(l.cssMode){const e=r.isHorizontal(),s=u?v:-v;if(0===t){const t=r.virtual&&r.params.virtual.enabled;t&&(r.wrapperEl.style.scrollSnapType="none",r._immediateVirtual=!0),h[e?"scrollLeft":"scrollTop"]=s,t&&requestAnimationFrame((()=>{r.wrapperEl.style.scrollSnapType="",r._swiperImmediateVirtual=!1}))}else{if(!r.support.smoothScroll)return w({swiper:r,targetPosition:s,side:e?"left":"top"}),!0;h.scrollTo({[e?"left":"top"]:s,behavior:"smooth"})}return!0}return r.setTransition(t),r.setTranslate(v),r.updateActiveIndex(n),r.updateSlidesClasses(),r.emit("beforeTransitionStart",t,a),r.transitionStart(s,b),0===t?r.transitionEnd(s,b):r.animating||(r.animating=!0,r.onSlideToWrapperTransitionEnd||(r.onSlideToWrapperTransitionEnd=function(e){r&&!r.destroyed&&e.target===this&&(r.$wrapperEl[0].removeEventListener("transitionend",r.onSlideToWrapperTransitionEnd),r.$wrapperEl[0].removeEventListener("webkitTransitionEnd",r.onSlideToWrapperTransitionEnd),r.onSlideToWrapperTransitionEnd=null,delete r.onSlideToWrapperTransitionEnd,r.transitionEnd(s,b))}),r.$wrapperEl[0].addEventListener("transitionend",r.onSlideToWrapperTransitionEnd),r.$wrapperEl[0].addEventListener("webkitTransitionEnd",r.onSlideToWrapperTransitionEnd)),!0},slideToLoop:function(e,t,s,a){if(void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),"string"==typeof e){const t=parseInt(e,10);if(!isFinite(t))throw new Error(`The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`);e=t}const i=this;let r=e;return i.params.loop&&(r+=i.loopedSlides),i.slideTo(r,t,s,a)},slideNext:function(e,t,s){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0);const a=this,{animating:i,enabled:r,params:n}=a;if(!r)return a;let l=n.slidesPerGroup;"auto"===n.slidesPerView&&1===n.slidesPerGroup&&n.slidesPerGroupAuto&&(l=Math.max(a.slidesPerViewDynamic("current",!0),1));const o=a.activeIndex<n.slidesPerGroupSkip?1:l;if(n.loop){if(i&&n.loopPreventsSlide)return!1;a.loopFix(),a._clientLeft=a.$wrapperEl[0].clientLeft}return n.rewind&&a.isEnd?a.slideTo(0,e,t,s):a.slideTo(a.activeIndex+o,e,t,s)},slidePrev:function(e,t,s){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0);const a=this,{params:i,animating:r,snapGrid:n,slidesGrid:l,rtlTranslate:o,enabled:d}=a;if(!d)return a;if(i.loop){if(r&&i.loopPreventsSlide)return!1;a.loopFix(),a._clientLeft=a.$wrapperEl[0].clientLeft}function c(e){return e<0?-Math.floor(Math.abs(e)):Math.floor(e)}const p=c(o?a.translate:-a.translate),u=n.map((e=>c(e)));let h=n[u.indexOf(p)-1];if(void 0===h&&i.cssMode){let e;n.forEach(((t,s)=>{p>=t&&(e=s)})),void 0!==e&&(h=n[e>0?e-1:e])}let m=0;if(void 0!==h&&(m=l.indexOf(h),m<0&&(m=a.activeIndex-1),"auto"===i.slidesPerView&&1===i.slidesPerGroup&&i.slidesPerGroupAuto&&(m=m-a.slidesPerViewDynamic("previous",!0)+1,m=Math.max(m,0))),i.rewind&&a.isBeginning){const i=a.params.virtual&&a.params.virtual.enabled&&a.virtual?a.virtual.slides.length-1:a.slides.length-1;return a.slideTo(i,e,t,s)}return a.slideTo(m,e,t,s)},slideReset:function(e,t,s){return void 0===e&&(e=this.params.speed),void 0===t&&(t=!0),this.slideTo(this.activeIndex,e,t,s)},slideToClosest:function(e,t,s,a){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0),void 0===a&&(a=.5);const i=this;let r=i.activeIndex;const n=Math.min(i.params.slidesPerGroupSkip,r),l=n+Math.floor((r-n)/i.params.slidesPerGroup),o=i.rtlTranslate?i.translate:-i.translate;if(o>=i.snapGrid[l]){const e=i.snapGrid[l];o-e>(i.snapGrid[l+1]-e)*a&&(r+=i.params.slidesPerGroup)}else{const e=i.snapGrid[l-1];o-e<=(i.snapGrid[l]-e)*a&&(r-=i.params.slidesPerGroup)}return r=Math.max(r,0),r=Math.min(r,i.slidesGrid.length-1),i.slideTo(r,e,t,s)},slideToClickedSlide:function(){const e=this,{params:t,$wrapperEl:s}=e,a="auto"===t.slidesPerView?e.slidesPerViewDynamic():t.slidesPerView;let i,r=e.clickedIndex;if(t.loop){if(e.animating)return;i=parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"),10),t.centeredSlides?r<e.loopedSlides-a/2||r>e.slides.length-e.loopedSlides+a/2?(e.loopFix(),r=s.children(`.${t.slideClass}[data-swiper-slide-index="${i}"]:not(.${t.slideDuplicateClass})`).eq(0).index(),p((()=>{e.slideTo(r)}))):e.slideTo(r):r>e.slides.length-a?(e.loopFix(),r=s.children(`.${t.slideClass}[data-swiper-slide-index="${i}"]:not(.${t.slideDuplicateClass})`).eq(0).index(),p((()=>{e.slideTo(r)}))):e.slideTo(r)}else e.slideTo(r)}};var z={loopCreate:function(){const e=this,t=a(),{params:s,$wrapperEl:i}=e,r=i.children().length>0?d(i.children()[0].parentNode):i;r.children(`.${s.slideClass}.${s.slideDuplicateClass}`).remove();let n=r.children(`.${s.slideClass}`);if(s.loopFillGroupWithBlank){const e=s.slidesPerGroup-n.length%s.slidesPerGroup;if(e!==s.slidesPerGroup){for(let a=0;a<e;a+=1){const e=d(t.createElement("div")).addClass(`${s.slideClass} ${s.slideBlankClass}`);r.append(e)}n=r.children(`.${s.slideClass}`)}}"auto"!==s.slidesPerView||s.loopedSlides||(s.loopedSlides=n.length),e.loopedSlides=Math.ceil(parseFloat(s.loopedSlides||s.slidesPerView,10)),e.loopedSlides+=s.loopAdditionalSlides,e.loopedSlides>n.length&&e.params.loopedSlidesLimit&&(e.loopedSlides=n.length);const l=[],o=[];n.each(((e,t)=>{d(e).attr("data-swiper-slide-index",t)}));for(let t=0;t<e.loopedSlides;t+=1){const e=t-Math.floor(t/n.length)*n.length;o.push(n.eq(e)[0]),l.unshift(n.eq(n.length-e-1)[0])}for(let e=0;e<o.length;e+=1)r.append(d(o[e].cloneNode(!0)).addClass(s.slideDuplicateClass));for(let e=l.length-1;e>=0;e-=1)r.prepend(d(l[e].cloneNode(!0)).addClass(s.slideDuplicateClass))},loopFix:function(){const e=this;e.emit("beforeLoopFix");const{activeIndex:t,slides:s,loopedSlides:a,allowSlidePrev:i,allowSlideNext:r,snapGrid:n,rtlTranslate:l}=e;let o;e.allowSlidePrev=!0,e.allowSlideNext=!0;const d=-n[t]-e.getTranslate();if(t<a){o=s.length-3*a+t,o+=a;e.slideTo(o,0,!1,!0)&&0!==d&&e.setTranslate((l?-e.translate:e.translate)-d)}else if(t>=s.length-a){o=-s.length+t+a,o+=a;e.slideTo(o,0,!1,!0)&&0!==d&&e.setTranslate((l?-e.translate:e.translate)-d)}e.allowSlidePrev=i,e.allowSlideNext=r,e.emit("loopFix")},loopDestroy:function(){const{$wrapperEl:e,params:t,slides:s}=this;e.children(`.${t.slideClass}.${t.slideDuplicateClass},.${t.slideClass}.${t.slideBlankClass}`).remove(),s.removeAttr("data-swiper-slide-index")}};function L(e){const t=this,s=a(),i=r(),n=t.touchEventsData,{params:l,touches:o,enabled:c}=t;if(!c)return;if(t.animating&&l.preventInteractionOnTransition)return;!t.animating&&l.cssMode&&l.loop&&t.loopFix();let p=e;p.originalEvent&&(p=p.originalEvent);let h=d(p.target);if("wrapper"===l.touchEventsTarget&&!h.closest(t.wrapperEl).length)return;if(n.isTouchEvent="touchstart"===p.type,!n.isTouchEvent&&"which"in p&&3===p.which)return;if(!n.isTouchEvent&&"button"in p&&p.button>0)return;if(n.isTouched&&n.isMoved)return;!!l.noSwipingClass&&""!==l.noSwipingClass&&p.target&&p.target.shadowRoot&&e.path&&e.path[0]&&(h=d(e.path[0]));const m=l.noSwipingSelector?l.noSwipingSelector:`.${l.noSwipingClass}`,f=!(!p.target||!p.target.shadowRoot);if(l.noSwiping&&(f?function(e,t){return void 0===t&&(t=this),function t(s){if(!s||s===a()||s===r())return null;s.assignedSlot&&(s=s.assignedSlot);const i=s.closest(e);return i||s.getRootNode?i||t(s.getRootNode().host):null}(t)}(m,h[0]):h.closest(m)[0]))return void(t.allowClick=!0);if(l.swipeHandler&&!h.closest(l.swipeHandler)[0])return;o.currentX="touchstart"===p.type?p.targetTouches[0].pageX:p.pageX,o.currentY="touchstart"===p.type?p.targetTouches[0].pageY:p.pageY;const g=o.currentX,v=o.currentY,w=l.edgeSwipeDetection||l.iOSEdgeSwipeDetection,b=l.edgeSwipeThreshold||l.iOSEdgeSwipeThreshold;if(w&&(g<=b||g>=i.innerWidth-b)){if("prevent"!==w)return;e.preventDefault()}if(Object.assign(n,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),o.startX=g,o.startY=v,n.touchStartTime=u(),t.allowClick=!0,t.updateSize(),t.swipeDirection=void 0,l.threshold>0&&(n.allowThresholdMove=!1),"touchstart"!==p.type){let e=!0;h.is(n.focusableElements)&&(e=!1,"SELECT"===h[0].nodeName&&(n.isTouched=!1)),s.activeElement&&d(s.activeElement).is(n.focusableElements)&&s.activeElement!==h[0]&&s.activeElement.blur();const a=e&&t.allowTouchMove&&l.touchStartPreventDefault;!l.touchStartForcePreventDefault&&!a||h[0].isContentEditable||p.preventDefault()}t.params.freeMode&&t.params.freeMode.enabled&&t.freeMode&&t.animating&&!l.cssMode&&t.freeMode.onTouchStart(),t.emit("touchStart",p)}function O(e){const t=a(),s=this,i=s.touchEventsData,{params:r,touches:n,rtlTranslate:l,enabled:o}=s;if(!o)return;let c=e;if(c.originalEvent&&(c=c.originalEvent),!i.isTouched)return void(i.startMoving&&i.isScrolling&&s.emit("touchMoveOpposite",c));if(i.isTouchEvent&&"touchmove"!==c.type)return;const p="touchmove"===c.type&&c.targetTouches&&(c.targetTouches[0]||c.changedTouches[0]),h="touchmove"===c.type?p.pageX:c.pageX,m="touchmove"===c.type?p.pageY:c.pageY;if(c.preventedByNestedSwiper)return n.startX=h,void(n.startY=m);if(!s.allowTouchMove)return d(c.target).is(i.focusableElements)||(s.allowClick=!1),void(i.isTouched&&(Object.assign(n,{startX:h,startY:m,currentX:h,currentY:m}),i.touchStartTime=u()));if(i.isTouchEvent&&r.touchReleaseOnEdges&&!r.loop)if(s.isVertical()){if(m<n.startY&&s.translate<=s.maxTranslate()||m>n.startY&&s.translate>=s.minTranslate())return i.isTouched=!1,void(i.isMoved=!1)}else if(h<n.startX&&s.translate<=s.maxTranslate()||h>n.startX&&s.translate>=s.minTranslate())return;if(i.isTouchEvent&&t.activeElement&&c.target===t.activeElement&&d(c.target).is(i.focusableElements))return i.isMoved=!0,void(s.allowClick=!1);if(i.allowTouchCallbacks&&s.emit("touchMove",c),c.targetTouches&&c.targetTouches.length>1)return;n.currentX=h,n.currentY=m;const f=n.currentX-n.startX,g=n.currentY-n.startY;if(s.params.threshold&&Math.sqrt(f**2+g**2)<s.params.threshold)return;if(void 0===i.isScrolling){let e;s.isHorizontal()&&n.currentY===n.startY||s.isVertical()&&n.currentX===n.startX?i.isScrolling=!1:f*f+g*g>=25&&(e=180*Math.atan2(Math.abs(g),Math.abs(f))/Math.PI,i.isScrolling=s.isHorizontal()?e>r.touchAngle:90-e>r.touchAngle)}if(i.isScrolling&&s.emit("touchMoveOpposite",c),void 0===i.startMoving&&(n.currentX===n.startX&&n.currentY===n.startY||(i.startMoving=!0)),i.isScrolling)return void(i.isTouched=!1);if(!i.startMoving)return;s.allowClick=!1,!r.cssMode&&c.cancelable&&c.preventDefault(),r.touchMoveStopPropagation&&!r.nested&&c.stopPropagation(),i.isMoved||(r.loop&&!r.cssMode&&s.loopFix(),i.startTranslate=s.getTranslate(),s.setTransition(0),s.animating&&s.$wrapperEl.trigger("webkitTransitionEnd transitionend"),i.allowMomentumBounce=!1,!r.grabCursor||!0!==s.allowSlideNext&&!0!==s.allowSlidePrev||s.setGrabCursor(!0),s.emit("sliderFirstMove",c)),s.emit("sliderMove",c),i.isMoved=!0;let v=s.isHorizontal()?f:g;n.diff=v,v*=r.touchRatio,l&&(v=-v),s.swipeDirection=v>0?"prev":"next",i.currentTranslate=v+i.startTranslate;let w=!0,b=r.resistanceRatio;if(r.touchReleaseOnEdges&&(b=0),v>0&&i.currentTranslate>s.minTranslate()?(w=!1,r.resistance&&(i.currentTranslate=s.minTranslate()-1+(-s.minTranslate()+i.startTranslate+v)**b)):v<0&&i.currentTranslate<s.maxTranslate()&&(w=!1,r.resistance&&(i.currentTranslate=s.maxTranslate()+1-(s.maxTranslate()-i.startTranslate-v)**b)),w&&(c.preventedByNestedSwiper=!0),!s.allowSlideNext&&"next"===s.swipeDirection&&i.currentTranslate<i.startTranslate&&(i.currentTranslate=i.startTranslate),!s.allowSlidePrev&&"prev"===s.swipeDirection&&i.currentTranslate>i.startTranslate&&(i.currentTranslate=i.startTranslate),s.allowSlidePrev||s.allowSlideNext||(i.currentTranslate=i.startTranslate),r.threshold>0){if(!(Math.abs(v)>r.threshold||i.allowThresholdMove))return void(i.currentTranslate=i.startTranslate);if(!i.allowThresholdMove)return i.allowThresholdMove=!0,n.startX=n.currentX,n.startY=n.currentY,i.currentTranslate=i.startTranslate,void(n.diff=s.isHorizontal()?n.currentX-n.startX:n.currentY-n.startY)}r.followFinger&&!r.cssMode&&((r.freeMode&&r.freeMode.enabled&&s.freeMode||r.watchSlidesProgress)&&(s.updateActiveIndex(),s.updateSlidesClasses()),s.params.freeMode&&r.freeMode.enabled&&s.freeMode&&s.freeMode.onTouchMove(),s.updateProgress(i.currentTranslate),s.setTranslate(i.currentTranslate))}function I(e){const t=this,s=t.touchEventsData,{params:a,touches:i,rtlTranslate:r,slidesGrid:n,enabled:l}=t;if(!l)return;let o=e;if(o.originalEvent&&(o=o.originalEvent),s.allowTouchCallbacks&&t.emit("touchEnd",o),s.allowTouchCallbacks=!1,!s.isTouched)return s.isMoved&&a.grabCursor&&t.setGrabCursor(!1),s.isMoved=!1,void(s.startMoving=!1);a.grabCursor&&s.isMoved&&s.isTouched&&(!0===t.allowSlideNext||!0===t.allowSlidePrev)&&t.setGrabCursor(!1);const d=u(),c=d-s.touchStartTime;if(t.allowClick){const e=o.path||o.composedPath&&o.composedPath();t.updateClickedSlide(e&&e[0]||o.target),t.emit("tap click",o),c<300&&d-s.lastClickTime<300&&t.emit("doubleTap doubleClick",o)}if(s.lastClickTime=u(),p((()=>{t.destroyed||(t.allowClick=!0)})),!s.isTouched||!s.isMoved||!t.swipeDirection||0===i.diff||s.currentTranslate===s.startTranslate)return s.isTouched=!1,s.isMoved=!1,void(s.startMoving=!1);let h;if(s.isTouched=!1,s.isMoved=!1,s.startMoving=!1,h=a.followFinger?r?t.translate:-t.translate:-s.currentTranslate,a.cssMode)return;if(t.params.freeMode&&a.freeMode.enabled)return void t.freeMode.onTouchEnd({currentPos:h});let m=0,f=t.slidesSizesGrid[0];for(let e=0;e<n.length;e+=e<a.slidesPerGroupSkip?1:a.slidesPerGroup){const t=e<a.slidesPerGroupSkip-1?1:a.slidesPerGroup;void 0!==n[e+t]?h>=n[e]&&h<n[e+t]&&(m=e,f=n[e+t]-n[e]):h>=n[e]&&(m=e,f=n[n.length-1]-n[n.length-2])}let g=null,v=null;a.rewind&&(t.isBeginning?v=t.params.virtual&&t.params.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1:t.isEnd&&(g=0));const w=(h-n[m])/f,b=m<a.slidesPerGroupSkip-1?1:a.slidesPerGroup;if(c>a.longSwipesMs){if(!a.longSwipes)return void t.slideTo(t.activeIndex);"next"===t.swipeDirection&&(w>=a.longSwipesRatio?t.slideTo(a.rewind&&t.isEnd?g:m+b):t.slideTo(m)),"prev"===t.swipeDirection&&(w>1-a.longSwipesRatio?t.slideTo(m+b):null!==v&&w<0&&Math.abs(w)>a.longSwipesRatio?t.slideTo(v):t.slideTo(m))}else{if(!a.shortSwipes)return void t.slideTo(t.activeIndex);t.navigation&&(o.target===t.navigation.nextEl||o.target===t.navigation.prevEl)?o.target===t.navigation.nextEl?t.slideTo(m+b):t.slideTo(m):("next"===t.swipeDirection&&t.slideTo(null!==g?g:m+b),"prev"===t.swipeDirection&&t.slideTo(null!==v?v:m))}}function A(){const e=this,{params:t,el:s}=e;if(s&&0===s.offsetWidth)return;t.breakpoints&&e.setBreakpoint();const{allowSlideNext:a,allowSlidePrev:i,snapGrid:r}=e;e.allowSlideNext=!0,e.allowSlidePrev=!0,e.updateSize(),e.updateSlides(),e.updateSlidesClasses(),("auto"===t.slidesPerView||t.slidesPerView>1)&&e.isEnd&&!e.isBeginning&&!e.params.centeredSlides?e.slideTo(e.slides.length-1,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),e.autoplay&&e.autoplay.running&&e.autoplay.paused&&e.autoplay.run(),e.allowSlidePrev=i,e.allowSlideNext=a,e.params.watchOverflow&&r!==e.snapGrid&&e.checkOverflow()}function D(e){const t=this;t.enabled&&(t.allowClick||(t.params.preventClicks&&e.preventDefault(),t.params.preventClicksPropagation&&t.animating&&(e.stopPropagation(),e.stopImmediatePropagation())))}function G(){const e=this,{wrapperEl:t,rtlTranslate:s,enabled:a}=e;if(!a)return;let i;e.previousTranslate=e.translate,e.isHorizontal()?e.translate=-t.scrollLeft:e.translate=-t.scrollTop,0===e.translate&&(e.translate=0),e.updateActiveIndex(),e.updateSlidesClasses();const r=e.maxTranslate()-e.minTranslate();i=0===r?0:(e.translate-e.minTranslate())/r,i!==e.progress&&e.updateProgress(s?-e.translate:e.translate),e.emit("setTranslate",e.translate,!1)}let N=!1;function B(){}const H=(e,t)=>{const s=a(),{params:i,touchEvents:r,el:n,wrapperEl:l,device:o,support:d}=e,c=!!i.nested,p="on"===t?"addEventListener":"removeEventListener",u=t;if(d.touch){const t=!("touchstart"!==r.start||!d.passiveListener||!i.passiveListeners)&&{passive:!0,capture:!1};n[p](r.start,e.onTouchStart,t),n[p](r.move,e.onTouchMove,d.passiveListener?{passive:!1,capture:c}:c),n[p](r.end,e.onTouchEnd,t),r.cancel&&n[p](r.cancel,e.onTouchEnd,t)}else n[p](r.start,e.onTouchStart,!1),s[p](r.move,e.onTouchMove,c),s[p](r.end,e.onTouchEnd,!1);(i.preventClicks||i.preventClicksPropagation)&&n[p]("click",e.onClick,!0),i.cssMode&&l[p]("scroll",e.onScroll),i.updateOnWindowResize?e[u](o.ios||o.android?"resize orientationchange observerUpdate":"resize observerUpdate",A,!0):e[u]("observerUpdate",A,!0)};var X={attachEvents:function(){const e=this,t=a(),{params:s,support:i}=e;e.onTouchStart=L.bind(e),e.onTouchMove=O.bind(e),e.onTouchEnd=I.bind(e),s.cssMode&&(e.onScroll=G.bind(e)),e.onClick=D.bind(e),i.touch&&!N&&(t.addEventListener("touchstart",B),N=!0),H(e,"on")},detachEvents:function(){H(this,"off")}};const Y=(e,t)=>e.grid&&t.grid&&t.grid.rows>1;var R={addClasses:function(){const e=this,{classNames:t,params:s,rtl:a,$el:i,device:r,support:n}=e,l=function(e,t){const s=[];return e.forEach((e=>{"object"==typeof e?Object.keys(e).forEach((a=>{e[a]&&s.push(t+a)})):"string"==typeof e&&s.push(t+e)})),s}(["initialized",s.direction,{"pointer-events":!n.touch},{"free-mode":e.params.freeMode&&s.freeMode.enabled},{autoheight:s.autoHeight},{rtl:a},{grid:s.grid&&s.grid.rows>1},{"grid-column":s.grid&&s.grid.rows>1&&"column"===s.grid.fill},{android:r.android},{ios:r.ios},{"css-mode":s.cssMode},{centered:s.cssMode&&s.centeredSlides},{"watch-progress":s.watchSlidesProgress}],s.containerModifierClass);t.push(...l),i.addClass([...t].join(" ")),e.emitContainerClasses()},removeClasses:function(){const{$el:e,classNames:t}=this;e.removeClass(t.join(" ")),this.emitContainerClasses()}};var W={init:!0,direction:"horizontal",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:0,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,preloadImages:!0,updateOnImagesReady:!0,loop:!1,loopAdditionalSlides:0,loopedSlides:null,loopedSlidesLimit:!0,loopFillGroupWithBlank:!1,loopPreventsSlide:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-invisible-blank",slideActiveClass:"swiper-slide-active",slideDuplicateActiveClass:"swiper-slide-duplicate-active",slideVisibleClass:"swiper-slide-visible",slideDuplicateClass:"swiper-slide-duplicate",slideNextClass:"swiper-slide-next",slideDuplicateNextClass:"swiper-slide-duplicate-next",slidePrevClass:"swiper-slide-prev",slideDuplicatePrevClass:"swiper-slide-duplicate-prev",wrapperClass:"swiper-wrapper",runCallbacksOnInit:!0,_emitClasses:!1};function j(e,t){return function(s){void 0===s&&(s={});const a=Object.keys(s)[0],i=s[a];"object"==typeof i&&null!==i?(["navigation","pagination","scrollbar"].indexOf(a)>=0&&!0===e[a]&&(e[a]={auto:!0}),a in e&&"enabled"in i?(!0===e[a]&&(e[a]={enabled:!0}),"object"!=typeof e[a]||"enabled"in e[a]||(e[a].enabled=!0),e[a]||(e[a]={enabled:!1}),g(t,s)):g(t,s)):g(t,s)}}const q={eventsEmitter:$,update:S,translate:M,transition:{setTransition:function(e,t){const s=this;s.params.cssMode||s.$wrapperEl.transition(e),s.emit("setTransition",e,t)},transitionStart:function(e,t){void 0===e&&(e=!0);const s=this,{params:a}=s;a.cssMode||(a.autoHeight&&s.updateAutoHeight(),P({swiper:s,runCallbacks:e,direction:t,step:"Start"}))},transitionEnd:function(e,t){void 0===e&&(e=!0);const s=this,{params:a}=s;s.animating=!1,a.cssMode||(s.setTransition(0),P({swiper:s,runCallbacks:e,direction:t,step:"End"}))}},slide:k,loop:z,grabCursor:{setGrabCursor:function(e){const t=this;if(t.support.touch||!t.params.simulateTouch||t.params.watchOverflow&&t.isLocked||t.params.cssMode)return;const s="container"===t.params.touchEventsTarget?t.el:t.wrapperEl;s.style.cursor="move",s.style.cursor=e?"grabbing":"grab"},unsetGrabCursor:function(){const e=this;e.support.touch||e.params.watchOverflow&&e.isLocked||e.params.cssMode||(e["container"===e.params.touchEventsTarget?"el":"wrapperEl"].style.cursor="")}},events:X,breakpoints:{setBreakpoint:function(){const e=this,{activeIndex:t,initialized:s,loopedSlides:a=0,params:i,$el:r}=e,n=i.breakpoints;if(!n||n&&0===Object.keys(n).length)return;const l=e.getBreakpoint(n,e.params.breakpointsBase,e.el);if(!l||e.currentBreakpoint===l)return;const o=(l in n?n[l]:void 0)||e.originalParams,d=Y(e,i),c=Y(e,o),p=i.enabled;d&&!c?(r.removeClass(`${i.containerModifierClass}grid ${i.containerModifierClass}grid-column`),e.emitContainerClasses()):!d&&c&&(r.addClass(`${i.containerModifierClass}grid`),(o.grid.fill&&"column"===o.grid.fill||!o.grid.fill&&"column"===i.grid.fill)&&r.addClass(`${i.containerModifierClass}grid-column`),e.emitContainerClasses()),["navigation","pagination","scrollbar"].forEach((t=>{const s=i[t]&&i[t].enabled,a=o[t]&&o[t].enabled;s&&!a&&e[t].disable(),!s&&a&&e[t].enable()}));const u=o.direction&&o.direction!==i.direction,h=i.loop&&(o.slidesPerView!==i.slidesPerView||u);u&&s&&e.changeDirection(),g(e.params,o);const m=e.params.enabled;Object.assign(e,{allowTouchMove:e.params.allowTouchMove,allowSlideNext:e.params.allowSlideNext,allowSlidePrev:e.params.allowSlidePrev}),p&&!m?e.disable():!p&&m&&e.enable(),e.currentBreakpoint=l,e.emit("_beforeBreakpoint",o),h&&s&&(e.loopDestroy(),e.loopCreate(),e.updateSlides(),e.slideTo(t-a+e.loopedSlides,0,!1)),e.emit("breakpoint",o)},getBreakpoint:function(e,t,s){if(void 0===t&&(t="window"),!e||"container"===t&&!s)return;let a=!1;const i=r(),n="window"===t?i.innerHeight:s.clientHeight,l=Object.keys(e).map((e=>{if("string"==typeof e&&0===e.indexOf("@")){const t=parseFloat(e.substr(1));return{value:n*t,point:e}}return{value:e,point:e}}));l.sort(((e,t)=>parseInt(e.value,10)-parseInt(t.value,10)));for(let e=0;e<l.length;e+=1){const{point:r,value:n}=l[e];"window"===t?i.matchMedia(`(min-width: ${n}px)`).matches&&(a=r):n<=s.clientWidth&&(a=r)}return a||"max"}},checkOverflow:{checkOverflow:function(){const e=this,{isLocked:t,params:s}=e,{slidesOffsetBefore:a}=s;if(a){const t=e.slides.length-1,s=e.slidesGrid[t]+e.slidesSizesGrid[t]+2*a;e.isLocked=e.size>s}else e.isLocked=1===e.snapGrid.length;!0===s.allowSlideNext&&(e.allowSlideNext=!e.isLocked),!0===s.allowSlidePrev&&(e.allowSlidePrev=!e.isLocked),t&&t!==e.isLocked&&(e.isEnd=!1),t!==e.isLocked&&e.emit(e.isLocked?"lock":"unlock")}},classes:R,images:{loadImage:function(e,t,s,a,i,n){const l=r();let o;function c(){n&&n()}d(e).parent("picture")[0]||e.complete&&i?c():t?(o=new l.Image,o.onload=c,o.onerror=c,a&&(o.sizes=a),s&&(o.srcset=s),t&&(o.src=t)):c()},preloadImages:function(){const e=this;function t(){null!=e&&e&&!e.destroyed&&(void 0!==e.imagesLoaded&&(e.imagesLoaded+=1),e.imagesLoaded===e.imagesToLoad.length&&(e.params.updateOnImagesReady&&e.update(),e.emit("imagesReady")))}e.imagesToLoad=e.$el.find("img");for(let s=0;s<e.imagesToLoad.length;s+=1){const a=e.imagesToLoad[s];e.loadImage(a,a.currentSrc||a.getAttribute("src"),a.srcset||a.getAttribute("srcset"),a.sizes||a.getAttribute("sizes"),!0,t)}}}},_={};class V{constructor(){let e,t;for(var s=arguments.length,a=new Array(s),i=0;i<s;i++)a[i]=arguments[i];if(1===a.length&&a[0].constructor&&"Object"===Object.prototype.toString.call(a[0]).slice(8,-1)?t=a[0]:[e,t]=a,t||(t={}),t=g({},t),e&&!t.el&&(t.el=e),t.el&&d(t.el).length>1){const e=[];return d(t.el).each((s=>{const a=g({},t,{el:s});e.push(new V(a))})),e}const r=this;r.__swiper__=!0,r.support=E(),r.device=C({userAgent:t.userAgent}),r.browser=T(),r.eventsListeners={},r.eventsAnyListeners=[],r.modules=[...r.__modules__],t.modules&&Array.isArray(t.modules)&&r.modules.push(...t.modules);const n={};r.modules.forEach((e=>{e({swiper:r,extendParams:j(t,n),on:r.on.bind(r),once:r.once.bind(r),off:r.off.bind(r),emit:r.emit.bind(r)})}));const l=g({},W,n);return r.params=g({},l,_,t),r.originalParams=g({},r.params),r.passedParams=g({},t),r.params&&r.params.on&&Object.keys(r.params.on).forEach((e=>{r.on(e,r.params.on[e])})),r.params&&r.params.onAny&&r.onAny(r.params.onAny),r.$=d,Object.assign(r,{enabled:r.params.enabled,el:e,classNames:[],slides:d(),slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal:()=>"horizontal"===r.params.direction,isVertical:()=>"vertical"===r.params.direction,activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,allowSlideNext:r.params.allowSlideNext,allowSlidePrev:r.params.allowSlidePrev,touchEvents:function(){const e=["touchstart","touchmove","touchend","touchcancel"],t=["pointerdown","pointermove","pointerup"];return r.touchEventsTouch={start:e[0],move:e[1],end:e[2],cancel:e[3]},r.touchEventsDesktop={start:t[0],move:t[1],end:t[2]},r.support.touch||!r.params.simulateTouch?r.touchEventsTouch:r.touchEventsDesktop}(),touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:r.params.focusableElements,lastClickTime:u(),clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,isTouchEvent:void 0,startMoving:void 0},allowClick:!0,allowTouchMove:r.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),r.emit("_swiper"),r.params.init&&r.init(),r}enable(){const e=this;e.enabled||(e.enabled=!0,e.params.grabCursor&&e.setGrabCursor(),e.emit("enable"))}disable(){const e=this;e.enabled&&(e.enabled=!1,e.params.grabCursor&&e.unsetGrabCursor(),e.emit("disable"))}setProgress(e,t){const s=this;e=Math.min(Math.max(e,0),1);const a=s.minTranslate(),i=(s.maxTranslate()-a)*e+a;s.translateTo(i,void 0===t?0:t),s.updateActiveIndex(),s.updateSlidesClasses()}emitContainerClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const t=e.el.className.split(" ").filter((t=>0===t.indexOf("swiper")||0===t.indexOf(e.params.containerModifierClass)));e.emit("_containerClasses",t.join(" "))}getSlideClasses(e){const t=this;return t.destroyed?"":e.className.split(" ").filter((e=>0===e.indexOf("swiper-slide")||0===e.indexOf(t.params.slideClass))).join(" ")}emitSlidesClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const t=[];e.slides.each((s=>{const a=e.getSlideClasses(s);t.push({slideEl:s,classNames:a}),e.emit("_slideClass",s,a)})),e.emit("_slideClasses",t)}slidesPerViewDynamic(e,t){void 0===e&&(e="current"),void 0===t&&(t=!1);const{params:s,slides:a,slidesGrid:i,slidesSizesGrid:r,size:n,activeIndex:l}=this;let o=1;if(s.centeredSlides){let e,t=a[l].swiperSlideSize;for(let s=l+1;s<a.length;s+=1)a[s]&&!e&&(t+=a[s].swiperSlideSize,o+=1,t>n&&(e=!0));for(let s=l-1;s>=0;s-=1)a[s]&&!e&&(t+=a[s].swiperSlideSize,o+=1,t>n&&(e=!0))}else if("current"===e)for(let e=l+1;e<a.length;e+=1){(t?i[e]+r[e]-i[l]<n:i[e]-i[l]<n)&&(o+=1)}else for(let e=l-1;e>=0;e-=1){i[l]-i[e]<n&&(o+=1)}return o}update(){const e=this;if(!e||e.destroyed)return;const{snapGrid:t,params:s}=e;function a(){const t=e.rtlTranslate?-1*e.translate:e.translate,s=Math.min(Math.max(t,e.maxTranslate()),e.minTranslate());e.setTranslate(s),e.updateActiveIndex(),e.updateSlidesClasses()}let i;s.breakpoints&&e.setBreakpoint(),e.updateSize(),e.updateSlides(),e.updateProgress(),e.updateSlidesClasses(),e.params.freeMode&&e.params.freeMode.enabled?(a(),e.params.autoHeight&&e.updateAutoHeight()):(i=("auto"===e.params.slidesPerView||e.params.slidesPerView>1)&&e.isEnd&&!e.params.centeredSlides?e.slideTo(e.slides.length-1,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),i||a()),s.watchOverflow&&t!==e.snapGrid&&e.checkOverflow(),e.emit("update")}changeDirection(e,t){void 0===t&&(t=!0);const s=this,a=s.params.direction;return e||(e="horizontal"===a?"vertical":"horizontal"),e===a||"horizontal"!==e&&"vertical"!==e||(s.$el.removeClass(`${s.params.containerModifierClass}${a}`).addClass(`${s.params.containerModifierClass}${e}`),s.emitContainerClasses(),s.params.direction=e,s.slides.each((t=>{"vertical"===e?t.style.width="":t.style.height=""})),s.emit("changeDirection"),t&&s.update()),s}changeLanguageDirection(e){const t=this;t.rtl&&"rtl"===e||!t.rtl&&"ltr"===e||(t.rtl="rtl"===e,t.rtlTranslate="horizontal"===t.params.direction&&t.rtl,t.rtl?(t.$el.addClass(`${t.params.containerModifierClass}rtl`),t.el.dir="rtl"):(t.$el.removeClass(`${t.params.containerModifierClass}rtl`),t.el.dir="ltr"),t.update())}mount(e){const t=this;if(t.mounted)return!0;const s=d(e||t.params.el);if(!(e=s[0]))return!1;e.swiper=t;const i=()=>`.${(t.params.wrapperClass||"").trim().split(" ").join(".")}`;let r=(()=>{if(e&&e.shadowRoot&&e.shadowRoot.querySelector){const t=d(e.shadowRoot.querySelector(i()));return t.children=e=>s.children(e),t}return s.children?s.children(i()):d(s).children(i())})();if(0===r.length&&t.params.createElements){const e=a().createElement("div");r=d(e),e.className=t.params.wrapperClass,s.append(e),s.children(`.${t.params.slideClass}`).each((e=>{r.append(e)}))}return Object.assign(t,{$el:s,el:e,$wrapperEl:r,wrapperEl:r[0],mounted:!0,rtl:"rtl"===e.dir.toLowerCase()||"rtl"===s.css("direction"),rtlTranslate:"horizontal"===t.params.direction&&("rtl"===e.dir.toLowerCase()||"rtl"===s.css("direction")),wrongRTL:"-webkit-box"===r.css("display")}),!0}init(e){const t=this;if(t.initialized)return t;return!1===t.mount(e)||(t.emit("beforeInit"),t.params.breakpoints&&t.setBreakpoint(),t.addClasses(),t.params.loop&&t.loopCreate(),t.updateSize(),t.updateSlides(),t.params.watchOverflow&&t.checkOverflow(),t.params.grabCursor&&t.enabled&&t.setGrabCursor(),t.params.preloadImages&&t.preloadImages(),t.params.loop?t.slideTo(t.params.initialSlide+t.loopedSlides,0,t.params.runCallbacksOnInit,!1,!0):t.slideTo(t.params.initialSlide,0,t.params.runCallbacksOnInit,!1,!0),t.attachEvents(),t.initialized=!0,t.emit("init"),t.emit("afterInit")),t}destroy(e,t){void 0===e&&(e=!0),void 0===t&&(t=!0);const s=this,{params:a,$el:i,$wrapperEl:r,slides:n}=s;return void 0===s.params||s.destroyed||(s.emit("beforeDestroy"),s.initialized=!1,s.detachEvents(),a.loop&&s.loopDestroy(),t&&(s.removeClasses(),i.removeAttr("style"),r.removeAttr("style"),n&&n.length&&n.removeClass([a.slideVisibleClass,a.slideActiveClass,a.slideNextClass,a.slidePrevClass].join(" ")).removeAttr("style").removeAttr("data-swiper-slide-index")),s.emit("destroy"),Object.keys(s.eventsListeners).forEach((e=>{s.off(e)})),!1!==e&&(s.$el[0].swiper=null,function(e){const t=e;Object.keys(t).forEach((e=>{try{t[e]=null}catch(e){}try{delete t[e]}catch(e){}}))}(s)),s.destroyed=!0),null}static extendDefaults(e){g(_,e)}static get extendedDefaults(){return _}static get defaults(){return W}static installModule(e){V.prototype.__modules__||(V.prototype.__modules__=[]);const t=V.prototype.__modules__;"function"==typeof e&&t.indexOf(e)<0&&t.push(e)}static use(e){return Array.isArray(e)?(e.forEach((e=>V.installModule(e))),V):(V.installModule(e),V)}}function F(e,t,s,i){const r=a();return e.params.createElements&&Object.keys(i).forEach((a=>{if(!s[a]&&!0===s.auto){let n=e.$el.children(`.${i[a]}`)[0];n||(n=r.createElement("div"),n.className=i[a],e.$el.append(n)),s[a]=n,t[a]=n}})),s}function U(e){return void 0===e&&(e=""),`.${e.trim().replace(/([\.:!\/])/g,"\\$1").replace(/ /g,".")}`}function K(e){const t=this,{$wrapperEl:s,params:a}=t;if(a.loop&&t.loopDestroy(),"object"==typeof e&&"length"in e)for(let t=0;t<e.length;t+=1)e[t]&&s.append(e[t]);else s.append(e);a.loop&&t.loopCreate(),a.observer||t.update()}function Z(e){const t=this,{params:s,$wrapperEl:a,activeIndex:i}=t;s.loop&&t.loopDestroy();let r=i+1;if("object"==typeof e&&"length"in e){for(let t=0;t<e.length;t+=1)e[t]&&a.prepend(e[t]);r=i+e.length}else a.prepend(e);s.loop&&t.loopCreate(),s.observer||t.update(),t.slideTo(r,0,!1)}function Q(e,t){const s=this,{$wrapperEl:a,params:i,activeIndex:r}=s;let n=r;i.loop&&(n-=s.loopedSlides,s.loopDestroy(),s.slides=a.children(`.${i.slideClass}`));const l=s.slides.length;if(e<=0)return void s.prependSlide(t);if(e>=l)return void s.appendSlide(t);let o=n>e?n+1:n;const d=[];for(let t=l-1;t>=e;t-=1){const e=s.slides.eq(t);e.remove(),d.unshift(e)}if("object"==typeof t&&"length"in t){for(let e=0;e<t.length;e+=1)t[e]&&a.append(t[e]);o=n>e?n+t.length:n}else a.append(t);for(let e=0;e<d.length;e+=1)a.append(d[e]);i.loop&&s.loopCreate(),i.observer||s.update(),i.loop?s.slideTo(o+s.loopedSlides,0,!1):s.slideTo(o,0,!1)}function J(e){const t=this,{params:s,$wrapperEl:a,activeIndex:i}=t;let r=i;s.loop&&(r-=t.loopedSlides,t.loopDestroy(),t.slides=a.children(`.${s.slideClass}`));let n,l=r;if("object"==typeof e&&"length"in e){for(let s=0;s<e.length;s+=1)n=e[s],t.slides[n]&&t.slides.eq(n).remove(),n<l&&(l-=1);l=Math.max(l,0)}else n=e,t.slides[n]&&t.slides.eq(n).remove(),n<l&&(l-=1),l=Math.max(l,0);s.loop&&t.loopCreate(),s.observer||t.update(),s.loop?t.slideTo(l+t.loopedSlides,0,!1):t.slideTo(l,0,!1)}function ee(){const e=this,t=[];for(let s=0;s<e.slides.length;s+=1)t.push(s);e.removeSlide(t)}function te(e){const{effect:t,swiper:s,on:a,setTranslate:i,setTransition:r,overwriteParams:n,perspective:l,recreateShadows:o,getEffectParams:d}=e;let c;a("beforeInit",(()=>{if(s.params.effect!==t)return;s.classNames.push(`${s.params.containerModifierClass}${t}`),l&&l()&&s.classNames.push(`${s.params.containerModifierClass}3d`);const e=n?n():{};Object.assign(s.params,e),Object.assign(s.originalParams,e)})),a("setTranslate",(()=>{s.params.effect===t&&i()})),a("setTransition",((e,a)=>{s.params.effect===t&&r(a)})),a("transitionEnd",(()=>{if(s.params.effect===t&&o){if(!d||!d().slideShadows)return;s.slides.each((e=>{s.$(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").remove()})),o()}})),a("virtualUpdate",(()=>{s.params.effect===t&&(s.slides.length||(c=!0),requestAnimationFrame((()=>{c&&s.slides&&s.slides.length&&(i(),c=!1)})))}))}function se(e,t){return e.transformEl?t.find(e.transformEl).css({"backface-visibility":"hidden","-webkit-backface-visibility":"hidden"}):t}function ae(e){let{swiper:t,duration:s,transformEl:a,allSlides:i}=e;const{slides:r,activeIndex:n,$wrapperEl:l}=t;if(t.params.virtualTranslate&&0!==s){let e,s=!1;e=i?a?r.find(a):r:a?r.eq(n).find(a):r.eq(n),e.transitionEnd((()=>{if(s)return;if(!t||t.destroyed)return;s=!0,t.animating=!1;const e=["webkitTransitionEnd","transitionend"];for(let t=0;t<e.length;t+=1)l.trigger(e[t])}))}}function ie(e,t,s){const a="swiper-slide-shadow"+(s?`-${s}`:""),i=e.transformEl?t.find(e.transformEl):t;let r=i.children(`.${a}`);return r.length||(r=d(`<div class="swiper-slide-shadow${s?`-${s}`:""}"></div>`),i.append(r)),r}Object.keys(q).forEach((e=>{Object.keys(q[e]).forEach((t=>{V.prototype[t]=q[e][t]}))})),V.use([function(e){let{swiper:t,on:s,emit:a}=e;const i=r();let n=null,l=null;const o=()=>{t&&!t.destroyed&&t.initialized&&(a("beforeResize"),a("resize"))},d=()=>{t&&!t.destroyed&&t.initialized&&a("orientationchange")};s("init",(()=>{t.params.resizeObserver&&void 0!==i.ResizeObserver?t&&!t.destroyed&&t.initialized&&(n=new ResizeObserver((e=>{l=i.requestAnimationFrame((()=>{const{width:s,height:a}=t;let i=s,r=a;e.forEach((e=>{let{contentBoxSize:s,contentRect:a,target:n}=e;n&&n!==t.el||(i=a?a.width:(s[0]||s).inlineSize,r=a?a.height:(s[0]||s).blockSize)})),i===s&&r===a||o()}))})),n.observe(t.el)):(i.addEventListener("resize",o),i.addEventListener("orientationchange",d))})),s("destroy",(()=>{l&&i.cancelAnimationFrame(l),n&&n.unobserve&&t.el&&(n.unobserve(t.el),n=null),i.removeEventListener("resize",o),i.removeEventListener("orientationchange",d)}))},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=[],l=r(),o=function(e,t){void 0===t&&(t={});const s=new(l.MutationObserver||l.WebkitMutationObserver)((e=>{if(1===e.length)return void i("observerUpdate",e[0]);const t=function(){i("observerUpdate",e[0])};l.requestAnimationFrame?l.requestAnimationFrame(t):l.setTimeout(t,0)}));s.observe(e,{attributes:void 0===t.attributes||t.attributes,childList:void 0===t.childList||t.childList,characterData:void 0===t.characterData||t.characterData}),n.push(s)};s({observer:!1,observeParents:!1,observeSlideChildren:!1}),a("init",(()=>{if(t.params.observer){if(t.params.observeParents){const e=t.$el.parents();for(let t=0;t<e.length;t+=1)o(e[t])}o(t.$el[0],{childList:t.params.observeSlideChildren}),o(t.$wrapperEl[0],{attributes:!1})}})),a("destroy",(()=>{n.forEach((e=>{e.disconnect()})),n.splice(0,n.length)}))}]);const re=[function(e){let t,{swiper:s,extendParams:a,on:i,emit:r}=e;function n(e,t){const a=s.params.virtual;if(a.cache&&s.virtual.cache[t])return s.virtual.cache[t];const i=a.renderSlide?d(a.renderSlide.call(s,e,t)):d(`<div class="${s.params.slideClass}" data-swiper-slide-index="${t}">${e}</div>`);return i.attr("data-swiper-slide-index")||i.attr("data-swiper-slide-index",t),a.cache&&(s.virtual.cache[t]=i),i}function l(e){const{slidesPerView:t,slidesPerGroup:a,centeredSlides:i}=s.params,{addSlidesBefore:l,addSlidesAfter:o}=s.params.virtual,{from:d,to:c,slides:p,slidesGrid:u,offset:h}=s.virtual;s.params.cssMode||s.updateActiveIndex();const m=s.activeIndex||0;let f,g,v;f=s.rtlTranslate?"right":s.isHorizontal()?"left":"top",i?(g=Math.floor(t/2)+a+o,v=Math.floor(t/2)+a+l):(g=t+(a-1)+o,v=a+l);const w=Math.max((m||0)-v,0),b=Math.min((m||0)+g,p.length-1),x=(s.slidesGrid[w]||0)-(s.slidesGrid[0]||0);function y(){s.updateSlides(),s.updateProgress(),s.updateSlidesClasses(),s.lazy&&s.params.lazy.enabled&&s.lazy.load(),r("virtualUpdate")}if(Object.assign(s.virtual,{from:w,to:b,offset:x,slidesGrid:s.slidesGrid}),d===w&&c===b&&!e)return s.slidesGrid!==u&&x!==h&&s.slides.css(f,`${x}px`),s.updateProgress(),void r("virtualUpdate");if(s.params.virtual.renderExternal)return s.params.virtual.renderExternal.call(s,{offset:x,from:w,to:b,slides:function(){const e=[];for(let t=w;t<=b;t+=1)e.push(p[t]);return e}()}),void(s.params.virtual.renderExternalUpdate?y():r("virtualUpdate"));const E=[],C=[];if(e)s.$wrapperEl.find(`.${s.params.slideClass}`).remove();else for(let e=d;e<=c;e+=1)(e<w||e>b)&&s.$wrapperEl.find(`.${s.params.slideClass}[data-swiper-slide-index="${e}"]`).remove();for(let t=0;t<p.length;t+=1)t>=w&&t<=b&&(void 0===c||e?C.push(t):(t>c&&C.push(t),t<d&&E.push(t)));C.forEach((e=>{s.$wrapperEl.append(n(p[e],e))})),E.sort(((e,t)=>t-e)).forEach((e=>{s.$wrapperEl.prepend(n(p[e],e))})),s.$wrapperEl.children(".swiper-slide").css(f,`${x}px`),y()}a({virtual:{enabled:!1,slides:[],cache:!0,renderSlide:null,renderExternal:null,renderExternalUpdate:!0,addSlidesBefore:0,addSlidesAfter:0}}),s.virtual={cache:{},from:void 0,to:void 0,slides:[],offset:0,slidesGrid:[]},i("beforeInit",(()=>{s.params.virtual.enabled&&(s.virtual.slides=s.params.virtual.slides,s.classNames.push(`${s.params.containerModifierClass}virtual`),s.params.watchSlidesProgress=!0,s.originalParams.watchSlidesProgress=!0,s.params.initialSlide||l())})),i("setTranslate",(()=>{s.params.virtual.enabled&&(s.params.cssMode&&!s._immediateVirtual?(clearTimeout(t),t=setTimeout((()=>{l()}),100)):l())})),i("init update resize",(()=>{s.params.virtual.enabled&&s.params.cssMode&&v(s.wrapperEl,"--swiper-virtual-size",`${s.virtualSize}px`)})),Object.assign(s.virtual,{appendSlide:function(e){if("object"==typeof e&&"length"in e)for(let t=0;t<e.length;t+=1)e[t]&&s.virtual.slides.push(e[t]);else s.virtual.slides.push(e);l(!0)},prependSlide:function(e){const t=s.activeIndex;let a=t+1,i=1;if(Array.isArray(e)){for(let t=0;t<e.length;t+=1)e[t]&&s.virtual.slides.unshift(e[t]);a=t+e.length,i=e.length}else s.virtual.slides.unshift(e);if(s.params.virtual.cache){const e=s.virtual.cache,t={};Object.keys(e).forEach((s=>{const a=e[s],r=a.attr("data-swiper-slide-index");r&&a.attr("data-swiper-slide-index",parseInt(r,10)+i),t[parseInt(s,10)+i]=a})),s.virtual.cache=t}l(!0),s.slideTo(a,0)},removeSlide:function(e){if(null==e)return;let t=s.activeIndex;if(Array.isArray(e))for(let a=e.length-1;a>=0;a-=1)s.virtual.slides.splice(e[a],1),s.params.virtual.cache&&delete s.virtual.cache[e[a]],e[a]<t&&(t-=1),t=Math.max(t,0);else s.virtual.slides.splice(e,1),s.params.virtual.cache&&delete s.virtual.cache[e],e<t&&(t-=1),t=Math.max(t,0);l(!0),s.slideTo(t,0)},removeAllSlides:function(){s.virtual.slides=[],s.params.virtual.cache&&(s.virtual.cache={}),l(!0),s.slideTo(0,0)},update:l})},function(e){let{swiper:t,extendParams:s,on:i,emit:n}=e;const l=a(),o=r();function c(e){if(!t.enabled)return;const{rtlTranslate:s}=t;let a=e;a.originalEvent&&(a=a.originalEvent);const i=a.keyCode||a.charCode,r=t.params.keyboard.pageUpDown,d=r&&33===i,c=r&&34===i,p=37===i,u=39===i,h=38===i,m=40===i;if(!t.allowSlideNext&&(t.isHorizontal()&&u||t.isVertical()&&m||c))return!1;if(!t.allowSlidePrev&&(t.isHorizontal()&&p||t.isVertical()&&h||d))return!1;if(!(a.shiftKey||a.altKey||a.ctrlKey||a.metaKey||l.activeElement&&l.activeElement.nodeName&&("input"===l.activeElement.nodeName.toLowerCase()||"textarea"===l.activeElement.nodeName.toLowerCase()))){if(t.params.keyboard.onlyInViewport&&(d||c||p||u||h||m)){let e=!1;if(t.$el.parents(`.${t.params.slideClass}`).length>0&&0===t.$el.parents(`.${t.params.slideActiveClass}`).length)return;const a=t.$el,i=a[0].clientWidth,r=a[0].clientHeight,n=o.innerWidth,l=o.innerHeight,d=t.$el.offset();s&&(d.left-=t.$el[0].scrollLeft);const c=[[d.left,d.top],[d.left+i,d.top],[d.left,d.top+r],[d.left+i,d.top+r]];for(let t=0;t<c.length;t+=1){const s=c[t];if(s[0]>=0&&s[0]<=n&&s[1]>=0&&s[1]<=l){if(0===s[0]&&0===s[1])continue;e=!0}}if(!e)return}t.isHorizontal()?((d||c||p||u)&&(a.preventDefault?a.preventDefault():a.returnValue=!1),((c||u)&&!s||(d||p)&&s)&&t.slideNext(),((d||p)&&!s||(c||u)&&s)&&t.slidePrev()):((d||c||h||m)&&(a.preventDefault?a.preventDefault():a.returnValue=!1),(c||m)&&t.slideNext(),(d||h)&&t.slidePrev()),n("keyPress",i)}}function p(){t.keyboard.enabled||(d(l).on("keydown",c),t.keyboard.enabled=!0)}function u(){t.keyboard.enabled&&(d(l).off("keydown",c),t.keyboard.enabled=!1)}t.keyboard={enabled:!1},s({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0}}),i("init",(()=>{t.params.keyboard.enabled&&p()})),i("destroy",(()=>{t.keyboard.enabled&&u()})),Object.assign(t.keyboard,{enable:p,disable:u})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=r();let l;s({mousewheel:{enabled:!1,releaseOnEdges:!1,invert:!1,forceToAxis:!1,sensitivity:1,eventsTarget:"container",thresholdDelta:null,thresholdTime:null}}),t.mousewheel={enabled:!1};let o,c=u();const h=[];function m(){t.enabled&&(t.mouseEntered=!0)}function f(){t.enabled&&(t.mouseEntered=!1)}function g(e){return!(t.params.mousewheel.thresholdDelta&&e.delta<t.params.mousewheel.thresholdDelta)&&(!(t.params.mousewheel.thresholdTime&&u()-c<t.params.mousewheel.thresholdTime)&&(e.delta>=6&&u()-c<60||(e.direction<0?t.isEnd&&!t.params.loop||t.animating||(t.slideNext(),i("scroll",e.raw)):t.isBeginning&&!t.params.loop||t.animating||(t.slidePrev(),i("scroll",e.raw)),c=(new n.Date).getTime(),!1)))}function v(e){let s=e,a=!0;if(!t.enabled)return;const r=t.params.mousewheel;t.params.cssMode&&s.preventDefault();let n=t.$el;if("container"!==t.params.mousewheel.eventsTarget&&(n=d(t.params.mousewheel.eventsTarget)),!t.mouseEntered&&!n[0].contains(s.target)&&!r.releaseOnEdges)return!0;s.originalEvent&&(s=s.originalEvent);let c=0;const m=t.rtlTranslate?-1:1,f=function(e){let t=0,s=0,a=0,i=0;return"detail"in e&&(s=e.detail),"wheelDelta"in e&&(s=-e.wheelDelta/120),"wheelDeltaY"in e&&(s=-e.wheelDeltaY/120),"wheelDeltaX"in e&&(t=-e.wheelDeltaX/120),"axis"in e&&e.axis===e.HORIZONTAL_AXIS&&(t=s,s=0),a=10*t,i=10*s,"deltaY"in e&&(i=e.deltaY),"deltaX"in e&&(a=e.deltaX),e.shiftKey&&!a&&(a=i,i=0),(a||i)&&e.deltaMode&&(1===e.deltaMode?(a*=40,i*=40):(a*=800,i*=800)),a&&!t&&(t=a<1?-1:1),i&&!s&&(s=i<1?-1:1),{spinX:t,spinY:s,pixelX:a,pixelY:i}}(s);if(r.forceToAxis)if(t.isHorizontal()){if(!(Math.abs(f.pixelX)>Math.abs(f.pixelY)))return!0;c=-f.pixelX*m}else{if(!(Math.abs(f.pixelY)>Math.abs(f.pixelX)))return!0;c=-f.pixelY}else c=Math.abs(f.pixelX)>Math.abs(f.pixelY)?-f.pixelX*m:-f.pixelY;if(0===c)return!0;r.invert&&(c=-c);let v=t.getTranslate()+c*r.sensitivity;if(v>=t.minTranslate()&&(v=t.minTranslate()),v<=t.maxTranslate()&&(v=t.maxTranslate()),a=!!t.params.loop||!(v===t.minTranslate()||v===t.maxTranslate()),a&&t.params.nested&&s.stopPropagation(),t.params.freeMode&&t.params.freeMode.enabled){const e={time:u(),delta:Math.abs(c),direction:Math.sign(c)},a=o&&e.time<o.time+500&&e.delta<=o.delta&&e.direction===o.direction;if(!a){o=void 0,t.params.loop&&t.loopFix();let n=t.getTranslate()+c*r.sensitivity;const d=t.isBeginning,u=t.isEnd;if(n>=t.minTranslate()&&(n=t.minTranslate()),n<=t.maxTranslate()&&(n=t.maxTranslate()),t.setTransition(0),t.setTranslate(n),t.updateProgress(),t.updateActiveIndex(),t.updateSlidesClasses(),(!d&&t.isBeginning||!u&&t.isEnd)&&t.updateSlidesClasses(),t.params.freeMode.sticky){clearTimeout(l),l=void 0,h.length>=15&&h.shift();const s=h.length?h[h.length-1]:void 0,a=h[0];if(h.push(e),s&&(e.delta>s.delta||e.direction!==s.direction))h.splice(0);else if(h.length>=15&&e.time-a.time<500&&a.delta-e.delta>=1&&e.delta<=6){const s=c>0?.8:.2;o=e,h.splice(0),l=p((()=>{t.slideToClosest(t.params.speed,!0,void 0,s)}),0)}l||(l=p((()=>{o=e,h.splice(0),t.slideToClosest(t.params.speed,!0,void 0,.5)}),500))}if(a||i("scroll",s),t.params.autoplay&&t.params.autoplayDisableOnInteraction&&t.autoplay.stop(),n===t.minTranslate()||n===t.maxTranslate())return!0}}else{const s={time:u(),delta:Math.abs(c),direction:Math.sign(c),raw:e};h.length>=2&&h.shift();const a=h.length?h[h.length-1]:void 0;if(h.push(s),a?(s.direction!==a.direction||s.delta>a.delta||s.time>a.time+150)&&g(s):g(s),function(e){const s=t.params.mousewheel;if(e.direction<0){if(t.isEnd&&!t.params.loop&&s.releaseOnEdges)return!0}else if(t.isBeginning&&!t.params.loop&&s.releaseOnEdges)return!0;return!1}(s))return!0}return s.preventDefault?s.preventDefault():s.returnValue=!1,!1}function w(e){let s=t.$el;"container"!==t.params.mousewheel.eventsTarget&&(s=d(t.params.mousewheel.eventsTarget)),s[e]("mouseenter",m),s[e]("mouseleave",f),s[e]("wheel",v)}function b(){return t.params.cssMode?(t.wrapperEl.removeEventListener("wheel",v),!0):!t.mousewheel.enabled&&(w("on"),t.mousewheel.enabled=!0,!0)}function x(){return t.params.cssMode?(t.wrapperEl.addEventListener(event,v),!0):!!t.mousewheel.enabled&&(w("off"),t.mousewheel.enabled=!1,!0)}a("init",(()=>{!t.params.mousewheel.enabled&&t.params.cssMode&&x(),t.params.mousewheel.enabled&&b()})),a("destroy",(()=>{t.params.cssMode&&b(),t.mousewheel.enabled&&x()})),Object.assign(t.mousewheel,{enable:b,disable:x})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;function r(e){let s;return e&&(s=d(e),t.params.uniqueNavElements&&"string"==typeof e&&s.length>1&&1===t.$el.find(e).length&&(s=t.$el.find(e))),s}function n(e,s){const a=t.params.navigation;e&&e.length>0&&(e[s?"addClass":"removeClass"](a.disabledClass),e[0]&&"BUTTON"===e[0].tagName&&(e[0].disabled=s),t.params.watchOverflow&&t.enabled&&e[t.isLocked?"addClass":"removeClass"](a.lockClass))}function l(){if(t.params.loop)return;const{$nextEl:e,$prevEl:s}=t.navigation;n(s,t.isBeginning&&!t.params.rewind),n(e,t.isEnd&&!t.params.rewind)}function o(e){e.preventDefault(),(!t.isBeginning||t.params.loop||t.params.rewind)&&(t.slidePrev(),i("navigationPrev"))}function c(e){e.preventDefault(),(!t.isEnd||t.params.loop||t.params.rewind)&&(t.slideNext(),i("navigationNext"))}function p(){const e=t.params.navigation;if(t.params.navigation=F(t,t.originalParams.navigation,t.params.navigation,{nextEl:"swiper-button-next",prevEl:"swiper-button-prev"}),!e.nextEl&&!e.prevEl)return;const s=r(e.nextEl),a=r(e.prevEl);s&&s.length>0&&s.on("click",c),a&&a.length>0&&a.on("click",o),Object.assign(t.navigation,{$nextEl:s,nextEl:s&&s[0],$prevEl:a,prevEl:a&&a[0]}),t.enabled||(s&&s.addClass(e.lockClass),a&&a.addClass(e.lockClass))}function u(){const{$nextEl:e,$prevEl:s}=t.navigation;e&&e.length&&(e.off("click",c),e.removeClass(t.params.navigation.disabledClass)),s&&s.length&&(s.off("click",o),s.removeClass(t.params.navigation.disabledClass))}s({navigation:{nextEl:null,prevEl:null,hideOnClick:!1,disabledClass:"swiper-button-disabled",hiddenClass:"swiper-button-hidden",lockClass:"swiper-button-lock",navigationDisabledClass:"swiper-navigation-disabled"}}),t.navigation={nextEl:null,$nextEl:null,prevEl:null,$prevEl:null},a("init",(()=>{!1===t.params.navigation.enabled?h():(p(),l())})),a("toEdge fromEdge lock unlock",(()=>{l()})),a("destroy",(()=>{u()})),a("enable disable",(()=>{const{$nextEl:e,$prevEl:s}=t.navigation;e&&e[t.enabled?"removeClass":"addClass"](t.params.navigation.lockClass),s&&s[t.enabled?"removeClass":"addClass"](t.params.navigation.lockClass)})),a("click",((e,s)=>{const{$nextEl:a,$prevEl:r}=t.navigation,n=s.target;if(t.params.navigation.hideOnClick&&!d(n).is(r)&&!d(n).is(a)){if(t.pagination&&t.params.pagination&&t.params.pagination.clickable&&(t.pagination.el===n||t.pagination.el.contains(n)))return;let e;a?e=a.hasClass(t.params.navigation.hiddenClass):r&&(e=r.hasClass(t.params.navigation.hiddenClass)),i(!0===e?"navigationShow":"navigationHide"),a&&a.toggleClass(t.params.navigation.hiddenClass),r&&r.toggleClass(t.params.navigation.hiddenClass)}}));const h=()=>{t.$el.addClass(t.params.navigation.navigationDisabledClass),u()};Object.assign(t.navigation,{enable:()=>{t.$el.removeClass(t.params.navigation.navigationDisabledClass),p(),l()},disable:h,update:l,init:p,destroy:u})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const r="swiper-pagination";let n;s({pagination:{el:null,bulletElement:"span",clickable:!1,hideOnClick:!1,renderBullet:null,renderProgressbar:null,renderFraction:null,renderCustom:null,progressbarOpposite:!1,type:"bullets",dynamicBullets:!1,dynamicMainBullets:1,formatFractionCurrent:e=>e,formatFractionTotal:e=>e,bulletClass:`${r}-bullet`,bulletActiveClass:`${r}-bullet-active`,modifierClass:`${r}-`,currentClass:`${r}-current`,totalClass:`${r}-total`,hiddenClass:`${r}-hidden`,progressbarFillClass:`${r}-progressbar-fill`,progressbarOppositeClass:`${r}-progressbar-opposite`,clickableClass:`${r}-clickable`,lockClass:`${r}-lock`,horizontalClass:`${r}-horizontal`,verticalClass:`${r}-vertical`,paginationDisabledClass:`${r}-disabled`}}),t.pagination={el:null,$el:null,bullets:[]};let l=0;function o(){return!t.params.pagination.el||!t.pagination.el||!t.pagination.$el||0===t.pagination.$el.length}function c(e,s){const{bulletActiveClass:a}=t.params.pagination;e[s]().addClass(`${a}-${s}`)[s]().addClass(`${a}-${s}-${s}`)}function p(){const e=t.rtl,s=t.params.pagination;if(o())return;const a=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length,r=t.pagination.$el;let p;const u=t.params.loop?Math.ceil((a-2*t.loopedSlides)/t.params.slidesPerGroup):t.snapGrid.length;if(t.params.loop?(p=Math.ceil((t.activeIndex-t.loopedSlides)/t.params.slidesPerGroup),p>a-1-2*t.loopedSlides&&(p-=a-2*t.loopedSlides),p>u-1&&(p-=u),p<0&&"bullets"!==t.params.paginationType&&(p=u+p)):p=void 0!==t.snapIndex?t.snapIndex:t.activeIndex||0,"bullets"===s.type&&t.pagination.bullets&&t.pagination.bullets.length>0){const a=t.pagination.bullets;let i,o,u;if(s.dynamicBullets&&(n=a.eq(0)[t.isHorizontal()?"outerWidth":"outerHeight"](!0),r.css(t.isHorizontal()?"width":"height",n*(s.dynamicMainBullets+4)+"px"),s.dynamicMainBullets>1&&void 0!==t.previousIndex&&(l+=p-(t.previousIndex-t.loopedSlides||0),l>s.dynamicMainBullets-1?l=s.dynamicMainBullets-1:l<0&&(l=0)),i=Math.max(p-l,0),o=i+(Math.min(a.length,s.dynamicMainBullets)-1),u=(o+i)/2),a.removeClass(["","-next","-next-next","-prev","-prev-prev","-main"].map((e=>`${s.bulletActiveClass}${e}`)).join(" ")),r.length>1)a.each((e=>{const t=d(e),a=t.index();a===p&&t.addClass(s.bulletActiveClass),s.dynamicBullets&&(a>=i&&a<=o&&t.addClass(`${s.bulletActiveClass}-main`),a===i&&c(t,"prev"),a===o&&c(t,"next"))}));else{const e=a.eq(p),r=e.index();if(e.addClass(s.bulletActiveClass),s.dynamicBullets){const e=a.eq(i),n=a.eq(o);for(let e=i;e<=o;e+=1)a.eq(e).addClass(`${s.bulletActiveClass}-main`);if(t.params.loop)if(r>=a.length){for(let e=s.dynamicMainBullets;e>=0;e-=1)a.eq(a.length-e).addClass(`${s.bulletActiveClass}-main`);a.eq(a.length-s.dynamicMainBullets-1).addClass(`${s.bulletActiveClass}-prev`)}else c(e,"prev"),c(n,"next");else c(e,"prev"),c(n,"next")}}if(s.dynamicBullets){const i=Math.min(a.length,s.dynamicMainBullets+4),r=(n*i-n)/2-u*n,l=e?"right":"left";a.css(t.isHorizontal()?l:"top",`${r}px`)}}if("fraction"===s.type&&(r.find(U(s.currentClass)).text(s.formatFractionCurrent(p+1)),r.find(U(s.totalClass)).text(s.formatFractionTotal(u))),"progressbar"===s.type){let e;e=s.progressbarOpposite?t.isHorizontal()?"vertical":"horizontal":t.isHorizontal()?"horizontal":"vertical";const a=(p+1)/u;let i=1,n=1;"horizontal"===e?i=a:n=a,r.find(U(s.progressbarFillClass)).transform(`translate3d(0,0,0) scaleX(${i}) scaleY(${n})`).transition(t.params.speed)}"custom"===s.type&&s.renderCustom?(r.html(s.renderCustom(t,p+1,u)),i("paginationRender",r[0])):i("paginationUpdate",r[0]),t.params.watchOverflow&&t.enabled&&r[t.isLocked?"addClass":"removeClass"](s.lockClass)}function u(){const e=t.params.pagination;if(o())return;const s=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length,a=t.pagination.$el;let r="";if("bullets"===e.type){let i=t.params.loop?Math.ceil((s-2*t.loopedSlides)/t.params.slidesPerGroup):t.snapGrid.length;t.params.freeMode&&t.params.freeMode.enabled&&!t.params.loop&&i>s&&(i=s);for(let s=0;s<i;s+=1)e.renderBullet?r+=e.renderBullet.call(t,s,e.bulletClass):r+=`<${e.bulletElement} class="${e.bulletClass}"></${e.bulletElement}>`;a.html(r),t.pagination.bullets=a.find(U(e.bulletClass))}"fraction"===e.type&&(r=e.renderFraction?e.renderFraction.call(t,e.currentClass,e.totalClass):`<span class="${e.currentClass}"></span> / <span class="${e.totalClass}"></span>`,a.html(r)),"progressbar"===e.type&&(r=e.renderProgressbar?e.renderProgressbar.call(t,e.progressbarFillClass):`<span class="${e.progressbarFillClass}"></span>`,a.html(r)),"custom"!==e.type&&i("paginationRender",t.pagination.$el[0])}function h(){t.params.pagination=F(t,t.originalParams.pagination,t.params.pagination,{el:"swiper-pagination"});const e=t.params.pagination;if(!e.el)return;let s=d(e.el);0!==s.length&&(t.params.uniqueNavElements&&"string"==typeof e.el&&s.length>1&&(s=t.$el.find(e.el),s.length>1&&(s=s.filter((e=>d(e).parents(".swiper")[0]===t.el)))),"bullets"===e.type&&e.clickable&&s.addClass(e.clickableClass),s.addClass(e.modifierClass+e.type),s.addClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),"bullets"===e.type&&e.dynamicBullets&&(s.addClass(`${e.modifierClass}${e.type}-dynamic`),l=0,e.dynamicMainBullets<1&&(e.dynamicMainBullets=1)),"progressbar"===e.type&&e.progressbarOpposite&&s.addClass(e.progressbarOppositeClass),e.clickable&&s.on("click",U(e.bulletClass),(function(e){e.preventDefault();let s=d(this).index()*t.params.slidesPerGroup;t.params.loop&&(s+=t.loopedSlides),t.slideTo(s)})),Object.assign(t.pagination,{$el:s,el:s[0]}),t.enabled||s.addClass(e.lockClass))}function m(){const e=t.params.pagination;if(o())return;const s=t.pagination.$el;s.removeClass(e.hiddenClass),s.removeClass(e.modifierClass+e.type),s.removeClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),t.pagination.bullets&&t.pagination.bullets.removeClass&&t.pagination.bullets.removeClass(e.bulletActiveClass),e.clickable&&s.off("click",U(e.bulletClass))}a("init",(()=>{!1===t.params.pagination.enabled?f():(h(),u(),p())})),a("activeIndexChange",(()=>{(t.params.loop||void 0===t.snapIndex)&&p()})),a("snapIndexChange",(()=>{t.params.loop||p()})),a("slidesLengthChange",(()=>{t.params.loop&&(u(),p())})),a("snapGridLengthChange",(()=>{t.params.loop||(u(),p())})),a("destroy",(()=>{m()})),a("enable disable",(()=>{const{$el:e}=t.pagination;e&&e[t.enabled?"removeClass":"addClass"](t.params.pagination.lockClass)})),a("lock unlock",(()=>{p()})),a("click",((e,s)=>{const a=s.target,{$el:r}=t.pagination;if(t.params.pagination.el&&t.params.pagination.hideOnClick&&r&&r.length>0&&!d(a).hasClass(t.params.pagination.bulletClass)){if(t.navigation&&(t.navigation.nextEl&&a===t.navigation.nextEl||t.navigation.prevEl&&a===t.navigation.prevEl))return;const e=r.hasClass(t.params.pagination.hiddenClass);i(!0===e?"paginationShow":"paginationHide"),r.toggleClass(t.params.pagination.hiddenClass)}}));const f=()=>{t.$el.addClass(t.params.pagination.paginationDisabledClass),t.pagination.$el&&t.pagination.$el.addClass(t.params.pagination.paginationDisabledClass),m()};Object.assign(t.pagination,{enable:()=>{t.$el.removeClass(t.params.pagination.paginationDisabledClass),t.pagination.$el&&t.pagination.$el.removeClass(t.params.pagination.paginationDisabledClass),h(),u(),p()},disable:f,render:u,update:p,init:h,destroy:m})},function(e){let{swiper:t,extendParams:s,on:i,emit:r}=e;const n=a();let l,o,c,u,h=!1,m=null,f=null;function g(){if(!t.params.scrollbar.el||!t.scrollbar.el)return;const{scrollbar:e,rtlTranslate:s,progress:a}=t,{$dragEl:i,$el:r}=e,n=t.params.scrollbar;let l=o,d=(c-o)*a;s?(d=-d,d>0?(l=o-d,d=0):-d+o>c&&(l=c+d)):d<0?(l=o+d,d=0):d+o>c&&(l=c-d),t.isHorizontal()?(i.transform(`translate3d(${d}px, 0, 0)`),i[0].style.width=`${l}px`):(i.transform(`translate3d(0px, ${d}px, 0)`),i[0].style.height=`${l}px`),n.hide&&(clearTimeout(m),r[0].style.opacity=1,m=setTimeout((()=>{r[0].style.opacity=0,r.transition(400)}),1e3))}function v(){if(!t.params.scrollbar.el||!t.scrollbar.el)return;const{scrollbar:e}=t,{$dragEl:s,$el:a}=e;s[0].style.width="",s[0].style.height="",c=t.isHorizontal()?a[0].offsetWidth:a[0].offsetHeight,u=t.size/(t.virtualSize+t.params.slidesOffsetBefore-(t.params.centeredSlides?t.snapGrid[0]:0)),o="auto"===t.params.scrollbar.dragSize?c*u:parseInt(t.params.scrollbar.dragSize,10),t.isHorizontal()?s[0].style.width=`${o}px`:s[0].style.height=`${o}px`,a[0].style.display=u>=1?"none":"",t.params.scrollbar.hide&&(a[0].style.opacity=0),t.params.watchOverflow&&t.enabled&&e.$el[t.isLocked?"addClass":"removeClass"](t.params.scrollbar.lockClass)}function w(e){return t.isHorizontal()?"touchstart"===e.type||"touchmove"===e.type?e.targetTouches[0].clientX:e.clientX:"touchstart"===e.type||"touchmove"===e.type?e.targetTouches[0].clientY:e.clientY}function b(e){const{scrollbar:s,rtlTranslate:a}=t,{$el:i}=s;let r;r=(w(e)-i.offset()[t.isHorizontal()?"left":"top"]-(null!==l?l:o/2))/(c-o),r=Math.max(Math.min(r,1),0),a&&(r=1-r);const n=t.minTranslate()+(t.maxTranslate()-t.minTranslate())*r;t.updateProgress(n),t.setTranslate(n),t.updateActiveIndex(),t.updateSlidesClasses()}function x(e){const s=t.params.scrollbar,{scrollbar:a,$wrapperEl:i}=t,{$el:n,$dragEl:o}=a;h=!0,l=e.target===o[0]||e.target===o?w(e)-e.target.getBoundingClientRect()[t.isHorizontal()?"left":"top"]:null,e.preventDefault(),e.stopPropagation(),i.transition(100),o.transition(100),b(e),clearTimeout(f),n.transition(0),s.hide&&n.css("opacity",1),t.params.cssMode&&t.$wrapperEl.css("scroll-snap-type","none"),r("scrollbarDragStart",e)}function y(e){const{scrollbar:s,$wrapperEl:a}=t,{$el:i,$dragEl:n}=s;h&&(e.preventDefault?e.preventDefault():e.returnValue=!1,b(e),a.transition(0),i.transition(0),n.transition(0),r("scrollbarDragMove",e))}function E(e){const s=t.params.scrollbar,{scrollbar:a,$wrapperEl:i}=t,{$el:n}=a;h&&(h=!1,t.params.cssMode&&(t.$wrapperEl.css("scroll-snap-type",""),i.transition("")),s.hide&&(clearTimeout(f),f=p((()=>{n.css("opacity",0),n.transition(400)}),1e3)),r("scrollbarDragEnd",e),s.snapOnRelease&&t.slideToClosest())}function C(e){const{scrollbar:s,touchEventsTouch:a,touchEventsDesktop:i,params:r,support:l}=t,o=s.$el;if(!o)return;const d=o[0],c=!(!l.passiveListener||!r.passiveListeners)&&{passive:!1,capture:!1},p=!(!l.passiveListener||!r.passiveListeners)&&{passive:!0,capture:!1};if(!d)return;const u="on"===e?"addEventListener":"removeEventListener";l.touch?(d[u](a.start,x,c),d[u](a.move,y,c),d[u](a.end,E,p)):(d[u](i.start,x,c),n[u](i.move,y,c),n[u](i.end,E,p))}function T(){const{scrollbar:e,$el:s}=t;t.params.scrollbar=F(t,t.originalParams.scrollbar,t.params.scrollbar,{el:"swiper-scrollbar"});const a=t.params.scrollbar;if(!a.el)return;let i=d(a.el);t.params.uniqueNavElements&&"string"==typeof a.el&&i.length>1&&1===s.find(a.el).length&&(i=s.find(a.el)),i.addClass(t.isHorizontal()?a.horizontalClass:a.verticalClass);let r=i.find(`.${t.params.scrollbar.dragClass}`);0===r.length&&(r=d(`<div class="${t.params.scrollbar.dragClass}"></div>`),i.append(r)),Object.assign(e,{$el:i,el:i[0],$dragEl:r,dragEl:r[0]}),a.draggable&&t.params.scrollbar.el&&t.scrollbar.el&&C("on"),i&&i[t.enabled?"removeClass":"addClass"](t.params.scrollbar.lockClass)}function $(){const e=t.params.scrollbar,s=t.scrollbar.$el;s&&s.removeClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),t.params.scrollbar.el&&t.scrollbar.el&&C("off")}s({scrollbar:{el:null,dragSize:"auto",hide:!1,draggable:!1,snapOnRelease:!0,lockClass:"swiper-scrollbar-lock",dragClass:"swiper-scrollbar-drag",scrollbarDisabledClass:"swiper-scrollbar-disabled",horizontalClass:"swiper-scrollbar-horizontal",verticalClass:"swiper-scrollbar-vertical"}}),t.scrollbar={el:null,dragEl:null,$el:null,$dragEl:null},i("init",(()=>{!1===t.params.scrollbar.enabled?S():(T(),v(),g())})),i("update resize observerUpdate lock unlock",(()=>{v()})),i("setTranslate",(()=>{g()})),i("setTransition",((e,s)=>{!function(e){t.params.scrollbar.el&&t.scrollbar.el&&t.scrollbar.$dragEl.transition(e)}(s)})),i("enable disable",(()=>{const{$el:e}=t.scrollbar;e&&e[t.enabled?"removeClass":"addClass"](t.params.scrollbar.lockClass)})),i("destroy",(()=>{$()}));const S=()=>{t.$el.addClass(t.params.scrollbar.scrollbarDisabledClass),t.scrollbar.$el&&t.scrollbar.$el.addClass(t.params.scrollbar.scrollbarDisabledClass),$()};Object.assign(t.scrollbar,{enable:()=>{t.$el.removeClass(t.params.scrollbar.scrollbarDisabledClass),t.scrollbar.$el&&t.scrollbar.$el.removeClass(t.params.scrollbar.scrollbarDisabledClass),T(),v(),g()},disable:S,updateSize:v,setTranslate:g,init:T,destroy:$})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({parallax:{enabled:!1}});const i=(e,s)=>{const{rtl:a}=t,i=d(e),r=a?-1:1,n=i.attr("data-swiper-parallax")||"0";let l=i.attr("data-swiper-parallax-x"),o=i.attr("data-swiper-parallax-y");const c=i.attr("data-swiper-parallax-scale"),p=i.attr("data-swiper-parallax-opacity");if(l||o?(l=l||"0",o=o||"0"):t.isHorizontal()?(l=n,o="0"):(o=n,l="0"),l=l.indexOf("%")>=0?parseInt(l,10)*s*r+"%":l*s*r+"px",o=o.indexOf("%")>=0?parseInt(o,10)*s+"%":o*s+"px",null!=p){const e=p-(p-1)*(1-Math.abs(s));i[0].style.opacity=e}if(null==c)i.transform(`translate3d(${l}, ${o}, 0px)`);else{const e=c-(c-1)*(1-Math.abs(s));i.transform(`translate3d(${l}, ${o}, 0px) scale(${e})`)}},r=()=>{const{$el:e,slides:s,progress:a,snapGrid:r}=t;e.children("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e=>{i(e,a)})),s.each(((e,s)=>{let n=e.progress;t.params.slidesPerGroup>1&&"auto"!==t.params.slidesPerView&&(n+=Math.ceil(s/2)-a*(r.length-1)),n=Math.min(Math.max(n,-1),1),d(e).find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e=>{i(e,n)}))}))};a("beforeInit",(()=>{t.params.parallax.enabled&&(t.params.watchSlidesProgress=!0,t.originalParams.watchSlidesProgress=!0)})),a("init",(()=>{t.params.parallax.enabled&&r()})),a("setTranslate",(()=>{t.params.parallax.enabled&&r()})),a("setTransition",((e,s)=>{t.params.parallax.enabled&&function(e){void 0===e&&(e=t.params.speed);const{$el:s}=t;s.find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((t=>{const s=d(t);let a=parseInt(s.attr("data-swiper-parallax-duration"),10)||e;0===e&&(a=0),s.transition(a)}))}(s)}))},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=r();s({zoom:{enabled:!1,maxRatio:3,minRatio:1,toggle:!0,containerClass:"swiper-zoom-container",zoomedSlideClass:"swiper-slide-zoomed"}}),t.zoom={enabled:!1};let l,o,c,p=1,u=!1;const m={$slideEl:void 0,slideWidth:void 0,slideHeight:void 0,$imageEl:void 0,$imageWrapEl:void 0,maxRatio:3},f={isTouched:void 0,isMoved:void 0,currentX:void 0,currentY:void 0,minX:void 0,minY:void 0,maxX:void 0,maxY:void 0,width:void 0,height:void 0,startX:void 0,startY:void 0,touchesStart:{},touchesCurrent:{}},g={x:void 0,y:void 0,prevPositionX:void 0,prevPositionY:void 0,prevTime:void 0};let v=1;function w(e){if(e.targetTouches.length<2)return 1;const t=e.targetTouches[0].pageX,s=e.targetTouches[0].pageY,a=e.targetTouches[1].pageX,i=e.targetTouches[1].pageY;return Math.sqrt((a-t)**2+(i-s)**2)}function b(e){const s=t.support,a=t.params.zoom;if(o=!1,c=!1,!s.gestures){if("touchstart"!==e.type||"touchstart"===e.type&&e.targetTouches.length<2)return;o=!0,m.scaleStart=w(e)}m.$slideEl&&m.$slideEl.length||(m.$slideEl=d(e.target).closest(`.${t.params.slideClass}`),0===m.$slideEl.length&&(m.$slideEl=t.slides.eq(t.activeIndex)),m.$imageEl=m.$slideEl.find(`.${a.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.$imageWrapEl=m.$imageEl.parent(`.${a.containerClass}`),m.maxRatio=m.$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,0!==m.$imageWrapEl.length)?(m.$imageEl&&m.$imageEl.transition(0),u=!0):m.$imageEl=void 0}function x(e){const s=t.support,a=t.params.zoom,i=t.zoom;if(!s.gestures){if("touchmove"!==e.type||"touchmove"===e.type&&e.targetTouches.length<2)return;c=!0,m.scaleMove=w(e)}m.$imageEl&&0!==m.$imageEl.length?(s.gestures?i.scale=e.scale*p:i.scale=m.scaleMove/m.scaleStart*p,i.scale>m.maxRatio&&(i.scale=m.maxRatio-1+(i.scale-m.maxRatio+1)**.5),i.scale<a.minRatio&&(i.scale=a.minRatio+1-(a.minRatio-i.scale+1)**.5),m.$imageEl.transform(`translate3d(0,0,0) scale(${i.scale})`)):"gesturechange"===e.type&&b(e)}function y(e){const s=t.device,a=t.support,i=t.params.zoom,r=t.zoom;if(!a.gestures){if(!o||!c)return;if("touchend"!==e.type||"touchend"===e.type&&e.changedTouches.length<2&&!s.android)return;o=!1,c=!1}m.$imageEl&&0!==m.$imageEl.length&&(r.scale=Math.max(Math.min(r.scale,m.maxRatio),i.minRatio),m.$imageEl.transition(t.params.speed).transform(`translate3d(0,0,0) scale(${r.scale})`),p=r.scale,u=!1,1===r.scale&&(m.$slideEl=void 0))}function E(e){const s=t.zoom;if(!m.$imageEl||0===m.$imageEl.length)return;if(t.allowClick=!1,!f.isTouched||!m.$slideEl)return;f.isMoved||(f.width=m.$imageEl[0].offsetWidth,f.height=m.$imageEl[0].offsetHeight,f.startX=h(m.$imageWrapEl[0],"x")||0,f.startY=h(m.$imageWrapEl[0],"y")||0,m.slideWidth=m.$slideEl[0].offsetWidth,m.slideHeight=m.$slideEl[0].offsetHeight,m.$imageWrapEl.transition(0));const a=f.width*s.scale,i=f.height*s.scale;if(!(a<m.slideWidth&&i<m.slideHeight)){if(f.minX=Math.min(m.slideWidth/2-a/2,0),f.maxX=-f.minX,f.minY=Math.min(m.slideHeight/2-i/2,0),f.maxY=-f.minY,f.touchesCurrent.x="touchmove"===e.type?e.targetTouches[0].pageX:e.pageX,f.touchesCurrent.y="touchmove"===e.type?e.targetTouches[0].pageY:e.pageY,!f.isMoved&&!u){if(t.isHorizontal()&&(Math.floor(f.minX)===Math.floor(f.startX)&&f.touchesCurrent.x<f.touchesStart.x||Math.floor(f.maxX)===Math.floor(f.startX)&&f.touchesCurrent.x>f.touchesStart.x))return void(f.isTouched=!1);if(!t.isHorizontal()&&(Math.floor(f.minY)===Math.floor(f.startY)&&f.touchesCurrent.y<f.touchesStart.y||Math.floor(f.maxY)===Math.floor(f.startY)&&f.touchesCurrent.y>f.touchesStart.y))return void(f.isTouched=!1)}e.cancelable&&e.preventDefault(),e.stopPropagation(),f.isMoved=!0,f.currentX=f.touchesCurrent.x-f.touchesStart.x+f.startX,f.currentY=f.touchesCurrent.y-f.touchesStart.y+f.startY,f.currentX<f.minX&&(f.currentX=f.minX+1-(f.minX-f.currentX+1)**.8),f.currentX>f.maxX&&(f.currentX=f.maxX-1+(f.currentX-f.maxX+1)**.8),f.currentY<f.minY&&(f.currentY=f.minY+1-(f.minY-f.currentY+1)**.8),f.currentY>f.maxY&&(f.currentY=f.maxY-1+(f.currentY-f.maxY+1)**.8),g.prevPositionX||(g.prevPositionX=f.touchesCurrent.x),g.prevPositionY||(g.prevPositionY=f.touchesCurrent.y),g.prevTime||(g.prevTime=Date.now()),g.x=(f.touchesCurrent.x-g.prevPositionX)/(Date.now()-g.prevTime)/2,g.y=(f.touchesCurrent.y-g.prevPositionY)/(Date.now()-g.prevTime)/2,Math.abs(f.touchesCurrent.x-g.prevPositionX)<2&&(g.x=0),Math.abs(f.touchesCurrent.y-g.prevPositionY)<2&&(g.y=0),g.prevPositionX=f.touchesCurrent.x,g.prevPositionY=f.touchesCurrent.y,g.prevTime=Date.now(),m.$imageWrapEl.transform(`translate3d(${f.currentX}px, ${f.currentY}px,0)`)}}function C(){const e=t.zoom;m.$slideEl&&t.previousIndex!==t.activeIndex&&(m.$imageEl&&m.$imageEl.transform("translate3d(0,0,0) scale(1)"),m.$imageWrapEl&&m.$imageWrapEl.transform("translate3d(0,0,0)"),e.scale=1,p=1,m.$slideEl=void 0,m.$imageEl=void 0,m.$imageWrapEl=void 0)}function T(e){const s=t.zoom,a=t.params.zoom;if(m.$slideEl||(e&&e.target&&(m.$slideEl=d(e.target).closest(`.${t.params.slideClass}`)),m.$slideEl||(t.params.virtual&&t.params.virtual.enabled&&t.virtual?m.$slideEl=t.$wrapperEl.children(`.${t.params.slideActiveClass}`):m.$slideEl=t.slides.eq(t.activeIndex)),m.$imageEl=m.$slideEl.find(`.${a.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.$imageWrapEl=m.$imageEl.parent(`.${a.containerClass}`)),!m.$imageEl||0===m.$imageEl.length||!m.$imageWrapEl||0===m.$imageWrapEl.length)return;let i,r,l,o,c,u,h,g,v,w,b,x,y,E,C,T,$,S;t.params.cssMode&&(t.wrapperEl.style.overflow="hidden",t.wrapperEl.style.touchAction="none"),m.$slideEl.addClass(`${a.zoomedSlideClass}`),void 0===f.touchesStart.x&&e?(i="touchend"===e.type?e.changedTouches[0].pageX:e.pageX,r="touchend"===e.type?e.changedTouches[0].pageY:e.pageY):(i=f.touchesStart.x,r=f.touchesStart.y),s.scale=m.$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,p=m.$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,e?($=m.$slideEl[0].offsetWidth,S=m.$slideEl[0].offsetHeight,l=m.$slideEl.offset().left+n.scrollX,o=m.$slideEl.offset().top+n.scrollY,c=l+$/2-i,u=o+S/2-r,v=m.$imageEl[0].offsetWidth,w=m.$imageEl[0].offsetHeight,b=v*s.scale,x=w*s.scale,y=Math.min($/2-b/2,0),E=Math.min(S/2-x/2,0),C=-y,T=-E,h=c*s.scale,g=u*s.scale,h<y&&(h=y),h>C&&(h=C),g<E&&(g=E),g>T&&(g=T)):(h=0,g=0),m.$imageWrapEl.transition(300).transform(`translate3d(${h}px, ${g}px,0)`),m.$imageEl.transition(300).transform(`translate3d(0,0,0) scale(${s.scale})`)}function $(){const e=t.zoom,s=t.params.zoom;m.$slideEl||(t.params.virtual&&t.params.virtual.enabled&&t.virtual?m.$slideEl=t.$wrapperEl.children(`.${t.params.slideActiveClass}`):m.$slideEl=t.slides.eq(t.activeIndex),m.$imageEl=m.$slideEl.find(`.${s.containerClass}`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.$imageWrapEl=m.$imageEl.parent(`.${s.containerClass}`)),m.$imageEl&&0!==m.$imageEl.length&&m.$imageWrapEl&&0!==m.$imageWrapEl.length&&(t.params.cssMode&&(t.wrapperEl.style.overflow="",t.wrapperEl.style.touchAction=""),e.scale=1,p=1,m.$imageWrapEl.transition(300).transform("translate3d(0,0,0)"),m.$imageEl.transition(300).transform("translate3d(0,0,0) scale(1)"),m.$slideEl.removeClass(`${s.zoomedSlideClass}`),m.$slideEl=void 0)}function S(e){const s=t.zoom;s.scale&&1!==s.scale?$():T(e)}function M(){const e=t.support;return{passiveListener:!("touchstart"!==t.touchEvents.start||!e.passiveListener||!t.params.passiveListeners)&&{passive:!0,capture:!1},activeListenerWithCapture:!e.passiveListener||{passive:!1,capture:!0}}}function P(){return`.${t.params.slideClass}`}function k(e){const{passiveListener:s}=M(),a=P();t.$wrapperEl[e]("gesturestart",a,b,s),t.$wrapperEl[e]("gesturechange",a,x,s),t.$wrapperEl[e]("gestureend",a,y,s)}function z(){l||(l=!0,k("on"))}function L(){l&&(l=!1,k("off"))}function O(){const e=t.zoom;if(e.enabled)return;e.enabled=!0;const s=t.support,{passiveListener:a,activeListenerWithCapture:i}=M(),r=P();s.gestures?(t.$wrapperEl.on(t.touchEvents.start,z,a),t.$wrapperEl.on(t.touchEvents.end,L,a)):"touchstart"===t.touchEvents.start&&(t.$wrapperEl.on(t.touchEvents.start,r,b,a),t.$wrapperEl.on(t.touchEvents.move,r,x,i),t.$wrapperEl.on(t.touchEvents.end,r,y,a),t.touchEvents.cancel&&t.$wrapperEl.on(t.touchEvents.cancel,r,y,a)),t.$wrapperEl.on(t.touchEvents.move,`.${t.params.zoom.containerClass}`,E,i)}function I(){const e=t.zoom;if(!e.enabled)return;const s=t.support;e.enabled=!1;const{passiveListener:a,activeListenerWithCapture:i}=M(),r=P();s.gestures?(t.$wrapperEl.off(t.touchEvents.start,z,a),t.$wrapperEl.off(t.touchEvents.end,L,a)):"touchstart"===t.touchEvents.start&&(t.$wrapperEl.off(t.touchEvents.start,r,b,a),t.$wrapperEl.off(t.touchEvents.move,r,x,i),t.$wrapperEl.off(t.touchEvents.end,r,y,a),t.touchEvents.cancel&&t.$wrapperEl.off(t.touchEvents.cancel,r,y,a)),t.$wrapperEl.off(t.touchEvents.move,`.${t.params.zoom.containerClass}`,E,i)}Object.defineProperty(t.zoom,"scale",{get:()=>v,set(e){if(v!==e){const t=m.$imageEl?m.$imageEl[0]:void 0,s=m.$slideEl?m.$slideEl[0]:void 0;i("zoomChange",e,t,s)}v=e}}),a("init",(()=>{t.params.zoom.enabled&&O()})),a("destroy",(()=>{I()})),a("touchStart",((e,s)=>{t.zoom.enabled&&function(e){const s=t.device;m.$imageEl&&0!==m.$imageEl.length&&(f.isTouched||(s.android&&e.cancelable&&e.preventDefault(),f.isTouched=!0,f.touchesStart.x="touchstart"===e.type?e.targetTouches[0].pageX:e.pageX,f.touchesStart.y="touchstart"===e.type?e.targetTouches[0].pageY:e.pageY))}(s)})),a("touchEnd",((e,s)=>{t.zoom.enabled&&function(){const e=t.zoom;if(!m.$imageEl||0===m.$imageEl.length)return;if(!f.isTouched||!f.isMoved)return f.isTouched=!1,void(f.isMoved=!1);f.isTouched=!1,f.isMoved=!1;let s=300,a=300;const i=g.x*s,r=f.currentX+i,n=g.y*a,l=f.currentY+n;0!==g.x&&(s=Math.abs((r-f.currentX)/g.x)),0!==g.y&&(a=Math.abs((l-f.currentY)/g.y));const o=Math.max(s,a);f.currentX=r,f.currentY=l;const d=f.width*e.scale,c=f.height*e.scale;f.minX=Math.min(m.slideWidth/2-d/2,0),f.maxX=-f.minX,f.minY=Math.min(m.slideHeight/2-c/2,0),f.maxY=-f.minY,f.currentX=Math.max(Math.min(f.currentX,f.maxX),f.minX),f.currentY=Math.max(Math.min(f.currentY,f.maxY),f.minY),m.$imageWrapEl.transition(o).transform(`translate3d(${f.currentX}px, ${f.currentY}px,0)`)}()})),a("doubleTap",((e,s)=>{!t.animating&&t.params.zoom.enabled&&t.zoom.enabled&&t.params.zoom.toggle&&S(s)})),a("transitionEnd",(()=>{t.zoom.enabled&&t.params.zoom.enabled&&C()})),a("slideChange",(()=>{t.zoom.enabled&&t.params.zoom.enabled&&t.params.cssMode&&C()})),Object.assign(t.zoom,{enable:O,disable:I,in:T,out:$,toggle:S})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;s({lazy:{checkInView:!1,enabled:!1,loadPrevNext:!1,loadPrevNextAmount:1,loadOnTransitionStart:!1,scrollingElement:"",elementClass:"swiper-lazy",loadingClass:"swiper-lazy-loading",loadedClass:"swiper-lazy-loaded",preloaderClass:"swiper-lazy-preloader"}}),t.lazy={};let n=!1,l=!1;function o(e,s){void 0===s&&(s=!0);const a=t.params.lazy;if(void 0===e)return;if(0===t.slides.length)return;const r=t.virtual&&t.params.virtual.enabled?t.$wrapperEl.children(`.${t.params.slideClass}[data-swiper-slide-index="${e}"]`):t.slides.eq(e),n=r.find(`.${a.elementClass}:not(.${a.loadedClass}):not(.${a.loadingClass})`);!r.hasClass(a.elementClass)||r.hasClass(a.loadedClass)||r.hasClass(a.loadingClass)||n.push(r[0]),0!==n.length&&n.each((e=>{const n=d(e);n.addClass(a.loadingClass);const l=n.attr("data-background"),c=n.attr("data-src"),p=n.attr("data-srcset"),u=n.attr("data-sizes"),h=n.parent("picture");t.loadImage(n[0],c||l,p,u,!1,(()=>{if(null!=t&&t&&(!t||t.params)&&!t.destroyed){if(l?(n.css("background-image",`url("${l}")`),n.removeAttr("data-background")):(p&&(n.attr("srcset",p),n.removeAttr("data-srcset")),u&&(n.attr("sizes",u),n.removeAttr("data-sizes")),h.length&&h.children("source").each((e=>{const t=d(e);t.attr("data-srcset")&&(t.attr("srcset",t.attr("data-srcset")),t.removeAttr("data-srcset"))})),c&&(n.attr("src",c),n.removeAttr("data-src"))),n.addClass(a.loadedClass).removeClass(a.loadingClass),r.find(`.${a.preloaderClass}`).remove(),t.params.loop&&s){const e=r.attr("data-swiper-slide-index");if(r.hasClass(t.params.slideDuplicateClass)){o(t.$wrapperEl.children(`[data-swiper-slide-index="${e}"]:not(.${t.params.slideDuplicateClass})`).index(),!1)}else{o(t.$wrapperEl.children(`.${t.params.slideDuplicateClass}[data-swiper-slide-index="${e}"]`).index(),!1)}}i("lazyImageReady",r[0],n[0]),t.params.autoHeight&&t.updateAutoHeight()}})),i("lazyImageLoad",r[0],n[0])}))}function c(){const{$wrapperEl:e,params:s,slides:a,activeIndex:i}=t,r=t.virtual&&s.virtual.enabled,n=s.lazy;let c=s.slidesPerView;function p(t){if(r){if(e.children(`.${s.slideClass}[data-swiper-slide-index="${t}"]`).length)return!0}else if(a[t])return!0;return!1}function u(e){return r?d(e).attr("data-swiper-slide-index"):d(e).index()}if("auto"===c&&(c=0),l||(l=!0),t.params.watchSlidesProgress)e.children(`.${s.slideVisibleClass}`).each((e=>{o(r?d(e).attr("data-swiper-slide-index"):d(e).index())}));else if(c>1)for(let e=i;e<i+c;e+=1)p(e)&&o(e);else o(i);if(n.loadPrevNext)if(c>1||n.loadPrevNextAmount&&n.loadPrevNextAmount>1){const e=n.loadPrevNextAmount,t=Math.ceil(c),s=Math.min(i+t+Math.max(e,t),a.length),r=Math.max(i-Math.max(t,e),0);for(let e=i+t;e<s;e+=1)p(e)&&o(e);for(let e=r;e<i;e+=1)p(e)&&o(e)}else{const t=e.children(`.${s.slideNextClass}`);t.length>0&&o(u(t));const a=e.children(`.${s.slidePrevClass}`);a.length>0&&o(u(a))}}function p(){const e=r();if(!t||t.destroyed)return;const s=t.params.lazy.scrollingElement?d(t.params.lazy.scrollingElement):d(e),a=s[0]===e,i=a?e.innerWidth:s[0].offsetWidth,l=a?e.innerHeight:s[0].offsetHeight,o=t.$el.offset(),{rtlTranslate:u}=t;let h=!1;u&&(o.left-=t.$el[0].scrollLeft);const m=[[o.left,o.top],[o.left+t.width,o.top],[o.left,o.top+t.height],[o.left+t.width,o.top+t.height]];for(let e=0;e<m.length;e+=1){const t=m[e];if(t[0]>=0&&t[0]<=i&&t[1]>=0&&t[1]<=l){if(0===t[0]&&0===t[1])continue;h=!0}}const f=!("touchstart"!==t.touchEvents.start||!t.support.passiveListener||!t.params.passiveListeners)&&{passive:!0,capture:!1};h?(c(),s.off("scroll",p,f)):n||(n=!0,s.on("scroll",p,f))}a("beforeInit",(()=>{t.params.lazy.enabled&&t.params.preloadImages&&(t.params.preloadImages=!1)})),a("init",(()=>{t.params.lazy.enabled&&(t.params.lazy.checkInView?p():c())})),a("scroll",(()=>{t.params.freeMode&&t.params.freeMode.enabled&&!t.params.freeMode.sticky&&c()})),a("scrollbarDragMove resize _freeModeNoMomentumRelease",(()=>{t.params.lazy.enabled&&(t.params.lazy.checkInView?p():c())})),a("transitionStart",(()=>{t.params.lazy.enabled&&(t.params.lazy.loadOnTransitionStart||!t.params.lazy.loadOnTransitionStart&&!l)&&(t.params.lazy.checkInView?p():c())})),a("transitionEnd",(()=>{t.params.lazy.enabled&&!t.params.lazy.loadOnTransitionStart&&(t.params.lazy.checkInView?p():c())})),a("slideChange",(()=>{const{lazy:e,cssMode:s,watchSlidesProgress:a,touchReleaseOnEdges:i,resistanceRatio:r}=t.params;e.enabled&&(s||a&&(i||0===r))&&c()})),a("destroy",(()=>{t.$el&&t.$el.find(`.${t.params.lazy.loadingClass}`).removeClass(t.params.lazy.loadingClass)})),Object.assign(t.lazy,{load:c,loadInSlide:o})},function(e){let{swiper:t,extendParams:s,on:a}=e;function i(e,t){const s=function(){let e,t,s;return(a,i)=>{for(t=-1,e=a.length;e-t>1;)s=e+t>>1,a[s]<=i?t=s:e=s;return e}}();let a,i;return this.x=e,this.y=t,this.lastIndex=e.length-1,this.interpolate=function(e){return e?(i=s(this.x,e),a=i-1,(e-this.x[a])*(this.y[i]-this.y[a])/(this.x[i]-this.x[a])+this.y[a]):0},this}function r(){t.controller.control&&t.controller.spline&&(t.controller.spline=void 0,delete t.controller.spline)}s({controller:{control:void 0,inverse:!1,by:"slide"}}),t.controller={control:void 0},a("beforeInit",(()=>{t.controller.control=t.params.controller.control})),a("update",(()=>{r()})),a("resize",(()=>{r()})),a("observerUpdate",(()=>{r()})),a("setTranslate",((e,s,a)=>{t.controller.control&&t.controller.setTranslate(s,a)})),a("setTransition",((e,s,a)=>{t.controller.control&&t.controller.setTransition(s,a)})),Object.assign(t.controller,{setTranslate:function(e,s){const a=t.controller.control;let r,n;const l=t.constructor;function o(e){const s=t.rtlTranslate?-t.translate:t.translate;"slide"===t.params.controller.by&&(!function(e){t.controller.spline||(t.controller.spline=t.params.loop?new i(t.slidesGrid,e.slidesGrid):new i(t.snapGrid,e.snapGrid))}(e),n=-t.controller.spline.interpolate(-s)),n&&"container"!==t.params.controller.by||(r=(e.maxTranslate()-e.minTranslate())/(t.maxTranslate()-t.minTranslate()),n=(s-t.minTranslate())*r+e.minTranslate()),t.params.controller.inverse&&(n=e.maxTranslate()-n),e.updateProgress(n),e.setTranslate(n,t),e.updateActiveIndex(),e.updateSlidesClasses()}if(Array.isArray(a))for(let e=0;e<a.length;e+=1)a[e]!==s&&a[e]instanceof l&&o(a[e]);else a instanceof l&&s!==a&&o(a)},setTransition:function(e,s){const a=t.constructor,i=t.controller.control;let r;function n(s){s.setTransition(e,t),0!==e&&(s.transitionStart(),s.params.autoHeight&&p((()=>{s.updateAutoHeight()})),s.$wrapperEl.transitionEnd((()=>{i&&(s.params.loop&&"slide"===t.params.controller.by&&s.loopFix(),s.transitionEnd())})))}if(Array.isArray(i))for(r=0;r<i.length;r+=1)i[r]!==s&&i[r]instanceof a&&n(i[r]);else i instanceof a&&s!==i&&n(i)}})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({a11y:{enabled:!0,notificationClass:"swiper-notification",prevSlideMessage:"Previous slide",nextSlideMessage:"Next slide",firstSlideMessage:"This is the first slide",lastSlideMessage:"This is the last slide",paginationBulletMessage:"Go to slide {{index}}",slideLabelMessage:"{{index}} / {{slidesLength}}",containerMessage:null,containerRoleDescriptionMessage:null,itemRoleDescriptionMessage:null,slideRole:"group",id:null}});let i=null;function r(e){const t=i;0!==t.length&&(t.html(""),t.html(e))}function n(e){e.attr("tabIndex","0")}function l(e){e.attr("tabIndex","-1")}function o(e,t){e.attr("role",t)}function c(e,t){e.attr("aria-roledescription",t)}function p(e,t){e.attr("aria-label",t)}function u(e){e.attr("aria-disabled",!0)}function h(e){e.attr("aria-disabled",!1)}function m(e){if(13!==e.keyCode&&32!==e.keyCode)return;const s=t.params.a11y,a=d(e.target);t.navigation&&t.navigation.$nextEl&&a.is(t.navigation.$nextEl)&&(t.isEnd&&!t.params.loop||t.slideNext(),t.isEnd?r(s.lastSlideMessage):r(s.nextSlideMessage)),t.navigation&&t.navigation.$prevEl&&a.is(t.navigation.$prevEl)&&(t.isBeginning&&!t.params.loop||t.slidePrev(),t.isBeginning?r(s.firstSlideMessage):r(s.prevSlideMessage)),t.pagination&&a.is(U(t.params.pagination.bulletClass))&&a[0].click()}function f(){return t.pagination&&t.pagination.bullets&&t.pagination.bullets.length}function g(){return f()&&t.params.pagination.clickable}const v=(e,t,s)=>{n(e),"BUTTON"!==e[0].tagName&&(o(e,"button"),e.on("keydown",m)),p(e,s),function(e,t){e.attr("aria-controls",t)}(e,t)},w=e=>{const s=e.target.closest(`.${t.params.slideClass}`);if(!s||!t.slides.includes(s))return;const a=t.slides.indexOf(s)===t.activeIndex,i=t.params.watchSlidesProgress&&t.visibleSlides&&t.visibleSlides.includes(s);a||i||(t.isHorizontal()?t.el.scrollLeft=0:t.el.scrollTop=0,t.slideTo(t.slides.indexOf(s),0))},b=()=>{const e=t.params.a11y;e.itemRoleDescriptionMessage&&c(d(t.slides),e.itemRoleDescriptionMessage),e.slideRole&&o(d(t.slides),e.slideRole);const s=t.params.loop?t.slides.filter((e=>!e.classList.contains(t.params.slideDuplicateClass))).length:t.slides.length;e.slideLabelMessage&&t.slides.each(((a,i)=>{const r=d(a),n=t.params.loop?parseInt(r.attr("data-swiper-slide-index"),10):i;p(r,e.slideLabelMessage.replace(/\{\{index\}\}/,n+1).replace(/\{\{slidesLength\}\}/,s))}))},x=()=>{const e=t.params.a11y;t.$el.append(i);const s=t.$el;e.containerRoleDescriptionMessage&&c(s,e.containerRoleDescriptionMessage),e.containerMessage&&p(s,e.containerMessage);const a=t.$wrapperEl,r=e.id||a.attr("id")||`swiper-wrapper-${n=16,void 0===n&&(n=16),"x".repeat(n).replace(/x/g,(()=>Math.round(16*Math.random()).toString(16)))}`;var n;const l=t.params.autoplay&&t.params.autoplay.enabled?"off":"polite";var o;let d,u;o=r,a.attr("id",o),function(e,t){e.attr("aria-live",t)}(a,l),b(),t.navigation&&t.navigation.$nextEl&&(d=t.navigation.$nextEl),t.navigation&&t.navigation.$prevEl&&(u=t.navigation.$prevEl),d&&d.length&&v(d,r,e.nextSlideMessage),u&&u.length&&v(u,r,e.prevSlideMessage),g()&&t.pagination.$el.on("keydown",U(t.params.pagination.bulletClass),m),t.$el.on("focus",w,!0)};a("beforeInit",(()=>{i=d(`<span class="${t.params.a11y.notificationClass}" aria-live="assertive" aria-atomic="true"></span>`)})),a("afterInit",(()=>{t.params.a11y.enabled&&x()})),a("slidesLengthChange snapGridLengthChange slidesGridLengthChange",(()=>{t.params.a11y.enabled&&b()})),a("fromEdge toEdge afterInit lock unlock",(()=>{t.params.a11y.enabled&&function(){if(t.params.loop||t.params.rewind||!t.navigation)return;const{$nextEl:e,$prevEl:s}=t.navigation;s&&s.length>0&&(t.isBeginning?(u(s),l(s)):(h(s),n(s))),e&&e.length>0&&(t.isEnd?(u(e),l(e)):(h(e),n(e)))}()})),a("paginationUpdate",(()=>{t.params.a11y.enabled&&function(){const e=t.params.a11y;f()&&t.pagination.bullets.each((s=>{const a=d(s);t.params.pagination.clickable&&(n(a),t.params.pagination.renderBullet||(o(a,"button"),p(a,e.paginationBulletMessage.replace(/\{\{index\}\}/,a.index()+1)))),a.is(`.${t.params.pagination.bulletActiveClass}`)?a.attr("aria-current","true"):a.removeAttr("aria-current")}))}()})),a("destroy",(()=>{t.params.a11y.enabled&&function(){let e,s;i&&i.length>0&&i.remove(),t.navigation&&t.navigation.$nextEl&&(e=t.navigation.$nextEl),t.navigation&&t.navigation.$prevEl&&(s=t.navigation.$prevEl),e&&e.off("keydown",m),s&&s.off("keydown",m),g()&&t.pagination.$el.off("keydown",U(t.params.pagination.bulletClass),m),t.$el.off("focus",w,!0)}()}))},function(e){let{swiper:t,extendParams:s,on:a}=e;s({history:{enabled:!1,root:"",replaceState:!1,key:"slides",keepQuery:!1}});let i=!1,n={};const l=e=>e.toString().replace(/\s+/g,"-").replace(/[^\w-]+/g,"").replace(/--+/g,"-").replace(/^-+/,"").replace(/-+$/,""),o=e=>{const t=r();let s;s=e?new URL(e):t.location;const a=s.pathname.slice(1).split("/").filter((e=>""!==e)),i=a.length;return{key:a[i-2],value:a[i-1]}},d=(e,s)=>{const a=r();if(!i||!t.params.history.enabled)return;let n;n=t.params.url?new URL(t.params.url):a.location;const o=t.slides.eq(s);let d=l(o.attr("data-history"));if(t.params.history.root.length>0){let s=t.params.history.root;"/"===s[s.length-1]&&(s=s.slice(0,s.length-1)),d=`${s}/${e}/${d}`}else n.pathname.includes(e)||(d=`${e}/${d}`);t.params.history.keepQuery&&(d+=n.search);const c=a.history.state;c&&c.value===d||(t.params.history.replaceState?a.history.replaceState({value:d},null,d):a.history.pushState({value:d},null,d))},c=(e,s,a)=>{if(s)for(let i=0,r=t.slides.length;i<r;i+=1){const r=t.slides.eq(i);if(l(r.attr("data-history"))===s&&!r.hasClass(t.params.slideDuplicateClass)){const s=r.index();t.slideTo(s,e,a)}}else t.slideTo(0,e,a)},p=()=>{n=o(t.params.url),c(t.params.speed,n.value,!1)};a("init",(()=>{t.params.history.enabled&&(()=>{const e=r();if(t.params.history){if(!e.history||!e.history.pushState)return t.params.history.enabled=!1,void(t.params.hashNavigation.enabled=!0);i=!0,n=o(t.params.url),(n.key||n.value)&&(c(0,n.value,t.params.runCallbacksOnInit),t.params.history.replaceState||e.addEventListener("popstate",p))}})()})),a("destroy",(()=>{t.params.history.enabled&&(()=>{const e=r();t.params.history.replaceState||e.removeEventListener("popstate",p)})()})),a("transitionEnd _freeModeNoMomentumRelease",(()=>{i&&d(t.params.history.key,t.activeIndex)})),a("slideChange",(()=>{i&&t.params.cssMode&&d(t.params.history.key,t.activeIndex)}))},function(e){let{swiper:t,extendParams:s,emit:i,on:n}=e,l=!1;const o=a(),c=r();s({hashNavigation:{enabled:!1,replaceState:!1,watchState:!1}});const p=()=>{i("hashChange");const e=o.location.hash.replace("#","");if(e!==t.slides.eq(t.activeIndex).attr("data-hash")){const s=t.$wrapperEl.children(`.${t.params.slideClass}[data-hash="${e}"]`).index();if(void 0===s)return;t.slideTo(s)}},u=()=>{if(l&&t.params.hashNavigation.enabled)if(t.params.hashNavigation.replaceState&&c.history&&c.history.replaceState)c.history.replaceState(null,null,`#${t.slides.eq(t.activeIndex).attr("data-hash")}`||""),i("hashSet");else{const e=t.slides.eq(t.activeIndex),s=e.attr("data-hash")||e.attr("data-history");o.location.hash=s||"",i("hashSet")}};n("init",(()=>{t.params.hashNavigation.enabled&&(()=>{if(!t.params.hashNavigation.enabled||t.params.history&&t.params.history.enabled)return;l=!0;const e=o.location.hash.replace("#","");if(e){const s=0;for(let a=0,i=t.slides.length;a<i;a+=1){const i=t.slides.eq(a);if((i.attr("data-hash")||i.attr("data-history"))===e&&!i.hasClass(t.params.slideDuplicateClass)){const e=i.index();t.slideTo(e,s,t.params.runCallbacksOnInit,!0)}}}t.params.hashNavigation.watchState&&d(c).on("hashchange",p)})()})),n("destroy",(()=>{t.params.hashNavigation.enabled&&t.params.hashNavigation.watchState&&d(c).off("hashchange",p)})),n("transitionEnd _freeModeNoMomentumRelease",(()=>{l&&u()})),n("slideChange",(()=>{l&&t.params.cssMode&&u()}))},function(e){let t,{swiper:s,extendParams:i,on:r,emit:n}=e;function l(){if(!s.size)return s.autoplay.running=!1,void(s.autoplay.paused=!1);const e=s.slides.eq(s.activeIndex);let a=s.params.autoplay.delay;e.attr("data-swiper-autoplay")&&(a=e.attr("data-swiper-autoplay")||s.params.autoplay.delay),clearTimeout(t),t=p((()=>{let e;s.params.autoplay.reverseDirection?s.params.loop?(s.loopFix(),e=s.slidePrev(s.params.speed,!0,!0),n("autoplay")):s.isBeginning?s.params.autoplay.stopOnLastSlide?d():(e=s.slideTo(s.slides.length-1,s.params.speed,!0,!0),n("autoplay")):(e=s.slidePrev(s.params.speed,!0,!0),n("autoplay")):s.params.loop?(s.loopFix(),e=s.slideNext(s.params.speed,!0,!0),n("autoplay")):s.isEnd?s.params.autoplay.stopOnLastSlide?d():(e=s.slideTo(0,s.params.speed,!0,!0),n("autoplay")):(e=s.slideNext(s.params.speed,!0,!0),n("autoplay")),(s.params.cssMode&&s.autoplay.running||!1===e)&&l()}),a)}function o(){return void 0===t&&(!s.autoplay.running&&(s.autoplay.running=!0,n("autoplayStart"),l(),!0))}function d(){return!!s.autoplay.running&&(void 0!==t&&(t&&(clearTimeout(t),t=void 0),s.autoplay.running=!1,n("autoplayStop"),!0))}function c(e){s.autoplay.running&&(s.autoplay.paused||(t&&clearTimeout(t),s.autoplay.paused=!0,0!==e&&s.params.autoplay.waitForTransition?["transitionend","webkitTransitionEnd"].forEach((e=>{s.$wrapperEl[0].addEventListener(e,h)})):(s.autoplay.paused=!1,l())))}function u(){const e=a();"hidden"===e.visibilityState&&s.autoplay.running&&c(),"visible"===e.visibilityState&&s.autoplay.paused&&(l(),s.autoplay.paused=!1)}function h(e){s&&!s.destroyed&&s.$wrapperEl&&e.target===s.$wrapperEl[0]&&(["transitionend","webkitTransitionEnd"].forEach((e=>{s.$wrapperEl[0].removeEventListener(e,h)})),s.autoplay.paused=!1,s.autoplay.running?l():d())}function m(){s.params.autoplay.disableOnInteraction?d():(n("autoplayPause"),c()),["transitionend","webkitTransitionEnd"].forEach((e=>{s.$wrapperEl[0].removeEventListener(e,h)}))}function f(){s.params.autoplay.disableOnInteraction||(s.autoplay.paused=!1,n("autoplayResume"),l())}s.autoplay={running:!1,paused:!1},i({autoplay:{enabled:!1,delay:3e3,waitForTransition:!0,disableOnInteraction:!0,stopOnLastSlide:!1,reverseDirection:!1,pauseOnMouseEnter:!1}}),r("init",(()=>{if(s.params.autoplay.enabled){o();a().addEventListener("visibilitychange",u),s.params.autoplay.pauseOnMouseEnter&&(s.$el.on("mouseenter",m),s.$el.on("mouseleave",f))}})),r("beforeTransitionStart",((e,t,a)=>{s.autoplay.running&&(a||!s.params.autoplay.disableOnInteraction?s.autoplay.pause(t):d())})),r("sliderFirstMove",(()=>{s.autoplay.running&&(s.params.autoplay.disableOnInteraction?d():c())})),r("touchEnd",(()=>{s.params.cssMode&&s.autoplay.paused&&!s.params.autoplay.disableOnInteraction&&l()})),r("destroy",(()=>{s.$el.off("mouseenter",m),s.$el.off("mouseleave",f),s.autoplay.running&&d();a().removeEventListener("visibilitychange",u)})),Object.assign(s.autoplay,{pause:c,run:l,start:o,stop:d})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({thumbs:{swiper:null,multipleActiveThumbs:!0,autoScrollOffset:0,slideThumbActiveClass:"swiper-slide-thumb-active",thumbsContainerClass:"swiper-thumbs"}});let i=!1,r=!1;function n(){const e=t.thumbs.swiper;if(!e||e.destroyed)return;const s=e.clickedIndex,a=e.clickedSlide;if(a&&d(a).hasClass(t.params.thumbs.slideThumbActiveClass))return;if(null==s)return;let i;if(i=e.params.loop?parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"),10):s,t.params.loop){let e=t.activeIndex;t.slides.eq(e).hasClass(t.params.slideDuplicateClass)&&(t.loopFix(),t._clientLeft=t.$wrapperEl[0].clientLeft,e=t.activeIndex);const s=t.slides.eq(e).prevAll(`[data-swiper-slide-index="${i}"]`).eq(0).index(),a=t.slides.eq(e).nextAll(`[data-swiper-slide-index="${i}"]`).eq(0).index();i=void 0===s?a:void 0===a?s:a-e<e-s?a:s}t.slideTo(i)}function l(){const{thumbs:e}=t.params;if(i)return!1;i=!0;const s=t.constructor;if(e.swiper instanceof s)t.thumbs.swiper=e.swiper,Object.assign(t.thumbs.swiper.originalParams,{watchSlidesProgress:!0,slideToClickedSlide:!1}),Object.assign(t.thumbs.swiper.params,{watchSlidesProgress:!0,slideToClickedSlide:!1});else if(m(e.swiper)){const a=Object.assign({},e.swiper);Object.assign(a,{watchSlidesProgress:!0,slideToClickedSlide:!1}),t.thumbs.swiper=new s(a),r=!0}return t.thumbs.swiper.$el.addClass(t.params.thumbs.thumbsContainerClass),t.thumbs.swiper.on("tap",n),!0}function o(e){const s=t.thumbs.swiper;if(!s||s.destroyed)return;const a="auto"===s.params.slidesPerView?s.slidesPerViewDynamic():s.params.slidesPerView;let i=1;const r=t.params.thumbs.slideThumbActiveClass;if(t.params.slidesPerView>1&&!t.params.centeredSlides&&(i=t.params.slidesPerView),t.params.thumbs.multipleActiveThumbs||(i=1),i=Math.floor(i),s.slides.removeClass(r),s.params.loop||s.params.virtual&&s.params.virtual.enabled)for(let e=0;e<i;e+=1)s.$wrapperEl.children(`[data-swiper-slide-index="${t.realIndex+e}"]`).addClass(r);else for(let e=0;e<i;e+=1)s.slides.eq(t.realIndex+e).addClass(r);const n=t.params.thumbs.autoScrollOffset,l=n&&!s.params.loop;if(t.realIndex!==s.realIndex||l){let i,r,o=s.activeIndex;if(s.params.loop){s.slides.eq(o).hasClass(s.params.slideDuplicateClass)&&(s.loopFix(),s._clientLeft=s.$wrapperEl[0].clientLeft,o=s.activeIndex);const e=s.slides.eq(o).prevAll(`[data-swiper-slide-index="${t.realIndex}"]`).eq(0).index(),a=s.slides.eq(o).nextAll(`[data-swiper-slide-index="${t.realIndex}"]`).eq(0).index();i=void 0===e?a:void 0===a?e:a-o==o-e?s.params.slidesPerGroup>1?a:o:a-o<o-e?a:e,r=t.activeIndex>t.previousIndex?"next":"prev"}else i=t.realIndex,r=i>t.previousIndex?"next":"prev";l&&(i+="next"===r?n:-1*n),s.visibleSlidesIndexes&&s.visibleSlidesIndexes.indexOf(i)<0&&(s.params.centeredSlides?i=i>o?i-Math.floor(a/2)+1:i+Math.floor(a/2)-1:i>o&&s.params.slidesPerGroup,s.slideTo(i,e?0:void 0))}}t.thumbs={swiper:null},a("beforeInit",(()=>{const{thumbs:e}=t.params;e&&e.swiper&&(l(),o(!0))})),a("slideChange update resize observerUpdate",(()=>{o()})),a("setTransition",((e,s)=>{const a=t.thumbs.swiper;a&&!a.destroyed&&a.setTransition(s)})),a("beforeDestroy",(()=>{const e=t.thumbs.swiper;e&&!e.destroyed&&r&&e.destroy()})),Object.assign(t.thumbs,{init:l,update:o})},function(e){let{swiper:t,extendParams:s,emit:a,once:i}=e;s({freeMode:{enabled:!1,momentum:!0,momentumRatio:1,momentumBounce:!0,momentumBounceRatio:1,momentumVelocityRatio:1,sticky:!1,minimumVelocity:.02}}),Object.assign(t,{freeMode:{onTouchStart:function(){const e=t.getTranslate();t.setTranslate(e),t.setTransition(0),t.touchEventsData.velocities.length=0,t.freeMode.onTouchEnd({currentPos:t.rtl?t.translate:-t.translate})},onTouchMove:function(){const{touchEventsData:e,touches:s}=t;0===e.velocities.length&&e.velocities.push({position:s[t.isHorizontal()?"startX":"startY"],time:e.touchStartTime}),e.velocities.push({position:s[t.isHorizontal()?"currentX":"currentY"],time:u()})},onTouchEnd:function(e){let{currentPos:s}=e;const{params:r,$wrapperEl:n,rtlTranslate:l,snapGrid:o,touchEventsData:d}=t,c=u()-d.touchStartTime;if(s<-t.minTranslate())t.slideTo(t.activeIndex);else if(s>-t.maxTranslate())t.slides.length<o.length?t.slideTo(o.length-1):t.slideTo(t.slides.length-1);else{if(r.freeMode.momentum){if(d.velocities.length>1){const e=d.velocities.pop(),s=d.velocities.pop(),a=e.position-s.position,i=e.time-s.time;t.velocity=a/i,t.velocity/=2,Math.abs(t.velocity)<r.freeMode.minimumVelocity&&(t.velocity=0),(i>150||u()-e.time>300)&&(t.velocity=0)}else t.velocity=0;t.velocity*=r.freeMode.momentumVelocityRatio,d.velocities.length=0;let e=1e3*r.freeMode.momentumRatio;const s=t.velocity*e;let c=t.translate+s;l&&(c=-c);let p,h=!1;const m=20*Math.abs(t.velocity)*r.freeMode.momentumBounceRatio;let f;if(c<t.maxTranslate())r.freeMode.momentumBounce?(c+t.maxTranslate()<-m&&(c=t.maxTranslate()-m),p=t.maxTranslate(),h=!0,d.allowMomentumBounce=!0):c=t.maxTranslate(),r.loop&&r.centeredSlides&&(f=!0);else if(c>t.minTranslate())r.freeMode.momentumBounce?(c-t.minTranslate()>m&&(c=t.minTranslate()+m),p=t.minTranslate(),h=!0,d.allowMomentumBounce=!0):c=t.minTranslate(),r.loop&&r.centeredSlides&&(f=!0);else if(r.freeMode.sticky){let e;for(let t=0;t<o.length;t+=1)if(o[t]>-c){e=t;break}c=Math.abs(o[e]-c)<Math.abs(o[e-1]-c)||"next"===t.swipeDirection?o[e]:o[e-1],c=-c}if(f&&i("transitionEnd",(()=>{t.loopFix()})),0!==t.velocity){if(e=l?Math.abs((-c-t.translate)/t.velocity):Math.abs((c-t.translate)/t.velocity),r.freeMode.sticky){const s=Math.abs((l?-c:c)-t.translate),a=t.slidesSizesGrid[t.activeIndex];e=s<a?r.speed:s<2*a?1.5*r.speed:2.5*r.speed}}else if(r.freeMode.sticky)return void t.slideToClosest();r.freeMode.momentumBounce&&h?(t.updateProgress(p),t.setTransition(e),t.setTranslate(c),t.transitionStart(!0,t.swipeDirection),t.animating=!0,n.transitionEnd((()=>{t&&!t.destroyed&&d.allowMomentumBounce&&(a("momentumBounce"),t.setTransition(r.speed),setTimeout((()=>{t.setTranslate(p),n.transitionEnd((()=>{t&&!t.destroyed&&t.transitionEnd()}))}),0))}))):t.velocity?(a("_freeModeNoMomentumRelease"),t.updateProgress(c),t.setTransition(e),t.setTranslate(c),t.transitionStart(!0,t.swipeDirection),t.animating||(t.animating=!0,n.transitionEnd((()=>{t&&!t.destroyed&&t.transitionEnd()})))):t.updateProgress(c),t.updateActiveIndex(),t.updateSlidesClasses()}else{if(r.freeMode.sticky)return void t.slideToClosest();r.freeMode&&a("_freeModeNoMomentumRelease")}(!r.freeMode.momentum||c>=r.longSwipesMs)&&(t.updateProgress(),t.updateActiveIndex(),t.updateSlidesClasses())}}}})},function(e){let t,s,a,{swiper:i,extendParams:r}=e;r({grid:{rows:1,fill:"column"}}),i.grid={initSlides:e=>{const{slidesPerView:r}=i.params,{rows:n,fill:l}=i.params.grid;s=t/n,a=Math.floor(e/n),t=Math.floor(e/n)===e/n?e:Math.ceil(e/n)*n,"auto"!==r&&"row"===l&&(t=Math.max(t,r*n))},updateSlide:(e,r,n,l)=>{const{slidesPerGroup:o,spaceBetween:d}=i.params,{rows:c,fill:p}=i.params.grid;let u,h,m;if("row"===p&&o>1){const s=Math.floor(e/(o*c)),a=e-c*o*s,i=0===s?o:Math.min(Math.ceil((n-s*c*o)/c),o);m=Math.floor(a/i),h=a-m*i+s*o,u=h+m*t/c,r.css({"-webkit-order":u,order:u})}else"column"===p?(h=Math.floor(e/c),m=e-h*c,(h>a||h===a&&m===c-1)&&(m+=1,m>=c&&(m=0,h+=1))):(m=Math.floor(e/s),h=e-m*s);r.css(l("margin-top"),0!==m?d&&`${d}px`:"")},updateWrapperSize:(e,s,a)=>{const{spaceBetween:r,centeredSlides:n,roundLengths:l}=i.params,{rows:o}=i.params.grid;if(i.virtualSize=(e+r)*t,i.virtualSize=Math.ceil(i.virtualSize/o)-r,i.$wrapperEl.css({[a("width")]:`${i.virtualSize+r}px`}),n){s.splice(0,s.length);const e=[];for(let t=0;t<s.length;t+=1){let a=s[t];l&&(a=Math.floor(a)),s[t]<i.virtualSize+s[0]&&e.push(a)}s.push(...e)}}}},function(e){let{swiper:t}=e;Object.assign(t,{appendSlide:K.bind(t),prependSlide:Z.bind(t),addSlide:Q.bind(t),removeSlide:J.bind(t),removeAllSlides:ee.bind(t)})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({fadeEffect:{crossFade:!1,transformEl:null}}),te({effect:"fade",swiper:t,on:a,setTranslate:()=>{const{slides:e}=t,s=t.params.fadeEffect;for(let a=0;a<e.length;a+=1){const e=t.slides.eq(a);let i=-e[0].swiperSlideOffset;t.params.virtualTranslate||(i-=t.translate);let r=0;t.isHorizontal()||(r=i,i=0);const n=t.params.fadeEffect.crossFade?Math.max(1-Math.abs(e[0].progress),0):1+Math.min(Math.max(e[0].progress,-1),0);se(s,e).css({opacity:n}).transform(`translate3d(${i}px, ${r}px, 0px)`)}},setTransition:e=>{const{transformEl:s}=t.params.fadeEffect;(s?t.slides.find(s):t.slides).transition(e),ae({swiper:t,duration:e,transformEl:s,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({cubeEffect:{slideShadows:!0,shadow:!0,shadowOffset:20,shadowScale:.94}});const i=(e,t,s)=>{let a=s?e.find(".swiper-slide-shadow-left"):e.find(".swiper-slide-shadow-top"),i=s?e.find(".swiper-slide-shadow-right"):e.find(".swiper-slide-shadow-bottom");0===a.length&&(a=d(`<div class="swiper-slide-shadow-${s?"left":"top"}"></div>`),e.append(a)),0===i.length&&(i=d(`<div class="swiper-slide-shadow-${s?"right":"bottom"}"></div>`),e.append(i)),a.length&&(a[0].style.opacity=Math.max(-t,0)),i.length&&(i[0].style.opacity=Math.max(t,0))};te({effect:"cube",swiper:t,on:a,setTranslate:()=>{const{$el:e,$wrapperEl:s,slides:a,width:r,height:n,rtlTranslate:l,size:o,browser:c}=t,p=t.params.cubeEffect,u=t.isHorizontal(),h=t.virtual&&t.params.virtual.enabled;let m,f=0;p.shadow&&(u?(m=s.find(".swiper-cube-shadow"),0===m.length&&(m=d('<div class="swiper-cube-shadow"></div>'),s.append(m)),m.css({height:`${r}px`})):(m=e.find(".swiper-cube-shadow"),0===m.length&&(m=d('<div class="swiper-cube-shadow"></div>'),e.append(m))));for(let e=0;e<a.length;e+=1){const t=a.eq(e);let s=e;h&&(s=parseInt(t.attr("data-swiper-slide-index"),10));let r=90*s,n=Math.floor(r/360);l&&(r=-r,n=Math.floor(-r/360));const d=Math.max(Math.min(t[0].progress,1),-1);let c=0,m=0,g=0;s%4==0?(c=4*-n*o,g=0):(s-1)%4==0?(c=0,g=4*-n*o):(s-2)%4==0?(c=o+4*n*o,g=o):(s-3)%4==0&&(c=-o,g=3*o+4*o*n),l&&(c=-c),u||(m=c,c=0);const v=`rotateX(${u?0:-r}deg) rotateY(${u?r:0}deg) translate3d(${c}px, ${m}px, ${g}px)`;d<=1&&d>-1&&(f=90*s+90*d,l&&(f=90*-s-90*d)),t.transform(v),p.slideShadows&&i(t,d,u)}if(s.css({"-webkit-transform-origin":`50% 50% -${o/2}px`,"transform-origin":`50% 50% -${o/2}px`}),p.shadow)if(u)m.transform(`translate3d(0px, ${r/2+p.shadowOffset}px, ${-r/2}px) rotateX(90deg) rotateZ(0deg) scale(${p.shadowScale})`);else{const e=Math.abs(f)-90*Math.floor(Math.abs(f)/90),t=1.5-(Math.sin(2*e*Math.PI/360)/2+Math.cos(2*e*Math.PI/360)/2),s=p.shadowScale,a=p.shadowScale/t,i=p.shadowOffset;m.transform(`scale3d(${s}, 1, ${a}) translate3d(0px, ${n/2+i}px, ${-n/2/a}px) rotateX(-90deg)`)}const g=c.isSafari||c.isWebView?-o/2:0;s.transform(`translate3d(0px,0,${g}px) rotateX(${t.isHorizontal()?0:f}deg) rotateY(${t.isHorizontal()?-f:0}deg)`),s[0].style.setProperty("--swiper-cube-translate-z",`${g}px`)},setTransition:e=>{const{$el:s,slides:a}=t;a.transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e),t.params.cubeEffect.shadow&&!t.isHorizontal()&&s.find(".swiper-cube-shadow").transition(e)},recreateShadows:()=>{const e=t.isHorizontal();t.slides.each((t=>{const s=Math.max(Math.min(t.progress,1),-1);i(d(t),s,e)}))},getEffectParams:()=>t.params.cubeEffect,perspective:()=>!0,overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,resistanceRatio:0,spaceBetween:0,centeredSlides:!1,virtualTranslate:!0})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({flipEffect:{slideShadows:!0,limitRotation:!0,transformEl:null}});const i=(e,s,a)=>{let i=t.isHorizontal()?e.find(".swiper-slide-shadow-left"):e.find(".swiper-slide-shadow-top"),r=t.isHorizontal()?e.find(".swiper-slide-shadow-right"):e.find(".swiper-slide-shadow-bottom");0===i.length&&(i=ie(a,e,t.isHorizontal()?"left":"top")),0===r.length&&(r=ie(a,e,t.isHorizontal()?"right":"bottom")),i.length&&(i[0].style.opacity=Math.max(-s,0)),r.length&&(r[0].style.opacity=Math.max(s,0))};te({effect:"flip",swiper:t,on:a,setTranslate:()=>{const{slides:e,rtlTranslate:s}=t,a=t.params.flipEffect;for(let r=0;r<e.length;r+=1){const n=e.eq(r);let l=n[0].progress;t.params.flipEffect.limitRotation&&(l=Math.max(Math.min(n[0].progress,1),-1));const o=n[0].swiperSlideOffset;let d=-180*l,c=0,p=t.params.cssMode?-o-t.translate:-o,u=0;t.isHorizontal()?s&&(d=-d):(u=p,p=0,c=-d,d=0),n[0].style.zIndex=-Math.abs(Math.round(l))+e.length,a.slideShadows&&i(n,l,a);const h=`translate3d(${p}px, ${u}px, 0px) rotateX(${c}deg) rotateY(${d}deg)`;se(a,n).transform(h)}},setTransition:e=>{const{transformEl:s}=t.params.flipEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e),ae({swiper:t,duration:e,transformEl:s})},recreateShadows:()=>{const e=t.params.flipEffect;t.slides.each((s=>{const a=d(s);let r=a[0].progress;t.params.flipEffect.limitRotation&&(r=Math.max(Math.min(s.progress,1),-1)),i(a,r,e)}))},getEffectParams:()=>t.params.flipEffect,perspective:()=>!0,overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({coverflowEffect:{rotate:50,stretch:0,depth:100,scale:1,modifier:1,slideShadows:!0,transformEl:null}}),te({effect:"coverflow",swiper:t,on:a,setTranslate:()=>{const{width:e,height:s,slides:a,slidesSizesGrid:i}=t,r=t.params.coverflowEffect,n=t.isHorizontal(),l=t.translate,o=n?e/2-l:s/2-l,d=n?r.rotate:-r.rotate,c=r.depth;for(let e=0,t=a.length;e<t;e+=1){const t=a.eq(e),s=i[e],l=(o-t[0].swiperSlideOffset-s/2)/s,p="function"==typeof r.modifier?r.modifier(l):l*r.modifier;let u=n?d*p:0,h=n?0:d*p,m=-c*Math.abs(p),f=r.stretch;"string"==typeof f&&-1!==f.indexOf("%")&&(f=parseFloat(r.stretch)/100*s);let g=n?0:f*p,v=n?f*p:0,w=1-(1-r.scale)*Math.abs(p);Math.abs(v)<.001&&(v=0),Math.abs(g)<.001&&(g=0),Math.abs(m)<.001&&(m=0),Math.abs(u)<.001&&(u=0),Math.abs(h)<.001&&(h=0),Math.abs(w)<.001&&(w=0);const b=`translate3d(${v}px,${g}px,${m}px)  rotateX(${h}deg) rotateY(${u}deg) scale(${w})`;if(se(r,t).transform(b),t[0].style.zIndex=1-Math.abs(Math.round(p)),r.slideShadows){let e=n?t.find(".swiper-slide-shadow-left"):t.find(".swiper-slide-shadow-top"),s=n?t.find(".swiper-slide-shadow-right"):t.find(".swiper-slide-shadow-bottom");0===e.length&&(e=ie(r,t,n?"left":"top")),0===s.length&&(s=ie(r,t,n?"right":"bottom")),e.length&&(e[0].style.opacity=p>0?p:0),s.length&&(s[0].style.opacity=-p>0?-p:0)}}},setTransition:e=>{const{transformEl:s}=t.params.coverflowEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e)},perspective:()=>!0,overwriteParams:()=>({watchSlidesProgress:!0})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({creativeEffect:{transformEl:null,limitProgress:1,shadowPerProgress:!1,progressMultiplier:1,perspective:!0,prev:{translate:[0,0,0],rotate:[0,0,0],opacity:1,scale:1},next:{translate:[0,0,0],rotate:[0,0,0],opacity:1,scale:1}}});const i=e=>"string"==typeof e?e:`${e}px`;te({effect:"creative",swiper:t,on:a,setTranslate:()=>{const{slides:e,$wrapperEl:s,slidesSizesGrid:a}=t,r=t.params.creativeEffect,{progressMultiplier:n}=r,l=t.params.centeredSlides;if(l){const e=a[0]/2-t.params.slidesOffsetBefore||0;s.transform(`translateX(calc(50% - ${e}px))`)}for(let s=0;s<e.length;s+=1){const a=e.eq(s),o=a[0].progress,d=Math.min(Math.max(a[0].progress,-r.limitProgress),r.limitProgress);let c=d;l||(c=Math.min(Math.max(a[0].originalProgress,-r.limitProgress),r.limitProgress));const p=a[0].swiperSlideOffset,u=[t.params.cssMode?-p-t.translate:-p,0,0],h=[0,0,0];let m=!1;t.isHorizontal()||(u[1]=u[0],u[0]=0);let f={translate:[0,0,0],rotate:[0,0,0],scale:1,opacity:1};d<0?(f=r.next,m=!0):d>0&&(f=r.prev,m=!0),u.forEach(((e,t)=>{u[t]=`calc(${e}px + (${i(f.translate[t])} * ${Math.abs(d*n)}))`})),h.forEach(((e,t)=>{h[t]=f.rotate[t]*Math.abs(d*n)})),a[0].style.zIndex=-Math.abs(Math.round(o))+e.length;const g=u.join(", "),v=`rotateX(${h[0]}deg) rotateY(${h[1]}deg) rotateZ(${h[2]}deg)`,w=c<0?`scale(${1+(1-f.scale)*c*n})`:`scale(${1-(1-f.scale)*c*n})`,b=c<0?1+(1-f.opacity)*c*n:1-(1-f.opacity)*c*n,x=`translate3d(${g}) ${v} ${w}`;if(m&&f.shadow||!m){let e=a.children(".swiper-slide-shadow");if(0===e.length&&f.shadow&&(e=ie(r,a)),e.length){const t=r.shadowPerProgress?d*(1/r.limitProgress):d;e[0].style.opacity=Math.min(Math.max(Math.abs(t),0),1)}}const y=se(r,a);y.transform(x).css({opacity:b}),f.origin&&y.css("transform-origin",f.origin)}},setTransition:e=>{const{transformEl:s}=t.params.creativeEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow").transition(e),ae({swiper:t,duration:e,transformEl:s,allSlides:!0})},perspective:()=>t.params.creativeEffect.perspective,overwriteParams:()=>({watchSlidesProgress:!0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({cardsEffect:{slideShadows:!0,transformEl:null,rotate:!0}}),te({effect:"cards",swiper:t,on:a,setTranslate:()=>{const{slides:e,activeIndex:s}=t,a=t.params.cardsEffect,{startTranslate:i,isTouched:r}=t.touchEventsData,n=t.translate;for(let l=0;l<e.length;l+=1){const o=e.eq(l),d=o[0].progress,c=Math.min(Math.max(d,-4),4);let p=o[0].swiperSlideOffset;t.params.centeredSlides&&!t.params.cssMode&&t.$wrapperEl.transform(`translateX(${t.minTranslate()}px)`),t.params.centeredSlides&&t.params.cssMode&&(p-=e[0].swiperSlideOffset);let u=t.params.cssMode?-p-t.translate:-p,h=0;const m=-100*Math.abs(c);let f=1,g=-2*c,v=8-.75*Math.abs(c);const w=t.virtual&&t.params.virtual.enabled?t.virtual.from+l:l,b=(w===s||w===s-1)&&c>0&&c<1&&(r||t.params.cssMode)&&n<i,x=(w===s||w===s+1)&&c<0&&c>-1&&(r||t.params.cssMode)&&n>i;if(b||x){const e=(1-Math.abs((Math.abs(c)-.5)/.5))**.5;g+=-28*c*e,f+=-.5*e,v+=96*e,h=-25*e*Math.abs(c)+"%"}if(u=c<0?`calc(${u}px + (${v*Math.abs(c)}%))`:c>0?`calc(${u}px + (-${v*Math.abs(c)}%))`:`${u}px`,!t.isHorizontal()){const e=h;h=u,u=e}const y=c<0?""+(1+(1-f)*c):""+(1-(1-f)*c),E=`\n        translate3d(${u}, ${h}, ${m}px)\n        rotateZ(${a.rotate?g:0}deg)\n        scale(${y})\n      `;if(a.slideShadows){let e=o.find(".swiper-slide-shadow");0===e.length&&(e=ie(a,o)),e.length&&(e[0].style.opacity=Math.min(Math.max((Math.abs(c)-.5)/.5,0),1))}o[0].style.zIndex=-Math.abs(Math.round(d))+e.length;se(a,o).transform(E)}},setTransition:e=>{const{transformEl:s}=t.params.cardsEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow").transition(e),ae({swiper:t,duration:e,transformEl:s})},perspective:()=>!0,overwriteParams:()=>({watchSlidesProgress:!0,virtualTranslate:!t.params.cssMode})})}];return V.use(re),V}));
//# sourceMappingURL=swiper-bundle.min.js.map