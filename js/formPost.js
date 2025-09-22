import { data } from './dataManager.js';
const urlForm = document.getElementById('urlForm');
const folderForm = document.getElementById('folderForm');




function findFolderByName(name) {
    return data.folders.find(folder => folder.folderName === name);
}
function updateLocalStorage() {
    localStorage.setItem('data', JSON.stringify(data));
}

urlForm.addEventListener('submit', function (event) {
    const formData = {
        nom: urlForm.nom.value,
        url: urlForm.url.value
    };
    const folderName = urlForm.file.value;
    const folder = findFolderByName(folderName);
    if (folder) {
        folder.urls.push(formData);
        updateLocalStorage();
    } else {
        alert(`Folder with name ${folderName} not found.`);
    }
})

folderForm.addEventListener('submit', function (event) {
    const formData = {
        folderName: folderForm.folderName.value
    };
    if (findFolderByName(formData.folderName)) {
        alert(`Folder with name ${formData.folderName} already exists.`);
        return;
    }
    data.folders.push({ folderName: formData.folderName, urls: [] });
    updateLocalStorage();
})