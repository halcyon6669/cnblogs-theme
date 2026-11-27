<script type="text/javascript">
    // 随笔分类列表：只定义一份，下面同时挂到 children / chilren 两个键上。
    // 新版 silence.min.js（3.0.0-rc2+）读 children，旧版 3.0.0 构建读的是官方笔误 chilren，
    // 两个键都写，任何版本的 min.js 都能正确渲染二级菜单。
    var esaCategories = [{
        title: '容器技术',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/1817633.html'
    }, {
        title: '读书笔记',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/1809757.html'
    }, {
        title: 'Java',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/1817631.html'
    }, {
        title: '算法',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/1978206.html'
    }, {
        title: '转载文章',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/2033550.html'
    }, {
        title: '前端',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/2055550.html'
    }, {
        title: 'windows',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/2046931.html'
    }, {
        title: '开发工具',
        target: '_self',
        url: 'https://www.cnblogs.com/whalefall541/category/2028639.html'
    }];

    window.$silence = {
        avatar: 'https://images.cnblogs.com/cnblogs_com/whalefall541/2033891/t_210920062756123.jpg',// 定义首页头像

        favicon: 'https://files.cnblogs.com/files/whalefall541/1152748.gif', //定义网页前小标签

        github: 'https://github.com/halcyon666',

        defaultMode: 'auto', //自动夜间模式

        defaultTheme: 'c', //右下角 工具栏颜色样式

        catalog: {
            enable: true,
            index: true,
            active: false,
            levels: ['h2', 'h3', 'h4']
        },

        signature: {
            enable: true,
            author: 'whalefall541',
            license: ['署名-非商业性使用-相同方式共享 4.0 国际', 'https://creativecommons.org/licenses/by-nc-sa/4.0/'],
            remark: 'all corpright reserved, if reprinted must include origin website',
        },

        sponsor: {
            enable: true,
            text: '如有疑问，请联系jackchen541@sina.com',
            wechat: 'https://images.cnblogs.com/cnblogs_com/whalefall541/2033891/o_210920064116weichat.jpg',

        },

        navbars: [{
            title: '随笔分类',
            children: esaCategories,
            chilren: esaCategories
        }]
    };
</script>

<script src="https://files.cnblogs.com/files/whalefall541/silence.min.js"></script>

<script type="text/javascript">
    // 手机端二级菜单：silence.min.js 只给 li.esa-has-subnavs 绑了 hover，
    // 触屏设备上没有 hover 语义，tap 要么打不开、要么打开后卡住关不掉。
    // 这里用事件委托补一个 click 开关（.wf-sub-open），只在小屏生效，桌面端仍走 hover。
    (function () {
        function isMobile() {
            return window.matchMedia('(max-width: 990px)').matches;
        }

        function closeAll(except) {
            var open = document.querySelectorAll('#navList > li.wf-sub-open');
            for (var i = 0; i < open.length; i++) {
                if (open[i] !== except) open[i].classList.remove('wf-sub-open');
            }
        }

        document.addEventListener('click', function (e) {
            if (!isMobile() || !e.target.closest) return;

            var trigger = e.target.closest('#navList > li.esa-has-subnavs > a');
            if (trigger) {
                e.preventDefault();
                var li = trigger.parentNode;
                var wasOpen = li.classList.contains('wf-sub-open');
                closeAll(li);
                if (!wasOpen) li.classList.add('wf-sub-open');
                return;
            }

            // 点面板外或别的菜单项时收起二级菜单
            if (!e.target.closest('#navList')) closeAll(null);
        }, true);

        // 汉堡按钮收起整个菜单时，顺带把二级菜单状态清掉
        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('.esa-mobile-menu')) closeAll(null);
        }, true);
    })();
</script>
