window.addEventListener('load', () => {
    let __header_nav__ = document.querySelector('.header_nav');
    let __section__ = document.querySelectorAll('section');
    let arr = document.querySelectorAll('.header_link');
    function upperTo(Y = 0) {
        path = Y - document.querySelector('.header_nav').parentElement.offsetHeight;
        window.scroll({
            top: path,
            behavior: 'smooth'
        });
    }
    arr.forEach(item => { // Вешаем ожидание
        item.addEventListener('click', e => {
            if (e.target) {
                e.preventDefault(); // Вещаем стандартное поведение
            }
            let path = __section__[e.target.attributes.value.value].offsetTop + 1; // Путь = Расстояние от верха до блока - размер header
            upperTo(path)
            return;
        })
    });
    function toggleLink(e = __header_nav__.children[1]) {
        let activeLink = document.querySelector('.linkActive') || undefined; // ищем активную кнопку или не находим
        let followBlock = document.querySelector('#followBlock');
        if(activeLink) { // убираем активную кнопку
            activeLink.classList.toggle('linkActive');
        }
        e.classList.toggle('linkActive'); // вешаем активную кнопку на нажатую
        console.log(e.offsetLeft)
        followBlock.style.left = `${e.offsetLeft}px`;
        followBlock.style.width = `${e.offsetWidth}px`;
        return;
    };
    function checkBlock() {
        let Y = window.scrollY;
        let header = document.querySelector('header')
        Y >= __header_nav__.parentElement.offsetHeight*0.25?header.classList.add('blockOneFixed'):header.classList.remove('blockOneFixed'); // Включает фиксацию при прохождения блока 25% от header
        __section__.forEach((item, index) => {
            let block = item;
            if(Y > (block.offsetTop - header.offsetHeight) && (block.offsetTop + block.offsetHeight - header.offsetHeight) > Y && !__header_nav__.children[index+1].classList[1]){toggleLink(__header_nav__.children[index+1])};
            // Проверяет каждый блок входит ли Y в блок и кнопка не имеет другие классы (тоесть не активные), тогда включаем toggleLink(кнопка нахождения Y в блоке);
        });
        return;
    };
    document.querySelectorAll('.upperTo').forEach(item => {
        item.addEventListener('click', e => {
            upperTo(document.querySelector('.' + e.target.attributes.value.value).offsetTop);
        });
    })
    checkBlock();
    window.addEventListener('scroll', () => checkBlock());
// Кривокод by Vladimir
})