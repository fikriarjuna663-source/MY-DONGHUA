const API_URL =
"https://api.jikan.moe/v4";

const animeGrid =
document.getElementById("animeGrid");

const trendingSlider =
document.getElementById("trendingSlider");

const top10List =
document.getElementById("top10List");

const animeModal =
document.getElementById("animeModal");

const toast =
document.getElementById("toast");

/* START */

document.addEventListener(
  "DOMContentLoaded",
  ()=>{

    fetchTopAnime();

    setupSearch();

    setupFloating();

    setTimeout(()=>{

      document.getElementById(
        "pageLoader"
      ).style.display = "none";

    },1500);

  }
);

/* FETCH */

async function fetchTopAnime(){

  animeGrid.innerHTML =
  `<div class="loading">Loading...</div>`;

  try{

    const response =
    await fetch(`${API_URL}/top/anime`);

    const result =
    await response.json();

    const data =
    result.data;

    renderHero(data[0]);

    renderTrending(
      data.slice(0,10)
    );

    renderGrid(data);

    renderTop10(
      data.slice(0,10)
    );

  }catch(err){

    animeGrid.innerHTML =
    `<p class="loading">Error</p>`;

  }
}

/* HERO */

function renderHero(anime){

  const hero =
  document.getElementById(
    "heroBanner"
  );

  hero.style.background =
  `url('${anime.images.jpg.large_image_url}')`;

  document.getElementById(
    "bannerTitle"
  ).innerText =
  anime.title;

  document.getElementById(
    "bannerDesc"
  ).innerText =
  anime.synopsis
  ? anime.synopsis.substring(0,180)+"..."
  : "No description";

  document.getElementById(
    "watchHeroBtn"
  ).onclick = ()=>{

    openModal(anime.mal_id);

  };
}

/* TRENDING */

function renderTrending(list){

  trendingSlider.innerHTML =
  list.map((anime,index)=>`

    <div
      class="trending-card"
      onclick="openModal(${anime.mal_id})"
    >

      <img
        src="${anime.images.jpg.large_image_url}"
      >

      <div class="trending-overlay">

        <h3>
          #${index+1}
          ${anime.title}
        </h3>

      </div>

    </div>

  `).join("");
}

/* GRID */

function renderGrid(list){

  animeGrid.innerHTML =
  list.map(anime=>`

    <div
      class="anime-card"
      onclick="openModal(${anime.mal_id})"
    >

      <img
        src="${anime.images.jpg.large_image_url}"
      >

      <div class="live-badge">
        HD
      </div>

      <div class="card-info">

        <h3>
          ${anime.title}
        </h3>

        <span>
          ⭐ ${anime.score || "N/A"}
        </span>

      </div>

    </div>

  `).join("");
}

/* TOP 10 */

function renderTop10(list){

  top10List.innerHTML =
  list.map((anime,index)=>`

    <div
      class="top10-item"
      onclick="openModal(${anime.mal_id})"
    >

      <div class="rank-number">
        ${index+1}
      </div>

      <div class="top10-thumb">

        <img
          src="${anime.images.jpg.large_image_url}"
        >

      </div>

      <div>

        <h3>${anime.title}</h3>

        <p>
          ⭐ ${anime.score}
        </p>

      </div>

    </div>

  `).join("");
}

/* MODAL */

async function openModal(id){

  animeModal.classList.add(
    "active"
  );

  try{

    const response =
    await fetch(
      `${API_URL}/anime/${id}/full`
    );

    const result =
    await response.json();

    const anime =
    result.data;

    document.getElementById(
      "modalImage"
    ).src =
    anime.images.jpg.large_image_url;

    document.getElementById(
      "modalTitle"
    ).innerText =
    anime.title;

    document.getElementById(
      "modalScore"
    ).innerText =
    `⭐ ${anime.score}`;

    document.getElementById(
      "modalYear"
    ).innerText =
    anime.year || "Unknown";

    document.getElementById(
      "modalSynopsis"
    ).innerText =
    anime.synopsis;

    const video =
    document.getElementById(
      "animeVideo"
    );

    if(anime.trailer?.embed_url){

      video.src =
      anime.trailer.embed_url
      + "?autoplay=1";

    }else{

      video.src =
      "https://www.youtube.com/embed/dQw4w9WgXcQ";
    }

    fetchEpisodes(id);

  }catch(err){

    console.log(err);

  }
}

/* CLOSE */

function closeModal(){

  animeModal.classList.remove(
    "active"
  );

  document.getElementById(
    "animeVideo"
  ).src = "";
}

/* EPISODE */

async function fetchEpisodes(id){

  const episodeList =
  document.getElementById(
    "episodeList"
  );

  episodeList.innerHTML =
  `<p>Loading...</p>`;

  try{

    const response =
    await fetch(
      `${API_URL}/anime/${id}/episodes`
    );

    const result =
    await response.json();

    const episodes =
    result.data;

    episodeList.innerHTML =
    episodes.slice(0,24).map(ep=>`

      <button class="ep-item">
        EP ${ep.mal_id}
      </button>

    `).join("");

  }catch(err){

    episodeList.innerHTML =
    `<p>Error loading</p>`;
  }
}

/* SEARCH */

function setupSearch(){

  const search =
  document.getElementById(
    "searchInput"
  );

  search.addEventListener(
    "input",
    async()=>{

      const query =
      search.value.trim();

      if(!query){

        fetchTopAnime();
        return;
      }

      try{

        const response =
        await fetch(
          `${API_URL}/anime?q=${query}`
        );

        const result =
        await response.json();

        renderGrid(result.data);

      }catch(err){

        console.log(err);

      }

    }
  );
}

/* FLOAT */

function setupFloating(){

  document.getElementById(
    "floatingSearch"
  ).onclick = ()=>{

    window.scrollTo({
      top:0,
      behavior:"smooth"
    });

    document.getElementById(
      "searchInput"
    ).focus();

  };
}

/* TOAST */

document.getElementById(
  "favoriteHeroBtn"
).onclick = ()=>{

  toast.style.display = "block";

  setTimeout(()=>{

    toast.style.display = "none";

  },2000);

};

/* ESC CLOSE */

document.addEventListener(
  "keydown",
  e=>{

    if(e.key === "Escape"){

      closeModal();

    }

  }
);