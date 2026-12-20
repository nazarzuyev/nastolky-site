const versionName = getElementsByClassName(versionName);
const gameplayVideo = getElementsByClassName(gameplayVideo);
const downloadButton = getElementsByClassName(downloadButton);
const versionDescription = getElementsByClassName(versionDescription);

fetch('versions.json')
  .then(response => response.json())
  .then(data => {
    const versions = data.versions; // або просто data, якщо в JSON одразу масив [...]
    const latest = versions[versions.length - 1]; // найвищий (останній) об'єкт

    const name = latest.name;
    const video = latest.video;
    const downloadUrl = latest.downloadUrl;
    const description = latest.description;

    // Підставляємо отримані значення у потрібні елементи (наприклад, всередині #currentVersion)
    document.querySelector('#currentVersion .versionName').textContent = name;
    document.querySelector('#currentVersion .gameplayVideo').src = `assets/${video}`;
    document.querySelector('#currentVersion .downloadButton').href = downloadUrl;
    document.querySelector('#currentVersion .versionDescription').textContent = description;
  });