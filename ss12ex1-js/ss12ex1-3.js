let so = Number(prompt("Nhập một số bất kỳ:"));

if (so > 0) {
    alert(`${so} là số lớn hơn 0 (dương)`);
} else if (so < 0) {
    alert(`${so} là số nhỏ hơn 0 (âm)`);
} else {
    alert("Bạn nhập số 0 đó");
}