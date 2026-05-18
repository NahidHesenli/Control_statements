let qiymet = +prompt("Qiymet daxil edin");
qiymet >= 100
  ? alert(
      `Təbriklər siz 100 manatdan çox xərclədiyiniz üçün 20% endirim qazandınız Endirimli qiymət ${qiymet-qiymet*0.2}`,
    )
  : alert(
      `Təəssüf ki, 100 manatdan az xərclədiyiniz üçün endirim qazana bilmədiniz.`,
    );
