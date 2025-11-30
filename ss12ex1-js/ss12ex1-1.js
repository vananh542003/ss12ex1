let a =Number(prompt("nhap so a"))
let b =Number(prompt("nhap so b"))
if (b===0)
{alert("so 0 khong the chia duoc")}
else if ( a % b ===0)
 {
    alert(`${a} thi  chia het cho ${b} . ket qua = ${a / b}` )
 }
 else{
    alert(`${a} khong the chia het cho ${b}.
    so du = ${a%b}`)
 }
