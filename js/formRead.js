import { data } from './dataManager.js';
const domList = document.getElementById('urlList');

function createUrlElement(urlData) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    const faviconUrl = getFavicon(urlData.url);
    const img = document.createElement('img');
    img.src = faviconUrl;
    img.alt = "Favicon";
    img.width = 16;
    img.height = 16;
    a.href = urlData.url;
    a.textContent = urlData.nom;
    a.target = "_blank";
    li.appendChild(img);
    li.appendChild(a);
    return li;
}

function createFolderElement(folderData) {
    const ul = document.createElement('ul');
    ul.innerHTML = `<h3>${folderData.folderName}</h3>`;
    folderData.urls.forEach(url => {
        const urlElement = createUrlElement(url);
        ul.appendChild(urlElement);
    });
    return ul;
}

function getFavicon(url) {
  try {
    const domain = new URL(url).hostname; // extrait le domaine
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`; 
  } catch (e) {
    console.error("URL invalide :", e);
    return `https://www.google.com/s2/favicons?domain=pardefaut&sz=64`;
  }
}

function render() {
    domList.innerHTML = '';
    data.folders.forEach(folder => {
        const folderElement = createFolderElement(folder);
        domList.appendChild(folderElement);
    });
}

render();