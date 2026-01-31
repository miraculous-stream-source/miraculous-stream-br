let currentMedia = null;

// Navegação Mirage
function changePage(url) {
    const audio = document.getElementById('mirage-audio');
    if(audio) audio.play().catch(() => {});
    document.body.style.opacity = '0';
    setTimeout(() => { window.location.href = url; }, 600);
}

// Player
function playMediaFromData(cat, idx) {
    currentMedia = DB_MIRACULOUS[cat][idx];
    document.getElementById('video-player-container').style.display = 'block';
    switchLanguage('PT');
    window.scrollTo({top: 0, behavior: 'smooth'});
}

function switchLanguage(lang) {
    const iframe = document.getElementById('youtube-player');
    if(iframe) iframe.src = (lang === 'PT') ? currentMedia.linkPT : currentMedia.linkEN;
}

// --- LÓGICA DE PERSISTÊNCIA (Substitui o IP) ---

function saveHistory(temp, idx) {
    let history = JSON.parse(localStorage.getItem('miraculous_history') || "[]");
    const item = { temp, idx, capa: DB_MIRACULOUS[`temporada${temp}`][idx].capa };
    // Evita duplicados
    history = history.filter(h => h.temp !== temp || h.idx !== idx);
    history.unshift(item);
    localStorage.setItem('miraculous_history', JSON.stringify(history.slice(0, 5)));
}

function toggleMyList(temp, idx) {
    let list = JSON.parse(localStorage.getItem('miraculous_list') || "[]");
    const item = { temp, idx, capa: DB_MIRACULOUS[`temporada${temp}`][idx].capa };
    const exists = list.some(l => l.temp === temp && l.idx === idx);
    
    if(exists) {
        list = list.filter(l => l.temp !== temp || l.idx !== idx);
        alert("Removido da Minha Lista");
    } else {
        list.push(item);
        alert("Adicionado à Minha Lista!");
    }
    localStorage.setItem('miraculous_list', JSON.stringify(list));
}

// Renderização na Home (Index)
if (document.getElementById('seasons-list')) {
    // 1. Temporadas
    const list = document.getElementById('seasons-list');
    for(let i=1; i<=5; i++) {
        const d = document.createElement('div');
        d.className = 'card';
        d.innerHTML = `<img src="https://via.placeholder.com/200x300/740A03/fff?text=T${i}">`;
        d.onclick = () => changePage(`temporada.html?t=${i}`);
        list.appendChild(d);
    }

    // 2. Histórico
    const histData = JSON.parse(localStorage.getItem('miraculous_history') || "[]");
    if(histData.length > 0) {
        document.getElementById('row-continue').classList.add('active');
        histData.forEach(h => {
            const d = document.createElement('div');
            d.className = 'card';
            d.innerHTML = `<img src="${h.capa}">`;
            d.onclick = () => changePage(`temporada.html?t=${h.temp}`);
            document.getElementById('continue-list').appendChild(d);
        });
    }

    // 3. Minha Lista
    const myListData = JSON.parse(localStorage.getItem('miraculous_list') || "[]");
    if(myListData.length > 0) {
        document.getElementById('row-mylist').classList.add('active');
        myListData.forEach(m => {
            const d = document.createElement('div');
            d.className = 'card';
            d.innerHTML = `<img src="${m.capa}">`;
            d.onclick = () => changePage(`temporada.html?t=${m.temp}`);
            document.getElementById('my-list').appendChild(d);
        });
    }
}