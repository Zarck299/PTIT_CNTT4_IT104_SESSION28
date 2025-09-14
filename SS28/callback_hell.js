function getDataFromAPI(callback) {
    setTimeout(()=>{
        console.log("Lấy data API1 thành công");
        
        callback();
    }, 1000)
}
function getDataFromAPI2(callback) {
    setTimeout(()=>{
        console.log("Lấy data API2 thành công");
        callback();
    }, 1000)
}
function getDataFromAPI3() {
    setTimeout(()=>{
        console.log("Lấy data API3 thành công");
        console.log("Tất cả API được lấy dữ liệu thành công")
    }, 1000)
}
function runAllTask() {
    getDataFromAPI(()=>{
        getDataFromAPI2(() => {
            getDataFromAPI3();
        })
    })
}
runAllTask();