let kt = Number(prompt('nhap diem kiem tra'))
let gk = Number(prompt('nhap diem giua ki'))
let ck = Number(prompt(' nhap diem cuoi ki'))

let tb = ( kt + gk + ck)/3
tb=tb.toFixed(2)
let xeploai =''
if (tb>=9)
{xeploai='xuat xac baby'}
else if ( tb>=8)
{
    xeploai='gioi qua be eiii'
}
else if ( tb>=7)
{
    xeploai='kha.'
}
else if (tb>=5)
{
    xeploai=' trung binh'
}
else{
    xeploai='yeu. cham hoc di em eiii'
}

alert(` 
    diem tb:${tb}
    xep loai ${xeploai}
    `)