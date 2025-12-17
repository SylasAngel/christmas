/**
 * @type {class:string,gnome1:string,shift1:string,gnome2?:string,shift2?:string,optionlist:array}
 */
const arr = [
    {
        what: 'Logisztika',
        who1: 'Kovács Máté',
        shift1: 'Délelöttös',
        who2: 'Kovács József',
        shift2: 'Délutános'
    },
    {
        what: 'Könyvelés',
        who1: 'Szabó Anna',
        shift1: 'Éjszakai'
    },
    {
        what:'Játékfejlesztés',
        who1:'Varga péter',
        shift1:'Délutános',
        who2:'Nagy Eszer',
        shift2: 'Éjszakai'
    }
]

const fields = [
    {
        id: 'osztaly',
        label: 'Osztály',
        name: 'osztaly'
    },
    {
        id: 'mano1',
        label:'Manó 1',
        name: 'mano1'
    },
    {
        id: 'muszak1',
        label: 'Manó 1 műszak',
        name: 'muszak1',
        type: 'select',
        optionList: Muszak_options
    },
    {
        id: 'masodikmano',
        label:'Két manót beszek fel',
        name: 'masodikmano',
        type: 'checkbox'
    },
    {
        id:'mano2',
        label: 'Manó 2',
        name: 'mano2'
    },
    {
        id: 'muszak2',
        label: 'Manó 2 műszak',
        name: 'muszak2',
        type: 'select',
        optionList:Muszak_options
    }

]

const Muszak_options = [
    {
        value: '1', label: 'Délelőttös'
    },
    {
        value: '2', label: 'Délutános'
    },
    {
        value: '3', label:'Éjszakai'
    }

]


const div = document.createElement('div')
document.body.appendChild(div)
div.id = 'jssection'
div.classList.add('hide')

const jstabla = document.createElement('table')
div.appendChild(jstabla)

const headerList = ['Osztály','Manó','Műszak']
generateHeader(jstabla,headerList)

const tbody = document.createElement('tbody')
tbody.id = 'jstbody'
jstabla.appendChild(tbody)
renderTBody()

const jsform = document.createElement('form')
div.appendChild(jsform)
jsform.id = 'jsform'

for(const f of fields)
{
    createField(f, jsform)
}
const submit = document.createElement('button');
jsform.appendChild(submit)
submit.innerText = 'Hozzáadás'
submit.type = 'submit'

initSelect(arr)

/**
 * @param {HTMLTableElement} table
 * @param {HTMLTableSectionElement} headList 
 */
function generateHeader(table,headList)
{
    const thead = document.createElement('thead')
    table.appendChild(thead)
    const tr = document.createElement('tr')
    thead.appendChild(tr)
    for(const e of headList)
    {
        const th =document.createElement('th')
        tr.appendChild(th)
        th.innerText = e
    }

}

/**
 * @param {HTMLTableElement} trow 

 * @param {string} innerT 
 * @returns {HTMLTableElement}
 */
function createCellElement(trow,innerT)
{
    const td = document.createElement('td')
    trow.appendChild(td)
    td.innerText = innerT
    return td
}

/**
 * 
 * @returns {HTMLTableElement}
 */
function renderTBody()
{
    const tbody = document.querySelector('#jstbody')
    tbody.innerHTML = ''
    for(const a of arr)
    {
        const tr = document.createElement('tr')
        tbody.appendChild(tr)
        const td1 = createCellElement(tr,a.what)
        createCellElement(tr,a.who1)
        createCellElement(tr,a.shift1)
        if(a.who2 != undefined &&  a.shift2 != undefined)
        {
            const tr1 = document.createElement('tr')
            tbody.appendChild(tr1)
            createCellElement(tr1,a.who2)
            createCellElement(tr1,a.shift2)
            td1.rowspan = 2
        }


    }
    return tbody
}

function createField(field,form){
    const div = document.createElement('div')
    form.appendChild(div)

    if(field.type === 'checkbox')
    {
        const input = document.createElement('input')
        input.type = 'checkbox'
        input.id = field.id
        input.name = field.name 
        div.appendChild(input)

        const label = document.createElement('label')
        label.innerText = field.label
        label.htmlFor = field.id
        div.appendChild(label)
    }
    else
    {
        const label = document.createElement('label')
        label.innerText = field.label
        label.htmlFor = field.id
        div.appendChild(label)

        div.appendChild(document.createElement('br'))

        if(field.type === 'select')
        {
            const select = document.createElement('select')
            select.id = field.id
            select.name = field.name
            div.appendChild(select)

            const defaultop = document.createElement('option')
            defaultop.innerText = 'Válassz műszakot'
            defaultop.value = ''
            select.appendChild(defaultop)

            const optionList = field.optionList

            for(const e of optionList)
            {
                const option = document.createElement('option')
                option.value = e.value
                option.innerText = e.label
                select.appendChild(option)
            }
        }
        else
        {
            const input = document.createElement('input')
            input.id = field.id

            input.name = field.name
            div.appendChild(input)
        }
    }

    const error = document.createElement('span')
    error.classList.add('error')
    div.appendChild(error)
}


/**
 * 
 * @param {string} field 
 */
function validateField(field)
{
    if(field.value === '')
    {
        field.parentElement.querySelector('.error').innerText = 'Kötelező elem!'
        return false
    }
    return true
}

function mapMuszak(muszakValue){
    if(muszakValue === '1')
    {
        muszakValue = 'Délelőttös'
    }
    if(muszakValue === '2')
    {
        muszakValue = 'Délutános'
    }
    if(muszakValue === '3')
    {
        muszakValue = 'Éjszakás'
    }
    console.log(muszakValue);
    return muszakValue;
}

/**
 * 
 * @param {HTMLFormElement} form 
 * @returns {boolean}
 */
function validateFields(form)
{
    let valid = true
    const fieldIds = ['#osztaly','#mano1','#muszak1']

    for(const e of fieldIds)
    {
        const field = form.querySelector(e)
        const erspan = field.parentElement.querySelector('.error')

        if(field.value === '')
        {
            erspan.innerText = 'Kötelező elem!'
            valid = false
        }
        else
        {
            erspan.innerText = ''
        }
    }
    return valid
}

/**
 * @param {Event} e
 */
jsform.addEventListener('submit', function(e)
{
    e.preventDefault()
    const form = e.target
    /**
     * @type {HTMLInputElement}
     */
    const osztaly = form.querySelector('#osztaly')
        /**
     * @type {HTMLInputElement}
     */
    const mano1 = form.querySelector('#mano1')
        /**
     * @type {HTMLInputElement}
     */
    const muszak1 = form.querySelector('#muszak1')
        /**
     * @type {HTMLInputElement}
     */
    const masodikmano = form.querySelector('#masodikmano')
        /**
     * @type {HTMLInputElement}
     */
    const mano2= form.querySelector('#mano2')
        /**
     * @type {HTMLInputElement}
     */
    const muszak2 = form.querySelector('#muszak2')

    if(validateFields(form))
    {
        const newItem = {
            what: osztaly.value,
            who1: mano1.value,
            shift1:mapMuszak(muszak1.value)
        }
        if(masodikmano.checked && mano2.value  && muszak2.value)
        {
            newItem.who2 = mano2.value
            newItem.shift2 = mapMuszak(muszak2.value)
        }
        arr.push(newItem)
        renderTBody()
        form.reset()
        initCheckbox(masodikmano)
    }
})

document.getElementById('jssection').classList.remove('hide');



