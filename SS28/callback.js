function askPhoneNumber() {
    let phoneNumber;
    console.log("Anh gọi cho duy xin sdt của nhung");
    log("Duy đợi mình tí mình xin số");
    setTimeout(() => {
        console.log("Tìm thấy số rồi");
        phoneNumber= 12345;
        useCallback(phoneNumber);
    }, 3000);
    console.log(`Anh gọi cho nhung theo số: ${phoneNumber}`);    
}
function processPhoneNumber(sdt) {
    console.log(`Anh gọi cho nhung theo số ${sdt}`);
    
}
askPhoneNumber(processPhoneNumber)