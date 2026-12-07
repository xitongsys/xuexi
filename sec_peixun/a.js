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

// new MtsWebApiControll(

key = "HCA4e2ck!NN^PcgM"

params = {
    type: 1,
    studentId: "C1C2FD2186A066ABE8E7E974E47ECCE9",
    parentCourseId: "15975",
    courseGuid: "6D9CB7DE-5E8A-C30B-D5E8-734BC96A35C1",
    studySecond: "617",
    totalSecond: "1339",
    chapterId: "15976",
    nextChapterId: "42774",
    fromClassGuid: "",
    studentCourseId: 119799999,
    timestamp: Math.floor(Date.now() / 1000)
}
params.sign = makeSign(params, key);

s = "type=1&studentId=FE3F8FE7481FD6D5040FE3A4964DD4F6&parentCourseId=36427&courseGuid=656F0DBF-9392-657E-ED7F-EEFC486781FB&studySecond=193&totalSecond=779&chapterId=36428&nextChapterId=36430&fromClassGuid=&studentCourseId=119803535&timestamp=1796620360&sign=5a09bc2761f60d2c9ada9937b9edc0121c3ca944";
params = Object.fromEntries(new URLSearchParams(s));
params.studySecond = "700";
params.timestamp = Math.floor(Date.now() / 1000);
delete params['sign'];
params.sign = makeSign(params, key);


const url = new URL("https://api-amac.ataschool.cn//sync-time");
Object.entries(params).forEach(([k, v]) => {
    url.searchParams.set(k, v);
});


const res = await fetch(url, {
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







const res2 = fetch("https://api-amac.ataschool.cn//callback-course", {
  headers: {
    "accept": "*/*",
    "accept-language": "en-US,en;q=0.9",
    "content-type": "application/json; charset=utf-8",
    "lang": "zh-CN",
  },
  referrer: "https://peixun.amac.org.cn/",
  body: JSON.stringify(params),
  method: "POST",
  mode: "cors",
  credentials: "omit"
});
console.log(await res2.json());




{
    "type": "1",
    "studentId": "C1C2FD2186A066ABE8E7E974E47ECCE9",
    "parentCourseId": "15975",
    "courseGuid": "6D9CB7DE-5E8A-C30B-D5E8-734BC96A35C1",
    "studySecond": "160",
    "totalSecond": "1339",
    "chapterId": "15976",
    "nextChapterId": "42774",
    "fromClassGuid": "",
    "studentCourseId": "119799999",
    "timestamp": 1796617977,
    "sign": "e8c403c9b68f9bdea6c3422605e96a9e5e3da49b"
}

{
    "type": "1",
    "studentId": "C1C2FD2186A066ABE8E7E974E47ECCE9",
    "parentCourseId": "15975",
    "courseGuid": "6D9CB7DE-5E8A-C30B-D5E8-734BC96A35C1",
    "studySecond": "1000",
    "totalSecond": "1339",
    "chapterId": "15976",
    "nextChapterId": "42774",
    "fromClassGuid": "",
    "studentCourseId": "119799999",
    "timestamp": 1796618033,
    "sign": "5dbb593d9d8144ddb447f4d85a71d771603b4d40"
}