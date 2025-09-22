import { data } from './dataManager.js';
const domList = document.getElementById('urlList');

function createUrlElement(urlData) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = urlData.url;
    a.textContent = urlData.nom;
    a.target = "_blank";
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

function render() {
    domList.innerHTML = '';
    data.folders.forEach(folder => {
        const folderElement = createFolderElement(folder);
        domList.appendChild(folderElement);
    });
}

render();