const gradients=[
    {name:"بنفسجي ازرق", tag:["ازق","بنفسجي"], css: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"},
    {name: "وردي احمر", tags:["احمر","وردي"], css: "linear gradient(135deg, #f093fb 0%, #f5576c 100%)"},
    {name: "سماوي ازرق", tags:["ازرق","سماوي"], css: "linear gradient(135deg, #4facfe 0%, #00f2fe 100%"},
    {name: "اخضر نعناعي", tags:["اخضر"], css:"linear gradient(135deg, #43e97b 0%, #38f9d7 100%)"},
    {name: "برتقالي وردي", tags:["وردي","برتقالي"], css:"linear gradient(135deg, #fa709a 0%, #fee140 100%"},
    {name:"ازرق كحلي", tags:["كحلي","ازق"], css: "lineargradient(135deg, #30cfd0 0%, #330867 100%"}
]

const grid = document.getElementById('wallpaper-grid');
const searchInput = document.getElementById('search');
const randomBtn = document.getElementById('random-btn');
const themeToggle = document.getElementById('theme-toggle');
const downLoadCountEl = document.getElementById('download-count');
const modal = document.getElementById('code-modal');
const cssCodeEl = document.getElementById('css-code');
const copyBtn = document.getElementById('copy-btn');
const closeModal = document.getElementById('close-modal');

let downLoadCount = localStorage.getItem('downloadCount') || 0;
downLoadCountEl.textContent = downLoadCount;

function renderGradient(data){
    grid.innerHTML = '';
    data.forEach((grad, index) => {
        const card = document.createElement('div')
        card.className = 'card';
        card.innerHTML =`
        <div class "gradient-box" style = "background: ${grad.css}"><div>
        <div class ="card-actions">
        <button class = "download" data-css = "${grad.css}" data-name = "wallpaper-${index}.png">تحميل</button>
        <button class = "code-btn" data-css = "${grad.css}">css كود</button>
        </div>
        ;`
        grid.appendChild(data);
    });
        AnimateCards();
    
}
       function AnimateCards(){
        gsap.to(".card",{
             opacity: 1,
             y: 0,
             duration: 0.5,
             stagger: .1,
             ease: "power2.out"
        })
       }
       function downloadGradient(css, filename){
        const convas = document.createElement('convas');
        const ctx = convas.getContext('2d');
        convas.width = 1080; convas.height = 1920;

        const colors = css.match(/#[a-f-9]{6}/gi);
        if(colors && colors.length >= 2){
            const gradient = ctx.createLinearGradient(0, 0, convas.width, convas.height);
            gradient.addColorStop(0, colors[0]);
            gradient.addColorStop(1, colors[1]);
            ctx.fillStyle = gradient;
        } else{ctx.fillStyle = '#000'}

        ctx.fillRect(0, 0, convas.width, convas.height);

        const link = document.createElement('a');
        link.download = filename;
        link.href = convas.toDataURL('image/png');
        link.click();

        downLoadCount++;
        localStorage.setItem('download-btn', downLoadCount);
        downLoadCountEl.textContent = downLoadCount;
       }
       grid.addEventListener('click', e => {
        if(e.target.classList.contains('download-btn')){
            downloadGradient(e.target.dataset.css, e.target.dataset.name);
        }
        if(e.target.classList.contains('code-btn')){
            cssCodeEl.textContent = `background: ${e.target.dataset.css};`;
            modal.classList.remove('hidden');
        }
       })
       searchInput.addEventListener('input',() => {
        const term = rearchInput.value.toLowerCase();
        const filtered = gradients.filter(g =>
            g.tags.some(tag => tag.includes(term)) || g.name.includes(term)
        )
            renderGradients(filtered);
    })
            randomBtn.addEventListener('click', () => {
                const randomGrad = {
                    name: "عشوائي",
                    tags: [],
                    css: `linear-gradient(${Math.random()*360}deg, #${Math.floor(Math.random()*16777215).toString(16)},
                    #${Math.floor(Math.random()*16777215).toString(16)})`
                }
                gradients.unshift(randomGrad);
                renderGradients(gradients);
            });
            themeToggle.addEventListener('click', () => {
               const body = document.body;
               const isDark = body.dataset.theme === 'dark';
               body.dataset.theme = isDark? 'light' : 'dark';
               themeToggle.textContent = isDark? '☀' : '🌙';
               localStorage.setItem('theme', body.dataset.theme);
            });

            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(cssCodeEl.textContent);
                copyBtn.textContent = '✔ تم النسخ';
                setTimeout(() => copyBtn.textContent = '1500,نسخ الكود');

            })
            closeModal.addEventListener('click', () => modal.classList.add('hidden'));

            const saveTheme = localStorage.getItem('theme') || 'dark';
            document.body.dataset.theme = saveTheme;
            themeToggle.textContent = saveTheme === 'dark'? '🌙' : '🌞';
            renderGradients(gradients);

       