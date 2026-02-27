window.addEventListener('DOMContentLoaded', () => {
    let __switchBlock__ = document.querySelectorAll('.switchBlock');
    let __switchTriggers__ = document.querySelectorAll('.ibg');
    let __close__ = document.querySelectorAll('.sectionOne_exit');
    function hideBlock() { // Скрываем все блоки
        __switchBlock__.forEach((item) => {
            item.classList.add('notActiveBlock');
            item.classList.remove('activeBlock');
        })
    }
    function showBlock(value) { // открываем нужный блок через сравнение value (просто, но практично "))" )
        __switchBlock__.forEach((item) => {
            if (value == item.attributes.value.value) {
                item.classList.remove('notActiveBlock');
                item.classList.add('activeBlock');
            }
        })
    }
    function close() { // приходим к изначальному
        hideBlock();
        showBlock(0);
    }
    __close__.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            close();
        })
    })
    function switchBlock(e) {
        let elem = e.target;
        hideBlock();
        showBlock(elem.attributes.value.value);
    }
    __switchTriggers__.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            switchBlock(e);
        })
    }) // Вешаем ожидания на тригер и вешаем стандартное поведение и запускаем switchBlock();
// кривокод by Vladimir
})