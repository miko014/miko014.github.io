/* عدّاد زيارات مجهول الهوية — GoatCounter (بدون كوكيز).
   ملف مشترك بيتحمّل من صفحتي brt-night و brt-day.
   عدّل هنا بس، ومتشيلش السطر ده من الصفحتين:
   <script src="/brt-analytics.js" defer></script> */
(function () {
  var page = location.pathname.indexOf('/brt-day') === 0 ? 'brt-day' : 'brt-night';

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://brtmasr.goatcounter.com/count');
  document.head.appendChild(s);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.apk-btn') : null;
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: 'apk-download-' + page, title: 'APK download (' + page + ')', event: true });
  }, true);
})();
