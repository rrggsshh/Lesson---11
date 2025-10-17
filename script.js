let box = document.getElementById('box')

let car = [
    {
        image:'https://tse2.mm.bing.net/th/id/OIF.BG5Ictfa6bpKhNlupCtIkA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        name: "Mersedes E63 S",
        description:"Mercedes-Benz E63 S — бул люкс жана спорттун эң күчтүү айкалышы. AMG версиясы абдан күчтүү двигатель менен келет, агрессивдүү дизайны, коопсуздук жана ыңгайлуулук системалары менен толук жабдылган.",
        price: 17000000,
        id: 1
    },
    {
        image:'https://th.bing.com/th/id/R.9c51248e9d1c87b8f0b0dca7e9a3369b?rik=OTPwkPAL181kcg&pid=ImgRaw&r=0',
        name: "RollsRoyse",
        description:"Rolls-Royce — бул жөн гана унаа эмес, статус, тазалык, жана персоналдык комфорттун чеги. Аны элиталар, дүйнөлүк лидерлер, белгилүү адамдар тандайт.",
        price: 20000000,
        id: 2
    },
    {
        image:'https://tse2.mm.bing.net/th/id/OIP.DT4u9vsOIgdnc5-XMnssEwHaFj?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        name: "BMW M5cs",
        description:"BMW M5 CS — бул M5тин эң чокусундагы версиясы. Ал эми “CS” деген Competition Sport дегенди билдирет. Бул унаа күнүмдүк жүрүүгө да, трекке да ылайыктуу. Ар бир деталь максималдуу спорт жана комфорт үчүн иштелип чыккан.",
        price: 20200000,
        id: 3,
        
    },
]
box.innerHTML = car.map((car) => {
    return `
    <img src=${car.image}>
    <h1>машина: ${car.name}</h1>
    <p>цена: ${car.price}</p>
    <p>маалымат:${car.description}</p>
    `
}).join("")