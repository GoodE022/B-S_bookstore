/* =====================================================================
   叮叮书店 购物车页脚本 js/cart.js
   自编 JavaScript 特效：商品数量增减与合计金额的自动计算
   ===================================================================== */
(function () {
    'use strict';

    window.addEventListener('load', function () {
        var table = document.querySelector('.cart-table table');
        if (!table) { return; }
        var rows = table.querySelectorAll('tr');
        var countEl = document.getElementById('cart-count');
        var totalEl = document.getElementById('cart-total');
        var items = [];

        /* 取出所有商品行，记录单价、数量与合计单元格 */
        for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            var qtyCell = row.querySelector('.qty-cell');
            if (!qtyCell) { continue; }
            var priceCell = row.querySelector('.unit-price');
            var subCell = row.querySelector('.subtotal');
            items.push({
                row: row,
                price: priceCell ? parseFloat(priceCell.innerHTML) || 0 : 0,
                qty: parseInt(qtyCell.querySelector('.qty-num').innerHTML, 10) || 1,
                qtyEl: qtyCell.querySelector('.qty-num'),
                subEl: subCell
            });
        }
        if (!items.length) { return; }

        /* 重新计算每一行的合计和整张表的合计 */
        function refresh() {
            var total = 0;
            for (var i = 0; i < items.length; i++) {
                var sub = items[i].price * items[i].qty;
                total += sub;
                if (items[i].subEl) {
                    items[i].subEl.innerHTML = sub.toFixed(2);
                }
            }
            if (countEl) { countEl.innerHTML = items.length; }
            if (totalEl) { totalEl.innerHTML = total.toFixed(2); }
        }

        /* 点击加号或减号改变数量，最少 1 件 */
        for (var j = 0; j < items.length; j++) {
            (function (item) {
                var btns = item.row.querySelectorAll('.qty-btn');
                for (var k = 0; k < btns.length; k++) {
                    btns[k].onclick = function () {
                        if (this.getAttribute('data-action') === 'plus') {
                            item.qty = item.qty + 1;
                        } else {
                            item.qty = item.qty - 1;
                            if (item.qty < 1) { item.qty = 1; }
                        }
                        item.qtyEl.innerHTML = item.qty;
                        refresh();
                        return false;
                    };
                }
            })(items[j]);
        }

        refresh();
    });
})();
