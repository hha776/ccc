// 页面加载动画
window.addEventListener('load',function(){
    document.body.style.opacity = '1';
});
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.6s';

// 导航滚动变色
window.onscroll = function(){
    let nav = document.querySelector('.navbar');
    if(window.scrollY > 80){
        nav.style.background = '#0A345A !important';
    }else{
        nav.style.background = '#0F4C81 !important';
    }
}

// 模拟点击新闻弹窗提示
function readNews(title){
    alert(`即将阅读：${title}\n完整文章正在加载中`);
}