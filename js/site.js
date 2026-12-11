/* =====================================================================
   叮叮书店 公共脚本 js/site.js
   自编 JavaScript 特效（期末大作业要求：至少 3 个功能不同的自编特效）
     特效一：顶部横幅轮播（自动播放 + 点击序号切换）
     特效二：实时显示当前日期与时间
     特效三：复制当前页面链接（详细内容页使用）
   ===================================================================== */
(function () {
    'use strict';

    /* ---------------- 特效一：横幅轮播 ---------------- */
    function initBanner() {
        var banner = document.getElementById('banner');
        if (!banner) { return; }
        var dots = banner.querySelectorAll('dt a');
        var img = banner.querySelector('#b-ad');
        if (!dots.length || !img) { return; }

        var slides = [];
        var i;
        for (i = 0; i < dots.length; i++) {
            slides.push('images/b-ad' + (i + 1) + '.jpg');
        }
        var index = 0;
        var timer = null;

        /* 显示第 n 幅广告，并把序号高亮（current）移到对应的序号上 */
        function show(n) {
            index = (n + slides.length) % slides.length;
            img.src = slides[index];
            img.alt = '横幅广告 ' + (index + 1);
            for (var j = 0; j < dots.length; j++) {
                dots[j].className = (j === index) ? 'current' : '';
            }
        }

        /* 3.5 秒自动切换下一幅 */
        function play() {
            window.clearInterval(timer);
            timer = window.setInterval(function () {
                show(index + 1);
            }, 3500);
        }

        /* 点击序号跳转到指定横幅，并重新开始自动播放 */
        for (i = 0; i < dots.length; i++) {
            (function (n) {
                dots[n].onclick = function () {
                    show(n);
                    play();
                    return false;
                };
            })(i);
        }

        show(0);
        play();
    }

    /* ---------------- 特效二：实时日期与时间 ---------------- */
    function initClock() {
        var el = document.getElementById('date-time');
        if (!el) { return; }
        var week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

        function pad(n) {
            return n < 10 ? '0' + n : '' + n;
        }

        function update() {
            var d = new Date();
            el.innerHTML = d.getFullYear() + ' 年 ' + pad(d.getMonth() + 1) + ' 月 ' + pad(d.getDate()) +
                ' 日 ' + week[d.getDay()] + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
        }

        update();
        window.setInterval(update, 1000);
    }

    /* ---------------- 特效三：复制页面链接 ---------------- */
    function initCopyLink() {
        var btn = document.getElementById('copy-link');
        if (!btn) { return; }
        var tip = document.getElementById('copy-tip');

        btn.onclick = function () {
            var url = window.location.href;
            if (window.navigator.clipboard && window.navigator.clipboard.writeText) {
                window.navigator.clipboard.writeText(url);
            } else {
                /* 浏览器不支持剪贴板接口时，用临时文本框兜底 */
                var temp = document.createElement('textarea');
                temp.value = url;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
            }
            if (tip) {
                tip.innerHTML = '链接已复制，快去分享给同学吧！';
                window.setTimeout(function () {
                    tip.innerHTML = '';
                }, 3000);
            }
            return false;
        };
    }

    window.addEventListener('load', function () {
        initBanner();
        initClock();
        initCopyLink();
    });
})();
