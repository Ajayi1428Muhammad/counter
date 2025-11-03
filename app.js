// set initial count
let count = 0;

// select value and buttons
const value = document.querySelector('#value')
const btns = document.querySelectorAll('.btn')

btns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        const styles = e.currentTarget.classList
        if (styles.contains('decrease')) {
            count--;
        }else if(styles.contains('increase')){
            count++;
        } else {
            count = 0;
        }
        value.textContent = count;
        if (count > 0) {
            value.style.color = '#07cb80ff'
        }  
        if (count< 0) {
            value.style.color = '#ef0c45ff'
        }  
        if(count === 0){
            value.style.color = '#1a1a1a'
        }
    })
});