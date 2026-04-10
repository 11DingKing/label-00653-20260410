/**
 * 个人展示页面交互逻辑
 */

// DOM 元素引用
const wechatLink = document.getElementById('wechat-link');
const wechatModal = document.getElementById('wechat-modal');
const modalClose = document.querySelector('.modal-close');
const copyWechatBtn = document.getElementById('copy-wechat-btn');
const wechatId = document.getElementById('wechat-id');
const emailLink = document.getElementById('email-link');

/**
 * 显示 Toast 提示消息
 * @param {string} message - 提示内容
 */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() {
        toast.classList.add('show');
    }, 10);
    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @param {Function} onSuccess - 成功回调
 * @param {Function} onError - 失败回调
 */
function copyToClipboard(text, onSuccess, onError) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(function() {
        // 降级方案：使用传统方法
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            onSuccess();
        } catch (err) {
            onError();
        }
        document.body.removeChild(textArea);
    });
}

// 打开微信弹窗
wechatLink.addEventListener('click', function(e) {
    e.preventDefault();
    wechatModal.style.display = 'flex';
});

// 关闭弹窗
modalClose.addEventListener('click', function() {
    wechatModal.style.display = 'none';
});

// 点击弹窗外部关闭
window.addEventListener('click', function(e) {
    if (e.target === wechatModal) {
        wechatModal.style.display = 'none';
    }
});

// 复制微信号功能
copyWechatBtn.addEventListener('click', function() {
    const text = wechatId.textContent;
    copyToClipboard(
        text,
        function() {
            const originalText = copyWechatBtn.textContent;
            copyWechatBtn.textContent = '已复制！';
            copyWechatBtn.style.background = '#4caf50';
            setTimeout(function() {
                copyWechatBtn.textContent = originalText;
                copyWechatBtn.style.background = '';
            }, 2000);
        },
        function() {
            showToast('复制失败，请手动复制：' + text);
        }
    );
});

// 邮箱按钮功能（点击复制，Ctrl/Cmd+点击打开邮件客户端）
emailLink.addEventListener('click', function(e) {
    if (!e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const email = 'zhangxiaoming@example.com';
        copyToClipboard(
            email,
            function() {
                showToast('邮箱地址已复制到剪贴板');
            },
            function() {
                window.location.href = 'mailto:' + email;
            }
        );
    }
});
