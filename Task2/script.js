let ay=prompt("Ayi daxil edin:");
switch(ay){
    case "Iyun":
    case "Iyul":
    case "Avqust":
        alert("Yay ayıdır.");
        break;
    case "Sentyabr":
    case "Oktyabr":
    case "Noyabr":
        alert("Payız ayıdır.");
        break;
    case "Dekabr":
    case "Yanvar":
    case "Fevral":
        alert("Qış ayıdır.");
        break;
    case "Mart":
    case "Aprel":
    case "May":
        alert("Yaz ayıdır.");
        break;
    default:
        alert("Düzgün ay adı daxil edin.");
}