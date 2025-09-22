const data = JSON.parse(localStorage.getItem("data")) || {
    folders: [{
        folderName: "Favoris",
        urls: []
    }]
};

export { data };
