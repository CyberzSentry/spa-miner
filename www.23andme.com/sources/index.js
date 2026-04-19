window.PPS = (function () {
  'use strict'

  var overlayDiv = {}
  var popupDiv = {}
  var emailInput = {}
  var overflowDefault = 'visible'
  var shown = false
  var counterInterval
  var stylesheet
  var lastFocusedEl
  var context = null
  var template = null
  var optly = null
  var campaign = null
  var feature = {
    on: false,
  }
  var storeHost = 'https://store.23andme.com'
  var settings = {
    minimumSecOnSite: 6, // seconds
    showOncePerSession: true,
    locale: 'en-us',
    showWithoutTrigger: false,
    colCount: 'one',
    countdown: false,
    style: '',
  }
  var media = {
    tabletDown: window.matchMedia(`(max-width: 1024px)`),
  }

  var env = 'prd'

  // added values from nextpub
  if (window.POP_UP_SHOP) {
    settings.locale = window.POP_UP_SHOP.locale
    if (window.POP_UP_SHOP.env === 'dev' || window.POP_UP_SHOP.env === 'int') {
      env = 'dev'
    }
  }
  var stylesheetSrc =
    env === 'prd'
      ? `https://www.23andme.com/assets/pop-up-shop/styles.css`
      : '/assets/pop-up-shop/styles.css'
  var logoSrc =
    env === 'prd'
      ? `https://www.23andme.com/assets/pop-up-shop/icons/logo.svg`
      : '/assets/pop-up-shop/icons/logo.svg'
  var checkSrc =
    env === 'prd'
      ? `https://www.23andme.com/assets/pop-up-shop/icons/check.svg`
      : '/assets/pop-up-shop/icons/check.svg'

  var cookieManager = {
    create: function (name, value, { days, sessionOnly, secure, domain }) {
      let expires = ''
      if (sessionOnly) expires = '; expires=0'
      else if (days) {
        let date = new Date()
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
        expires = '; expires=' + date.toGMTString()
      }
      const secureVal = secure ? '; secure' : ''
      const domainVal = domain ? '; domain=' + domain : ''

      document.cookie = `${name}=${value}; path=/; ${
        expires + secureVal + domainVal
      }`
    },
    get: function (name) {
      let nameEQ = name + '='
      let ca = document.cookie.split(';')
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i]
        while (c.charAt(0) == ' ') c = c.substring(1, c.length)
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length)
      }
      return null
    },
  }
  var getDate = (
    year,
    month,
    day = 1,
    hours = 0,
    minutes = 0,
    seconds = 0,
    milliseconds = 0
  ) => new Date(year, month - 1, day, hours, minutes, seconds, milliseconds)
  var localizedDate = function (date) {
    if (settings.locale === 'en-gb') {
      return date && date.replace('.', '').split(' ').reverse().join(' ')
    }
    return date
  }
  var changeSettings = function (opts) {
    settings = { ...settings, ...opts }
  }
  var domReady = function (callback) {
    document.readyState === 'interactive' || document.readyState === 'complete'
      ? callback()
      : document.addEventListener('DOMContentLoaded', callback)
  }
  var isValidEmail = function (email) {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    const specRe = /[\r|\n|\t|\|]/
    return re.test(email) && !specRe.test(email)
  }

  var getTimeDiff = function (endTime, startTime) {
    // Find the distance between now and the feature end date
    let distance = endTime - startTime
    let days = Math.floor(distance / (1000 * 60 * 60 * 24))
    let hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    )
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
    if (days < 10) days = '0' + days
    if (hours < 10) hours = '0' + hours
    if (minutes < 10) minutes = '0' + minutes
    return { days, hours, minutes, distance }
  }
  var isStore = function () {
    return window.location.href.includes(storeHost)
  }
  var hasTotalHealthOnlyInCart = function () {
    if (!isStore() || settings.locale !== 'en-us') return false // unable to determine outside of store or non-US locale
    const pathname = window.location.pathname

    if (pathname.endsWith('/cart/')) {
      return hasTotalHealthOnlyOnCartPage()
    } else if (pathname.endsWith('/checkout/')) {
      return hasTotalHealthOnlyOnCheckoutPage()
    }

    return false
  }
  var hasTotalHealthOnlyOnCartPage = function () {
    if (!TTAM && !TTAM.kit_counts) return false

    const hasTotalHealth = TTAM.kit_counts.total_health > 0
    const otherCartItems = Object.entries(TTAM.kit_counts).filter(function ([
      item,
      count,
    ]) {
      return item !== 'total_health' && count > 0
    })

    return hasTotalHealth && otherCartItems.length === 0
  }
  var hasTotalHealthOnlyOnCheckoutPage = function () {
    const ctxElement = document.getElementById('context_data')
    if (!ctxElement) return false
    let ctx = {}
    try {
      ctx = JSON.parse(ctxElement.textContent)
    } catch {
      return false
    }
    const kits = ctx.cart?.kits || []
    const possibleAliases = [
      'total_health',
      'us_exome_health_subs_12_mo_prepaid',
    ]
    const totalHealthKits = kits.filter(function (kit) {
      return possibleAliases.includes(kit.alias)
    })

    // if has total health kit, but no other kits, then it's total health only
    return totalHealthKits.length > 0 && totalHealthKits.length === kits.length
  }
  var isOptlyVariation = function (variation) {
    if (env === 'prd') {
      // returns `true` or `undefined`
      return window?.TTAM_OPTLY?.variation[variation]
    } else {
      const params = new URLSearchParams(window.location.search)
      return params.get('variation') === variation
    }
  }
  var getOptlyData = function (optlyTemplate = template) {
    var optlyData = cookieManager.get('ttam_optly') || '{}'

    try {
      optlyData = JSON.parse(optlyData)
    } catch {
      optlyData = {}
    }

    // return data associated with template
    return (
      (feature.on && optlyData[feature.name]
        ? optlyData[feature.name][optlyTemplate]
        : optlyData[optlyTemplate]) || {}
    )
  }
  var fetchContextData = async function () {
    const params = window.location.search
      ? `&${window.location.search.slice(1)}` // remove question mark (?)
      : ''
    const FEATURE_ENDPOINT = `/api/context?path=${settings.locale}&host=${window.location.host}${params}`
    try {
      let response
      if (env === 'prd') {
        response = await fetch(`https://www.23andme.com${FEATURE_ENDPOINT}`)
      } else {
        response = await fetch(`${FEATURE_ENDPOINT}`)
      }
      const json = await response.json()
      const { context } = json
      return context
    } catch {
      return null
    }
  }
  var getFeatureCopy = function (popUpData) {
    let featureCopy = {}
    const defaultFeatureCopy = {
      ENTRANCE: {
        eyebrow: 'Want to learn more',
        heading: 'Enter your email to unlock the latest from 23andMe',
        paragraph: '',
      },
      GENERAL_ABANDON: {
        eyebrow: 'Want to learn more',
        heading: 'Get the latest from 23andMe: News and Special Offers',
        paragraph: '',
      },
      TIMER: {
        eyebrow: 'Sorry to see you go',
        paragraph: '',
      },
      DISCLAIMER: '',
    }
    if (popUpData) {
      let featureDisclaimer
      if (template === 'ENTRANCE') {
        featureDisclaimer = popUpData.entrance.disclaimer
      }
      if (template === 'GENERAL_ABANDON') {
        featureDisclaimer = popUpData.generalAbandon.disclaimer
      }
      if (template === 'TIMER') {
        featureDisclaimer = popUpData.timer.disclaimer
      }

      featureCopy = {
        ENTRANCE: {
          ...defaultFeatureCopy.ENTRANCE,
          ...popUpData.entrance,
        },
        SUCCESS: popUpData.success,
        GENERAL_ABANDON: {
          ...defaultFeatureCopy.GENERAL_ABANDON,
          ...popUpData.generalAbandon,
        },
        TIMER: {
          ...defaultFeatureCopy.TIMER,
          ...popUpData.timer,
        },
        DISCLAIMER: featureDisclaimer,
      }
    }

    return featureCopy
  }
  var handleFeature = function () {
    if (!context) return
    if (template === 'TH_GENERAL_ABANDON') return // use default template
    const { popups: contextPopUpsData } = context
    const popupContextData = contextPopUpsData[0]
    if (contextPopUpsData.length > 0) {
      feature = {
        on: true,
        campaignMMYY: popupContextData.email.campaignId,
        name: popupContextData.slug,
        copy: getFeatureCopy(popupContextData.content),
        endDate: popupContextData.feature.end,
        noTHDisclaimer: true,
      }
    }
  }
  var isPopupDisabled = function () {
    // const { features = [] } = context || {}

    // disable if any of these conditions are true
    return [hasTotalHealthOnlyInCart()].some((test) => test)
  }
  var sendHeapEvent = (eventName, data = {}) => {
    var defaults = {
      pageSource: window.location.pathname,
      locale: settings.locale,
    }

    data = { ...defaults, ...data }

    if (window.heap && window.heap.track) {
      window.heap.track(eventName, data)
    }
  }
  var sendToAudience = function () {
    if (window.Krux) {
      window.Krux('ns:twentythreeandme', 'consent:set', {
        dc: true,
        al: true,
        tg: true,
        cd: true,
        sh: true,
        re: true,
      })
    }
  }
  var hideECAPPopUpForOptedInUser = function () {
    let optedInUserId = localStorage.getItem('kxtwentythreeandme_segs')
    if (!optedInUserId) return
    const { locale, countdown } = settings
    let segmentIds = {
      'en-us': ['u3fvc9fxp', 'u3fur8mtn'],
      'en-ca': ['u3fvi5fvl', 'u3fu1ujhb'],
      'en-gb': ['u3fvl1o4x', 'u3fuyvyxv'],
    }
    // hide only email capture pop-ups if user is opted in
    if (!countdown && segmentIds[locale].includes(optedInUserId)) shown = true
  }
  var addCSS = function () {
    if (stylesheet) return
    // Create the style element
    let link = document.createElement('link')
    link.id = 'pop-up-shop-stylesheet'
    link.rel = 'stylesheet'
    link.href = stylesheetSrc
    link.type = 'text/css'
    link.media = 'print'
    // Insert it before other existing style
    document.head.insertBefore(
      link,
      document.getElementsByTagName('style')[0] || null
    )
    stylesheet = document.getElementById('pop-up-shop-stylesheet')
  }
  var addPopup = function (version) {
    overlayDiv = document.createElement('div')
    overlayDiv.id = 'ppsOverlay'
    document.body.appendChild(overlayDiv)
    popupDiv = document.getElementById('ppsPopUp')
    if (!popupDiv) popupDiv = document.createElement('div')
    popupDiv.id = 'ppsPopUp'
    popupDiv.innerHTML = version
    if (feature.on && settings.colCount !== 'two')
      popupDiv.classList = 'ppsGradientBorder'
    document.body.appendChild(popupDiv)
  }
  var hidePopup = function () {
    overlayDiv.style.display = 'none'
    popupDiv.style.display = 'none'

    // Set body overflow back to default to show scrollbars
    document.body.style.overflow = overflowDefault
    lastFocusedEl.focus()
  }
  var popupHasShown = function () {
    return cookieManager.get('pop_up_shop_session') === 'true' || shown
  }
  var reachMaxOverlay = function () {
    return settings.showOncePerSession && popupHasShown()
  }
  var hasKitsInCart = function () {
    let kitsInCart = cookieManager.get(`cart_count.${settings.locale}`)
    return kitsInCart && parseInt(kitsInCart) > 0
  }
  var isTriggerPage = function () {
    const triggerPages = [
      '/howitworks',
      '/genetic-science',
      '/privacy',
      '/research',
      '/stories',
    ]
    return (
      triggerPages.find(function (path) {
        return window.location.href.includes(path) === true
      }) !== undefined
    )
  }
  var getCampaignName = function () {
    /**
     * For reference the campaign id should be in this format: popup_{{entrance || abandon}}_evergreen OR
     * popup_{{entrance || abandon}}_promo_{{month}}_{{year}}. For promos, {{month}}_{{year}} should come
     * from {{feature.campaignMMYY}}
     */

    if (template === 'TH_GENERAL_ABANDON') {
      return 'total_health_relaunch_2024'
    }

    if (feature.on) {
      if (template === 'ENTRANCE') {
        return (
          settings.optlyCampaign ||
          `popup_entrance_promo_${feature.campaignMMYY}`
        )
      } else {
        return (
          settings.optlyCampaign ||
          `popup_abandon_promo_${feature.campaignMMYY}`
        )
      }
    } else if (template === 'ENTRANCE') {
      return 'popup_entrance_evergreen'
    }
    return 'popup_abandon_evergreen'
  }
  var getTemplateName = function () {
    if (hasKitsInCart() || isStore()) {
      return 'TIMER'
    } else if (isTriggerPage()) {
      return 'ENTRANCE'
    } else if (window.location.pathname === '/total-health/') {
      return 'TH_GENERAL_ABANDON'
    }

    return 'GENERAL_ABANDON'
  }
  var isTimerTemplate = function () {
    return template === 'TIMER'
  }
  var triggerPopUpOnIdle = function () {
    let idleTimeout
    const delay = 60 * 1000 // 60 secs

    const startTimeout = function () {
      clearTimeout(idleTimeout)
      idleTimeout = setTimeout(showPopup, delay)
    }

    startTimeout()
    document.addEventListener('touchstart', startTimeout)
    document.addEventListener('touchmove', startTimeout)
  }
  var triggerPopUpOnExit = function () {
    document.addEventListener('mouseout', function (e) {
      // If the current mouse Y position is not within 50px of the top edge of the viewport, return.
      if (e.clientY >= 50) return
      let from = e.relatedTarget || e.toElement
      if (!from) showPopup()
    })
  }
  var triggerEvent = function () {
    if (media.tabletDown.matches) {
      triggerPopUpOnIdle()
    } else {
      triggerPopUpOnExit()
    }
  }
  var handleSubmit = async function (email, source) {
    const EMAIL_ENDPOINT = '/api/email-capture'
    const localEmailEndpoint =
      env === 'prd'
        ? `https://www.23andme.com${EMAIL_ENDPOINT}`
        : EMAIL_ENDPOINT
    campaign = getCampaignName()

    // track with CIO
    try {
      window.TTAM.cio.identifyProspect(email)
    } catch (e) {
      console.error('[CIO] Error identifying prospect:', e)
    }

    try {
      const data = {
        email: email,
        campaign: campaign,
        source: source,
        locale: settings.locale,
      }
      const response = await fetch(localEmailEndpoint, {
        method: 'POST',
        credentials: 'include', // include cookies in cross-origin requests
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      return response.json()
    } catch {
      throw Object.assign(new Error('error'), { code: 500 })
    }
  }
  var handleApiError = function () {
    var formEl = document.getElementById('pop-up-shop-form')
    var errorEl = document.getElementById('pop-up-shop-api-error')
    if (formEl) {
      formEl.classList.add('ppsHidden')
    }
    if (errorEl) {
      errorEl.classList.remove('ppsHidden')
    }
    setTimeout(function () {
      hidePopup()
    }, 3000)
  }
  var handleIsValidClass = function (email) {
    let label = document.getElementById('pop-up-shop-email-input-label')
    if (email === 'valid') {
      label.innerHTML = 'Email Address'
      emailInput.classList.remove('is-invalid')
      emailInput.setAttribute('aria-invalid', 'false')
    } else {
      label.innerHTML = 'Please enter a valid email'
      emailInput.classList.add('is-invalid')
      emailInput.setAttribute('aria-invalid', 'true')
      emailInput.focus()
    }
  }
  var toggleInputClass = function () {
    if (!emailInput.value) {
      document
        .getElementById('pop-up-shop-email-input-label')
        .classList.toggle('pps-label-is-focused')
      emailInput.classList.toggle('ppsInput-is-focused')
    }
  }
  var moveInputLabel = function () {
    emailInput = document.getElementById('pop-up-shop-email-input')
    emailInput.addEventListener('focus', toggleInputClass)
    emailInput.addEventListener('focusout', toggleInputClass)
  }
  var focusTrap = function () {
    let focusableEls = popupDiv.querySelectorAll(
      'a[href]:not([disabled]), button:not([disabled]), input[type="text"]:not([disabled]), input[type="email"]:not([disabled]), input[type="checkbox"]:not([disabled])'
    )
    // please update when new focusable elements are added.
    let firstFocusableEl = focusableEls[0]
    // focus on the second focusable element (the element after the close button)
    focusableEls[1].focus()
    let lastFocusableEl = focusableEls[focusableEls.length - 1]
    let KEYCODE_TAB = 9
    let KEYCODE_ESC = 27
    popupDiv.addEventListener('keydown', function (e) {
      let isTabPressed = e.key === 'Tab' || e.keyCode === KEYCODE_TAB
      let isEscPressed = e.key === 'Escape' || e.keyCode === KEYCODE_ESC
      if (!isTabPressed && !isEscPressed) {
        return
      }
      if (isEscPressed) hidePopup()
      if (e.shiftKey) {
        /* shift + tab */ if (document.activeElement === firstFocusableEl) {
          lastFocusableEl.focus()
          e.preventDefault()
        }
      } /* tab */ else {
        if (document.activeElement === lastFocusableEl) {
          firstFocusableEl.focus()
          e.preventDefault()
        }
      }
    })
  }
  var countDownTimer = function () {
    let count = 30 * 60 * 1000
    const minEl = document.getElementById('pop-up-shop-min')
    const secEl = document.getElementById('pop-up-shop-sec')
    counterInterval && clearInterval(counterInterval)
    counterInterval = setInterval(counter, 1000)
    function counter() {
      count -= 1000
      let min = Math.floor(count / (60 * 1000))
      let sec = Math.floor((count - min * 60 * 1000) / 1000)
      if (sec < 10) sec = '0' + sec
      if (min < 10) min = '0' + min

      if (count <= 0) {
        clearInterval(counterInterval)
        hidePopup()
      } else {
        minEl.innerHTML = `${min}<span aria-hidden="true" class="pps-time-label">MIN</span><span class="pps-u-visually-hidden">minutes</span>`
        secEl.innerHTML = `${sec}<span aria-hidden="true" class="pps-time-label">SEC</span><span class="pps-u-visually-hidden">seconds</span>`
      }
    }
  }
  var injectFeatureDistance = function (daysEl, hoursEl, minsEl) {
    let now = new Date().getTime()
    let featureEndDate = new Date(feature.endDate)
    let timeDiff = getTimeDiff(featureEndDate, now)
    let { days, hours, minutes, distance } = timeDiff
    daysEl.innerHTML = `${days}<span aria-hidden="true" class="pps-time-label">DAYS</span><span class="pps-u-visually-hidden">days</span>`
    hoursEl.innerHTML = `${hours}<span aria-hidden="true" class="pps-time-label">HRS</span><span class="pps-u-visually-hidden">hours</span>`
    minsEl.innerHTML = `${minutes}<span aria-hidden="true" class="pps-time-label">MINS</span><span class="pps-u-visually-hidden">minutes</span>`
    return distance
  }
  var featureCountDownTimer = function () {
    const daysEl = document.getElementById('pop-up-shop-days')
    const hoursEl = document.getElementById('pop-up-shop-hours')
    const minsEl = document.getElementById('pop-up-shop-mins')
    counterInterval && clearInterval(counterInterval)
    injectFeatureDistance(daysEl, hoursEl, minsEl)
    counterInterval = setInterval(function () {
      let distance = injectFeatureDistance(daysEl, hoursEl, minsEl)
      if (distance <= 0) {
        clearInterval(counterInterval)
        hidePopup()
      }
    }, 60000)
  }
  var loadEvents = function () {
    if (!isTimerTemplate()) {
      moveInputLabel()
      document
        .getElementById('pop-up-shop-form')
        .addEventListener('submit', submitEmail)
    }
    triggerEvent()
    document
      .getElementById('ppsCloseButton')
      .addEventListener('click', hidePopup)
    overlayDiv.addEventListener('click', hidePopup)
  }
  var showPopup = function () {
    if (shown) return
    overlayDiv.style.display = 'block'
    popupDiv.style.display = 'block'

    // Save body overflow value and hide scrollbars
    overflowDefault = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    shown = true
    cookieManager.create('pop_up_shop_session', 'true', {
      days: 0,
      sessionOnly: true,
    })
    sendHeapEvent('emailCaptureSeen')
    if (isTimerTemplate()) {
      feature.on ? featureCountDownTimer() : countDownTimer()
    }
    lastFocusedEl = document.activeElement
    focusTrap()
  }
  var getEvergreenDiscount = function () {
    let { locale } = settings
    var evergreenDiscount
    if (locale === 'en-us') evergreenDiscount = '$10 OFF your first kit'
    if (locale === 'en-gb') evergreenDiscount = '£10 OFF your first kit'
    if (locale === 'en-ca') evergreenDiscount = '$15 OFF your first kit'
    return evergreenDiscount
  }
  var getEvergreenDiscountUrl = function () {
    let { locale } = settings
    const windowLocation = storeHost + window.location.pathname
    let discountUrl
    let gbUrl
    let caUrl
    // default evergreen discount url to en-us
    if (isStore()) {
      discountUrl = `${windowLocation}?coupon=XPEQ9OCG`
      gbUrl = `${windowLocation}?coupon=V68O2GLS`
      caUrl = `${windowLocation}?coupon=R48X8SD5`
    } else {
      discountUrl = `${storeHost}/en-us/cart/?coupon=XPEQ9OCG`
      gbUrl = `${storeHost}/en-gb/cart/?coupon=V68O2GLS`
      caUrl = `${storeHost}/en-ca/cart/?coupon=R48X8SD5`
    }
    if (locale === 'en-gb') discountUrl = gbUrl
    else if (locale === 'en-ca') discountUrl = caUrl
    return discountUrl
  }
  var getFeatureDiscountLink = function () {
    const { locale } = settings
    let link = storeHost + '/' + locale + '/cart'
    if (isStore()) {
      link = storeHost + window.location.pathname
    }
    return link
  }
  var renderEyebrowCopy = function () {
    // default to general abandonment
    let copy = 'Want to learn more'
    if (isTimerTemplate()) copy = 'Sorry to see you go'
    else if (isStore()) copy = 'Limited time offer'
    return copy
  }
  var renderHeaderCopy = function () {
    // default to general abandonment
    let copy = 'Get the latest from 23andMe: News and Special Offers'
    if (isTimerTemplate())
      copy = `Unlock <strong>${getEvergreenDiscount()}</strong>`
    else if (template === 'ENTRANCE')
      copy = 'Enter your email to unlock the latest from 23andMe'

    return copy
  }
  var renderParagraphCopy = function () {
    if (optly.subhead) {
      return optly.subhead
    }
    // default to general abandonment
    let copy = `Plus, enter your email to unlock <strong>${getEvergreenDiscount()}</strong>`
    if (isTimerTemplate()) copy = 'on your order when you purchase in the next:'
    else if (template === 'ENTRANCE')
      copy = `Plus <strong>${getEvergreenDiscount()}</strong>`

    return copy
  }
  var renderFeatureCopy = function (section) {
    if (Object.keys(optly).length !== 0) {
      return optly[section] || ''
    }
    // section being paragraph, heading, or eyebrow
    return feature.copy[template][section]
  }
  var renderSuccessCopy = function () {
    if (optly.successSubhead) {
      return optly.successSubhead
    }

    return feature.on
      ? feature.copy['SUCCESS']
      : `Look out for a welcome email with your <strong>${getEvergreenDiscount()}</strong>`
  }
  var renderDisclaimer = function () {
    const { colCount, locale } = settings
    const renderParagraph = function (children) {
      return `<p id="pop-up-shop-disclaimer" class="ppsLegal ${
        colCount === 'two' ? 'mod-twoCol' : ''
      }">
        ${children}
      </p>`
    }
    const totalHealthDisclaimer =
      'Offer does not apply to 23andMe+ Total Health annual membership.'
    const emailDisclaimer = `I consent to the transfer and validation of my
      email address in conjunction with this email service. I understand that I
      may withdraw my consent and unsubscribe at any time.`

    if (optly.disclaimer) {
      return renderParagraph(optly.disclaimer)
    }

    let disclaimerText = ''

    if (locale === 'en-us' && !feature.noTHDisclaimer)
      disclaimerText = totalHealthDisclaimer
    if (!isTimerTemplate())
      disclaimerText = `${disclaimerText} ${emailDisclaimer}`.trim()
    if (feature.on && feature.copy?.DISCLAIMER)
      disclaimerText = `${feature.copy.DISCLAIMER} ${disclaimerText}`.trim()

    return renderParagraph(disclaimerText)
  }
  var renderCheckBox = function () {
    let { locale } = settings
    return !isTimerTemplate() && locale !== 'en-us'
      ? `<div class="pps-checkbox-container">
      <input
          type="checkbox"
          class="pps-hidden-checkbox"
          id="pop-up-shop-checkbox-input"
          required
      />
      <label
          for="pop-up-shop-checkbox-input"
          class="pps-styled-checkbox"
          id="pop-up-shop-styled-checkbox"
      >
          <p class="pps-u-visually-hidden"> check here to receive email marketing </p>
          <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6b6b6b"
              stroke-width="3px"
              id="pop-up-shop-check"
          >
          <polyline points="20 6 9 17 4 12" />
          </svg>
      </label>
      <p class="pps-checkbox-legal ppsLegal">
          Yes, sign me up for email marketing from 23andMe.
          <a class="pps-link" href="https://www.23andme.com/${settings.locale}/about/privacy/" target="_blank" rel="noopener noreferrer"
          >Privacy Statement</a>
      </p>
    </div>`
      : ''
  }
  var renderEmailForm = function () {
    let { colCount } = settings
    return ` <p id='pop-up-shop-api-error' class='ppsHidden'>Hmm, there seems to be an error. Please try again later.</p>
    <form class="ppsForm" id="pop-up-shop-form">
      <div ${colCount === 'one' ? 'class="ppsEmailWrapper"' : ''}>
        <div class="ppsInputLabelContainer">
            <input
            type="email"
            id="pop-up-shop-email-input"
            class="ppsInput"
            required
            />
            <label
            class="ppsLabel"
            for="pop-up-shop-email-input"
            id="pop-up-shop-email-input-label"
            >
              Email Address
            </label>
        </div>
        <button class="ppsButton ${
          colCount === 'one' ? 'mod-marginLeft' : 'mod-twoCol'
        }" type="submit" id="pop-up-shop-form-submit">Sign up</button>
      </div>
      ${renderCheckBox()}
    </form>`
  }
  var renderCountDown = function () {
    let { colCount } = settings
    let storeUrl = feature.on
      ? getFeatureDiscountLink()
      : getEvergreenDiscountUrl()
    const cta = 'Unlock discount' // TODO add option to update text in CMS

    const isTwoCol = colCount === 'two'
    return feature.on
      ? `
    <div class="pps-counter-container">
        <div class="pps-counter mod-feature ${
          isTwoCol ? 'pps-counter-v2' : ''
        }">
          <div class="pps-counter-content">
            <span class="pps-counter-content-span pps-min" id="pop-up-shop-days">00<span aria-hidden="true" class="pps-time-label">DAYS</span><span class="pps-u-visually-hidden">days</span></span>
            <span class="pps-counter-content-span pps-counter-content-colon">:</span>
            <span class="pps-counter-content-span" id="pop-up-shop-hours">00<span aria-hidden="true" class="pps-time-label">HRS</span><span class="pps-u-visually-hidden">hours</span></span>
            <span class="pps-counter-content-span pps-counter-content-colon">:</span>
            <span class="pps-counter-content-span pps-sec" id="pop-up-shop-mins">00<span aria-hidden="true" class="pps-time-label">MINS</span><span class="pps-u-visually-hidden">minutes</span></span>
          </div>
        </div>
        <a class="ppsButton ${
          isTwoCol ? 'mod-twoCol' : ''
        }" href=${storeUrl}>${cta}</a>
    </div>
    `
      : `
    <div class="pps-counter-container">
        <div class="pps-counter ${isTwoCol ? 'pps-counter-v2' : ''}">
          <div class="pps-counter-content">
            <span class="pps-counter-content-span pps-min" id="pop-up-shop-min">30<span aria-hidden="true" class="pps-time-label">MIN</span><span class="pps-u-visually-hidden">minutes</span></span>
            <span class="pps-counter-content-span pps-counter-content-colon">:</span>
            <span class="pps-counter-content-span pps-sec" id="pop-up-shop-sec">00<span aria-hidden="true" class="pps-time-label">SEC</span><span class="pps-u-visually-hidden">seconds</span></span>
          </div>
        </div>
        <a class="ppsButton ${
          isTwoCol ? 'mod-twoCol' : ''
        }" href=${storeUrl}>Apply discount</a>
        </div>
    `
  }

  var renderOneColumn = function () {
    return `<button id="ppsCloseButton" class="ppsCloseButton" aria-label="close">X</button>
    <div
      class="ppsWrapper"
      id="pop-up-shop-content"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pop-up-shop-headline"
      >
          <img alt="23andMe logo" class="ppsCompanyLogo" src="${logoSrc}" />
          <div id="pop-up-shop-eyebrow" class="ppsEyebrow">
            ${feature.on ? renderFeatureCopy('eyebrow') : renderEyebrowCopy()}
          </div>
          <h2 id="pop-up-shop-headline" class="ppsHeadline">
            ${feature.on ? renderFeatureCopy('heading') : renderHeaderCopy()}
          </h2>
          <p id="pop-up-shop-paragraph" class="ppsParagraph">
            ${
              feature.on
                ? renderFeatureCopy('paragraph')
                : renderParagraphCopy()
            }
          </p>
          ${isTimerTemplate() ? renderCountDown() : renderEmailForm()}
          ${renderDisclaimer()}
    </div>`
  }
  var renderTwoColumn = function () {
    return `
    <button id="ppsCloseButton" class="ppsCloseButton" aria-label="close">X</button>
    <div
        class="ppsWrapper mod-twoCol"
        id="pop-up-shop-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pop-up-shop-headline"
        >
            <div class="ppsKitImgGradContainer ${
              settings.style
            }" id="pop-up-shop-img"></div>
            <div class="ppsCopyContainer">
              <div id="pop-up-shop-eyebrow" class="ppsEyebrow mod-twoCol">
              ${feature.on ? renderFeatureCopy('eyebrow') : renderEyebrowCopy()}
              </div>
              <h2 id="pop-up-shop-headline" class="ppsHeadline mod-twoCol">
              ${feature.on ? renderFeatureCopy('heading') : renderHeaderCopy()}
              </h2>
              <p id="pop-up-shop-paragraph" class="ppsParagraph mod-twoCol">
              ${
                feature.on
                  ? renderFeatureCopy('paragraph')
                  : renderParagraphCopy()
              }
              </p>
              ${isTimerTemplate() ? renderCountDown() : renderEmailForm()}
              ${renderDisclaimer()}
              <div class="ppsMobileImage ${
                settings.style
              }" id="pop-up-shop-img-mobile"></div>
              <div class="ppsMobileGradFooter ${settings.style}"></div>
            </div>
    </div>
    `
  }
  var renderTHEmailCapture = function () {
    return `
    <div
      class="ppsWrapper mod-th"
      id="pop-up-shop-content"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pop-up-shop-headline"
      >
          <button id="ppsCloseButton" class="ppsCloseButton mod-th" aria-label="close">X</button>
          <div class="ppsTHOrb ppsTHOrb1" /></div>
          <div class="ppsTHOrb ppsTHOrb2" /></div>
          <div class="ppsTHContent">
            <h2 id="pop-up-shop-headline" class="ppsHeadline">
              You&rsquo;re intrigued,<br />aren&rsquo;t you?
            </h2>
            <p id="pop-up-shop-paragraph" class="ppsParagraph">
              Share your email to opt-in to a content series that gives you all the goods on Total Health.
            </p>
            ${renderEmailForm()}
          </div>
    </div>`
  }

  var renderSuccessOne = function () {
    return `
          <img alt="23andMe logo" class="ppsCompanyLogo" src="${logoSrc}" />
          <div class="ppsEyebrow mod-success">
            <img src="${checkSrc}"
              width="48"
              height="48"
              class="ppsSuccesCheckIcon"
              alt=""
            >
          </div>
          <h2 class="ppsHeadline">
            Success!
          </h2>
          <p class="ppsParagraph">
            ${renderSuccessCopy()}
          </p>
          `
  }
  var renderSuccessTwo = function () {
    return `
          <div class="ppsKitImgGradContainer ${
            settings.style
          }" id="pop-up-shop-img"></div>
          <div class="ppsCopyContainer">
              <div class="ppsSuccessCopyWrapper">
                <h2 class="ppsHeadline mod-twoCol">
                  Success!
                </h2>
                <p class="ppsParagraph mod-twoCol">
                  ${renderSuccessCopy()}
                </p>
              </div>
              <div class="ppsMobileImage ${
                settings.style
              }" id="pop-up-shop-img-mobile"></div>
              <div class="ppsMobileGradFooter ${settings.style}"></div>
          </div>
      `
  }
  var renderSuccessTH = function () {
    return `
          <div class="ppsEyebrow mod-success">
            <img src="${checkSrc}"
              width="48"
              height="48"
              class="ppsSuccesCheckIcon"
              alt=""
            >
          </div>
          <h2 class="ppsHeadline">
            Success!
          </h2>
          `
  }
  var addSuccessMessage = function () {
    const { colCount } = settings
    let success = ''
    if (template === 'TH_GENERAL_ABANDON') {
      success = renderSuccessTH()
    } else if (colCount === 'one') {
      success = renderSuccessOne()
    } else {
      success = renderSuccessTwo()
    }

    document.getElementById('pop-up-shop-content').innerHTML = success
    setTimeout(function () {
      hidePopup()
    }, 3000)
  }
  var submitEmail = async function (e) {
    e.preventDefault()
    let email = emailInput.value
    let source = window.location.pathname
    document.getElementById('pop-up-shop-form-submit').disabled = true
    if (isValidEmail(email)) {
      handleIsValidClass('valid')
      addSuccessMessage()
      try {
        const result = await handleSubmit(email, source)
        sendToAudience()
        cookieManager.create('ttam_email_capture_email', email, {
          domain: '.23andme.com',
          secure: true,
          sessionOnly: true,
        })
      } catch {
        handleApiError()
      }
    } else {
      document.getElementById('pop-up-shop-form-submit').disabled = false
      handleIsValidClass('invalid')
    }
  }
  var setupDevEnv = function () {
    // for testing ex. ?locale=en-gb&template=TIMER&features=dna_day_2023:on,mothers_day_2023:off
    const urlParams = new URLSearchParams(window.location.search)
    settings.colCount = urlParams.get('colCount') || 'one'
    template = urlParams.get('template') || getTemplateName()
    template = template.toUpperCase()

    // trigger immediately if show_pps is set
    if (urlParams.get('show_pps') === '1') {
      changeSettings({
        minimumSecOnSite: 0,
        showWithoutTrigger: true,
        showOncePerSession: false,
      })
    }
  }
  var init = async function (opts) {
    if (typeof opts !== 'undefined') changeSettings(opts)
    context = await fetchContextData()
    if (isPopupDisabled()) return
    template = getTemplateName()
    if (env !== 'prd') setupDevEnv()
    handleFeature()
    if (isTimerTemplate())
      changeSettings({
        // show pop-up with timer
        countdown: true,
        showWithoutTrigger: false,
        minimumSecOnSite: 6,
      })
    if (template === 'ENTRANCE')
      changeSettings({
        // show pop-up immediately
        showWithoutTrigger: true,
        minimumSecOnSite: 0,
        countdown: false,
      })
    optly = getOptlyData(template)
    changeSettings({ ...optly })
    hideECAPPopUpForOptedInUser()
    if (env !== 'prd') setupDevEnv() // running again to override settings set above
    domReady(function () {
      if (reachMaxOverlay()) return
      addCSS()
      stylesheet.onload = function () {
        stylesheet.media = 'all' // load css asynchronously
        if (settings.colCount === 'two') addPopup(renderTwoColumn())
        else if (template === 'TH_GENERAL_ABANDON')
          addPopup(renderTHEmailCapture())
        else addPopup(renderOneColumn())
        setTimeout(function () {
          loadEvents()
          if (settings.showWithoutTrigger) showPopup()
        }, settings.minimumSecOnSite * 1000)
      }
    })
  }
  return {
    init: init,
  }
})()
