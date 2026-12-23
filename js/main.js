const versionButtonsBlock = document.querySelector('.versionButtonsBlock');
const versionBlock = document.querySelector('.versionBlock');
const versionButtonsOpener = document.querySelector('.versionButtonsOpener');

const mediaQuery = window.matchMedia('(orientation: portrait)');


fetch('versions.json')
  .then(response => response.json())
  .then(data => {
    const latest = data[0];

    document.querySelector('#currentVersion .versionName').innerHTML = latest.title;
    document.querySelector('#currentVersion .gameplayVideo').src = latest.video;
    document.querySelector('#currentVersion .versionDescription').innerHTML = latest.description;

    const downloadBtn = document.querySelector('#currentVersion .downloadButton');
    downloadBtn.onclick = () => {
      window.open(latest.downloadUrl, '_blank', 'noopener,noreferrer');
    };
  });


fetch('versions.json')
  .then(response => response.json())
  .then(data => {
    const latest = data[0];

    document.querySelector('.versionBlock .versionName').innerHTML = latest.title;
    document.querySelector('.versionBlock .gameplayVideo').src = latest.video;
    document.querySelector('.versionBlock .versionDescription').innerHTML = latest.description;

    const downloadBtn = document.querySelector('.versionBlock .downloadButton');
    downloadBtn.onclick = () => {
      window.open(latest.downloadUrl, '_blank', 'noopener,noreferrer');
    };


    for (let i = 0; i < data.length; i++) {
      versionButtonsBlock.insertAdjacentHTML(
        'beforeend',
        `<p class="versionButton rubik-mono-one-regular">${data[i].title}</p>`
      );

      var versionButton = versionButtonsBlock.lastElementChild;
      versionButton.addEventListener('click', function () {
        document.querySelector('.versionBlock .versionName').innerHTML = data[i].title;
        document.querySelector('.versionBlock .gameplayVideo').src = data[i].video;
        document.querySelector('.versionBlock .versionDescription').innerHTML = data[i].description;

        const downloadBtn = document.querySelector('.versionBlock .downloadButton');
        downloadBtn.onclick = () => {
          window.open(data[i].downloadUrl, '_blank', 'noopener,noreferrer');
        }

        if (mediaQuery.matches) {
          versionButtonsBlock.style.display = 'none'
        }
      })

    }

  });

versionButtonsOpener.addEventListener('click', VersionButtonsOpenClose);

function VersionButtonsOpenClose() {
  if (versionButtonsBlock.style.display != 'none') {
    versionButtonsBlock.style.display = 'none';
  }
  else {
    versionButtonsBlock.style.display = 'block';
  }
}