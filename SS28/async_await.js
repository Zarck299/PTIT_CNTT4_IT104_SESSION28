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
async function runAllTask() {
    try {
        await getDataFromAPI();
        await getDataFromAPI2();
        await getDataFromAPI3();
    } catch (error) {
        console.log("error", error);
    }
}
runAllTask();