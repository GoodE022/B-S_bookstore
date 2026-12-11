/* =====================================================================
   叮叮书店 客户服务页脚本 js/contact.js
   自编 JavaScript 特效：留言表单的提交校验与提交成功提示
   ===================================================================== */
(function () {
    'use strict';

    window.addEventListener('load', function () {
        var form = document.getElementById('contact');
        var box = document.getElementById('message');
        var tip = document.getElementById('submitmessage');
        if (!form || !box || !tip) { return; }

        /* 表单填写字数统计：内容栏实时显示还可输入的字数 */
        var content = document.getElementById('content');
        var counter = document.getElementById('content-count');
        if (content && counter) {
            content.oninput = function () {
                counter.innerHTML = '还可输入 ' + (200 - content.value.length) + ' 字';
            };
        }

        /* 提交留言：先做合法性校验，通过后给出提交成功的提示 */
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                tip.innerHTML = '<strong>提交失败：</strong>带 * 的项目还没有填写完整，请检查后再提交。';
                box.style.visibility = 'visible';
                return;
            }
            var name = document.getElementById('name');
            tip.innerHTML = '<strong>留言提交成功！</strong>亲爱的' + (name ? name.value : '同学') +
                '，您提交的服务需求我们已经收到，客服人员会在 24 小时内与您联系，感谢您的支持！';
            box.style.visibility = 'visible';
            window.scrollTo(0, box.offsetTop - 200);
            return false;
        });

        /* 点击“取消”清空表单，同时隐藏提示信息 */
        var reset = form.querySelector('input[type="reset"]');
        if (reset) {
            reset.onclick = function () {
                box.style.visibility = 'hidden';
                tip.innerHTML = '';
                if (counter) { counter.innerHTML = ''; }
            };
        }
    });
})();
