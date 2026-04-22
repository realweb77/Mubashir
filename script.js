const roastBtn = document.getElementById('roastBtn');
const roastText = document.getElementById('roastText');
const card = document.getElementById('card');

const roasts = [
    "Iska mun dekh kar lagta hai ke isne bachpan me shampoo piya tha.",
    "Ye wo larka hai jo 2 minute ke kaam me 2 ghantay lagata hai.",
    "Physics ke law is par apply nahi hotay, kyunke ye dunya se bahar hai.",
    "Dost nahi, pura dukh ka darya hai ye.",
    "Iska dmagh itna fresh hai ke kabhi use hi nahi hua.",
    "Shakal se shareef, lekin harkaton se bilkul ultra pro max nalaik."
];

roastBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * roasts.length);
    roastText.innerText = roasts[randomIndex];
    
    card.style.borderColor = '#ff4757';
    setTimeout(() => {
        card.style.borderColor = '#30363d';
    }, 500);
});

document.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});