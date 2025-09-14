function getDataFromAPI() {
    return new Promise((res, reject) =>{
        setTimeout(()=>{
            console.log("Lấy dữ liệu từ API1, tải dữ liệu thành công");
            res();
        }, 1000)
    })
}
function getDataFromAPI2() {
    return new Promise((res, reject) =>{
        setTimeout(()=>{
            console.log("Lấy dữ liệu từ API2, tải dữ liệu thành công");
            res();
        }, 1000)
    })
}
function getDataFromAPI3() {
    return new Promise((res, reject) =>{
        setTimeout(()=>{
            console.log("Lấy dữ liệu từ API3, tải dữ liệu thành công");
            res();
        }, 1000)
    })
}
function runAllTask() {
    getDataFromAPI()
    .then(() => getDataFromAPI2())
    .then(() => getDataFromAPI3())
    .then(() => console.log("Tất cả các tác vụ đã hoàn thành"))
    .catch((error) =>{
        console.log("Lỗi", error);
    })
}
runAllTask();