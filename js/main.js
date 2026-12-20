fetch('versions.json')
  .then(response => response.json())
  .then(data => {
    const latest = data[data.length - 1];

    document.querySelector('#currentVersion .versionName').textContent = latest.title;
    document.querySelector('#currentVersion .gameplayVideo').src = latest.video;
    document.querySelector('#currentVersion .versionDescription').textContent = latest.description;

    const downloadBtn = document.querySelector('#currentVersion .downloadButton');
    downloadBtn.onclick = () => {
      window.open(latest.downloadUrl, '_blank', 'noopener,noreferrer');
    };
  });