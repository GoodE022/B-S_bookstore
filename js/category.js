/* =====================================================================
   叮叮书店 图书分类页脚本 js/category.js
   自编 JavaScript 特效：按排序方式重新排列图书列表
   ===================================================================== */
(function () {
    'use strict';

    window.addEventListener('load', function () {
        var sel = document.querySelector('.selectpicker');
        var list = document.querySelector('.list');
        if (!sel || !list) { return; }

        var books = [];
        var items = list.querySelectorAll('.book');
        var i;
        for (i = 0; i < items.length; i++) {
            var priceText = items[i].querySelector('.col2 .price');
            var commentText = items[i].querySelector('.col2 div:last-child');
            var num = 0;
            if (commentText) {
                var m = commentText.innerHTML.match(/(\d+)\s*评论/);
                num = m ? parseInt(m[1], 10) : 0;
            }
            books.push({
                el: items[i],
                order: i,
                price: priceText ? (parseFloat(priceText.innerHTML.replace(/[^0-9.]/g, '')) || 0) : 0,
                comment: num
            });
        }

        /* 取下拉框的选中项，把图书按相应规则重新插入列表 */
        sel.onchange = function () {
            var mode = sel.options[sel.selectedIndex].text;
            var sorted = books.slice(0);

            if (mode === '按销量排序') {
                /* 评论数多的排在前面，评论数相同则价格高的排在前面 */
                sorted.sort(function (a, b) {
                    if (a.comment !== b.comment) { return b.comment - a.comment; }
                    return b.price - a.price;
                });
            } else if (mode === '按价格排序') {
                sorted.sort(function (a, b) {
                    return a.price - b.price;   /* 价格由低到高 */
                });
            } else {
                sorted.sort(function (a, b) {
                    return a.order - b.order;   /* 恢复默认顺序 */
                });
            }

            for (var j = 0; j < sorted.length; j++) {
                list.appendChild(sorted[j].el);
            }
        };
    });
})();
