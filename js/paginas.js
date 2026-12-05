/*Folder*/
const folPg1 = document.querySelector('#fol-pg1');
const folPg2 = document.querySelector('#fol-pg2');
const folPg3 = document.querySelector('#fol-pg3');
const folPg4 = document.querySelector('#fol-pg4');
const folPg5 = document.querySelector('#fol-pg5');
/*Folder cada pagina*/
const folPg12 = document.querySelector('#fol-pg12');
const folPg13 = document.querySelector('#fol-pg13');
const folPg14 = document.querySelector('#fol-pg14');
const folPg15 = document.querySelector('#fol-pg15');
/*Pagina*/
const pg1 = document.querySelector('#pg1');
const pg2 = document.querySelector('#pg2');
const pg3 = document.querySelector('#pg3');
const pg4 = document.querySelector('#pg4');
const pg5 = document.querySelector('#pg5');

/*Folder click*/
    folPg2.addEventListener('click', () => {
        pg2.style.display = 'block';
        pg1.style.display = 'none';
    })

    folPg3.addEventListener('click', () => {
        pg3.style.display = 'block';
        pg1.style.display = 'none';

    })

    folPg4.addEventListener('click', () => {
        pg4.style.display = 'block';
        pg1.style.display = 'none';
    })

    folPg5.addEventListener('click', () => {
        pg5.style.display = 'block';
        pg1.style.display = 'none';
    })

/*Folder desativado*/
    folPg12.addEventListener('click', () => {
        pg2.style.display = 'none';
        pg1.style.display = 'block';
    })

    folPg13.addEventListener('click', () => {
        pg3.style.display = 'none';
        pg1.style.display = 'block';

    })

    folPg14.addEventListener('click', () => {
        pg4.style.display = 'none';
        pg1.style.display = 'block';
    })

    folPg15.addEventListener('click', () => {
        pg5.style.display = 'none';
        pg1.style.display = 'block';
    })