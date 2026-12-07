function makeSign(params, key) {
    const data = Object.keys(params)
        .map(k => {
            let v = params[k];
            if (k === "timestamp") {
                v = parseInt(String(v).slice(0, -1));
            }

            return `${k}=${v}`;
        })
        .sort()
        .join("&");

    return CryptoJS.HmacSHA1(data, key).toString();
}

// params = {
//     type: "1",
//     studentId: "C1C2FD2186A066ABE8E7E974E47ECCE9",
//     parentCourseId: "15975",
//     courseGuid: "6D9CB7DE-5E8A-C30B-D5E8-734BC96A35C1",
//     studySecond: "617",
//     totalSecond: "1339",
//     chapterId: "15976",
//     nextChapterId: "42774",
//     fromClassGuid: "",
//     studentCourseId: "119799999",
//     timestamp: Math.floor(Date.now() / 1000)
// }
//params.sign = makeSign(params, key);

const originalFetch = window.fetch;

window.fetch = async function(input, init = {}) {
    let url = typeof input === "string" ? input : input.url;
    if (url.includes("sync-time")) {
        const u = new URL(url, location.origin);

        var params = {}
        // search sources to find "new MtsWebApiControll("
        var key = "HCA4e2ck!NN^PcgM"

        params = Object.fromEntries(u.searchParams.entries());
        console.log("params:", params);

        var totalSecond = Number(params.totalSecond);
        var ts = 10;
        var step = 60;

        const timer = setInterval(async () => {
            if (ts >= totalSecond) {
                clearInterval(timer);
                console.log("学习完成");
                return;
            }

            try {
                params.studySecond = String(ts);
                params.timestamp   = Math.floor(Date.now() / 1000);
                delete params.sign;
                params.sign = makeSign(params, key);

                console.log("params: ", params);

                var synctime_url = new URL("https://api-amac.ataschool.cn//sync-time");
                Object.entries(params).forEach(([k, v]) => {
                    synctime_url.searchParams.set(k, v);
                });

                const res = await fetch(synctime_url, {
                    headers: {
                        "accept": "*/*",
                        "accept-language": "en-US,en;q=0.9",
                        "content-type": "application/json; charset=utf-8",
                        "lang": "zh-CN",
                    },
                    referrer: "https://peixun.amac.org.cn/",
                    body: null,
                    method: "GET",
                    mode: "cors",
                    credentials: "omit"
                });
                console.log(await res.json());
                console.log(`已学习 ${ts}/${totalSecond} (s)`);
                ts += step;

            } catch (e) {
                console.error(e);
            }            
        }, 30000);

        window.fetch = originalFetch;
    }
    
    return originalFetch.call(this, input, init);
};





