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

const jstabla = document.createElement('table')
const div = document.createElement('div')
document.body.appendChild(div)
div.id = 'jssection'
div.classList.add('hide')
const jsform = document.createElement('form')
jsform.id = 'jsform'
div.appendChild(jstabla)
const tbody = renderTBody(jstabla)
tbody.id = 'jstbody'
div.appendChild(jsform)

for(const f of fields)
{
    createField(field, jsform)
}
const submit = document.createElement('button');
jsform.appendChild(submit)
submit.innerText = 'Hozzáadás'
submit.type = 'submit'
const headerList = ['Osztály','Manó','Műszak']
generateHeader(jstabla,headerList)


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
 * @param {HTMLTableElement} table 
 * @returns {HTMLTableElement}
 */
function renderTBody(table)
{
    const tbody = document.createElement('tbody')
    table.appendChild(tbody)
    for(const a of arr)
    {
        const tr = document.createElement('tr')
        tbody.appendChild(tr)
        const td1 = createCellElement(tr,a.what)
        createCellElement(tr,a.who1)
        createCellElement(tr,a.shift1)
        if(a.who1 != undefined &&  a.shift2 != undefined)
        {
            const tr1 = document.createElement('tr')
            tbody.append(tr1)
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
        label.htmlfor = field.id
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

            const optionList = Muszak_options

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


jsform.addEventListener('submit',function(e){
    e.preventDefault()

    
})




