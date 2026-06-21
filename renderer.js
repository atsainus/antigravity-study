// 안암 대표 맛집 데이터셋 (CORS 정책 방지 및 무오류 구동을 위해 직접 임베드)
const RESTAURANT_DATA = [
  {
    "id": 1,
    "name": "고른햇살",
    "category": "분식",
    "location": "참살이길",
    "keywords": ["가벼운", "짠", "고소한"],
    "bestMenu": "참치김밥, 라볶이, 토종순대",
    "description": "참치김밥계의 전설! 넘칠 듯 가득 찬 참치와 마요네즈의 고소함, 그리고 가성비 최고의 푸짐함.",
    "rating": 4.8,
    "mapUrl": "https://map.naver.com/v5/search/안암%20고른햇살"
  },
  {
    "id": 2,
    "name": "영철버거",
    "category": "패스트푸드",
    "location": "참살이길",
    "keywords": ["가벼운", "기름진", "짠"],
    "bestMenu": "스트리트버거, 치즈스트리트",
    "description": "고려대 학생들이 사랑해 온 전통의 수제 슬라이스 돈육 버거. 가벼운 한 끼로 제격!",
    "rating": 4.5,
    "mapUrl": "https://map.naver.com/v5/search/안암%20영철버거"
  },
  {
    "id": 3,
    "name": "용초수",
    "category": "중식",
    "location": "참살이길",
    "keywords": ["매운", "기름진", "신", "짠"],
    "bestMenu": "꿔바로우, 호남볶음밥",
    "description": "새콤한 꿔바로우와 매콤짭짤한 호남볶음밥의 조화. 중국 향신료 맛을 제대로 즐길 수 있는 안암 대표 맛집.",
    "rating": 4.7,
    "mapUrl": "https://map.naver.com/v5/search/안암%20용초수"
  },
  {
    "id": 4,
    "name": "특별식당",
    "category": "일식",
    "location": "법대후문",
    "keywords": ["짠", "고소한", "건강한"],
    "bestMenu": "오야코동, 규동",
    "description": "법후 학생들의 단골 덮밥집. 정갈하고 든든하게 요리된 일본식 덮밥을 맛볼 수 있는 곳.",
    "rating": 4.7,
    "mapUrl": "https://map.naver.com/v5/search/안암%20특별식당"
  },
  {
    "id": 5,
    "name": "어흥식당",
    "category": "양식/스테이크",
    "location": "참살이길",
    "keywords": ["기름진", "고소한", "짠"],
    "bestMenu": "함박스테이크, 부채살 스테이크",
    "description": "가성비 넘치는 구성으로 육즙이 살아있는 함박스테이크를 돌판 위에 구워 먹는 곳.",
    "rating": 4.6,
    "mapUrl": "https://map.naver.com/v5/search/안암%20어흥식당"
  },
  {
    "id": 6,
    "name": "샐러디 안암점",
    "category": "샐러드",
    "location": "안암역",
    "keywords": ["건강한", "가벼운"],
    "bestMenu": "칠리베이컨 웜볼, 탄단지 샐러디",
    "description": "다이어트와 건강 관리를 하는 안암인들의 성지. 웜볼 하나로 든든하고 가볍게 해결!",
    "rating": 4.4,
    "mapUrl": "https://map.naver.com/v5/search/샐러디%20안암점"
  },
  {
    "id": 7,
    "name": "백소정 안암점",
    "category": "일식",
    "location": "참살이길",
    "keywords": ["기름진", "고소한", "짠"],
    "bestMenu": "마제소바, 돈카츠",
    "description": "바삭하고 두툼한 돈카츠와 감칠맛 폭발하는 마제소바. 세트 메뉴 구성이 아주 훌륭합니다.",
    "rating": 4.5,
    "mapUrl": "https://map.naver.com/v5/search/백소정%20안암점"
  },
  {
    "id": 8,
    "name": "가야식당",
    "category": "한식",
    "location": "법대후문",
    "keywords": ["매운", "짠", "건강한"],
    "bestMenu": "순두부찌개, 제육볶음",
    "description": "엄마가 차려준 집밥이 그리울 때 찾는 곳. 밑반찬도 맛있고 찌개가 일품입니다.",
    "rating": 4.6,
    "mapUrl": "https://map.naver.com/v5/search/안암%20가야식당"
  },
  {
    "id": 9,
    "name": "동병상련",
    "category": "한식",
    "location": "이공대후문",
    "keywords": ["건강한", "가벼운", "짠"],
    "bestMenu": "비빔밥, 순두부찌개",
    "description": "자극적이지 않고 건강한 이공계 후문의 숨은 보석 같은 한식 밥집.",
    "rating": 4.5,
    "mapUrl": "https://map.naver.com/v5/search/안암%20동병상련"
  },
  {
    "id": 10,
    "name": "무등산",
    "category": "한식/고기",
    "location": "이공대후문",
    "keywords": ["기름진", "짠", "매운"],
    "bestMenu": "제육볶음, 삼겹살구이",
    "description": "고기와 매콤한 양념이 당길 때 찾는 이공계 대표 고기 밥집. 밥 한 그릇 뚝딱 가능!",
    "rating": 4.5,
    "mapUrl": "https://map.naver.com/v5/search/안암%20무등산"
  },
  {
    "id": 11,
    "name": "춘자",
    "category": "한식/주점",
    "location": "참살이길",
    "keywords": ["매운", "짠", "기름진"],
    "bestMenu": "부대찌개, 제육볶음",
    "description": "저렴한 가격에 매콤짭조름한 찌개와 고기로 밥 두 그릇 비울 수 있는 대학가 정석 밥집.",
    "rating": 4.3,
    "mapUrl": "https://map.naver.com/v5/search/안암%20춘자"
  },
  {
    "id": 12,
    "name": "언니네 비빔국수",
    "category": "분식/국수",
    "location": "정문",
    "keywords": ["매운", "달달한", "신", "짠"],
    "bestMenu": "비빔국수, 멸치국수",
    "description": "입맛을 돋우는 새콤달콤 매콤한 양념의 비빔국수와 중독적인 만두 조화.",
    "rating": 4.6,
    "mapUrl": "https://map.naver.com/v5/search/안암%20언니네비빔국수"
  },
  {
    "id": 13,
    "name": "미소국수",
    "category": "분식/국수",
    "location": "정문",
    "keywords": ["고소한", "짠", "건강한"],
    "bestMenu": "고기국수, 비빔국수",
    "description": "진하고 깊은 국물 맛에 부드러운 고기가 얹어 나오는 제주도식 고기국수 맛집.",
    "rating": 4.7,
    "mapUrl": "https://map.naver.com/v5/search/안암%20미소국수"
  },
  {
    "id": 14,
    "name": "형제집",
    "category": "한식/고기",
    "location": "참살이길",
    "keywords": ["기름진", "매운", "짠"],
    "bestMenu": "연탄제육볶음, 불고기",
    "description": "불향 가득 품은 매운 제육볶음이 돋보이는 가성비 최강 밥집.",
    "rating": 4.5,
    "mapUrl": "https://map.naver.com/v5/search/안암%20형제집"
  },
  {
    "id": 15,
    "name": "희락반점",
    "category": "중식",
    "location": "안암역",
    "keywords": ["기름진", "짠", "매운"],
    "bestMenu": "유니짜장, 짬뽕, 탕수육",
    "description": "안암역 사거리 골목의 숨은 노포. 자극적이지 않으면서 깔끔하고 든든한 정통 중화요리.",
    "rating": 4.4,
    "mapUrl": "https://map.naver.com/v5/search/안암%20희락반점"
  },
  {
    "id": 16,
    "name": "더베리베리",
    "category": "디저트",
    "location": "법대후문",
    "keywords": ["달달한", "건강한", "가벼운"],
    "bestMenu": "그릭요거트, 딸기요거트",
    "description": "꾸덕함의 극치인 그릭요거트와 다양한 제철 과일 토핑. 달콤하고 신선한 건강식 디저트.",
    "rating": 4.8,
    "mapUrl": "https://map.naver.com/v5/search/안암%20더베리베리"
  },
  {
    "id": 17,
    "name": "스시토로",
    "category": "일식",
    "location": "참살이길",
    "keywords": ["가벼운", "고소한", "건강한"],
    "bestMenu": "모둠초밥, 연어초밥",
    "description": "두툼하고 신선한 횟감이 입에서 살살 녹는, 안암 참살이길의 가성비 1등 초밥집.",
    "rating": 4.7,
    "mapUrl": "https://map.naver.com/v5/search/안암%20스시토로"
  },
  {
    "id": 18,
    "name": "미뇽",
    "category": "디저트/카페",
    "location": "참살이길",
    "keywords": ["달달한", "가벼운"],
    "bestMenu": "에그타르트, 과일타르트",
    "description": "바삭하고 달콤함이 가득한 프랑스식 전통 수제 타르트 전문점. 디저트 매니아 추천.",
    "rating": 4.6,
    "mapUrl": "https://map.naver.com/v5/search/안암%20미뇽"
  }
];

// 상태 관리
let selectedLocation = '전체';
let selectedKeywords = [];
let filteredRestaurants = [...RESTAURANT_DATA];
let isSpinning = false;

// DOM 요소 참조
const restaurantsGrid = document.getElementById('restaurants-grid');
const matchCountSpan = document.getElementById('match-count');
const locationFilters = document.getElementById('location-filters');
const keywordFilters = document.getElementById('keyword-filters');
const resetBtn = document.getElementById('reset-filters');

// 룰렛 관련 DOM
const rouletteModal = document.getElementById('roulette-modal');
const rouletteTrigger = document.getElementById('roulette-trigger');
const modalClose = document.getElementById('modal-close');
const spinBtn = document.getElementById('spin-btn');
const rouletteWheel = document.getElementById('roulette-wheel');
const rouletteStatus = document.getElementById('roulette-status');
const rouletteResultCard = document.getElementById('roulette-result-card');

// 초기 렌더링
window.addEventListener('DOMContentLoaded', () => {
  renderRestaurants();
  setupFilterEventListeners();
  setupRouletteEventListeners();
});

// 맛집 카드 생성 및 렌더링
function renderRestaurants() {
  restaurantsGrid.innerHTML = '';
  
  // 필터링 적용
  applyFilters();

  if (filteredRestaurants.length === 0) {
    restaurantsGrid.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-icon">😢</span>
        <p>선택하신 조건에 맞는 안암 맛집이 없습니다.</p>
        <p style="font-size: 13px; color: var(--text-muted);">필터 조건을 조정하시거나 초기화 해보세요.</p>
      </div>
    `;
    matchCountSpan.textContent = '0';
    return;
  }

  matchCountSpan.textContent = filteredRestaurants.length;

  filteredRestaurants.forEach(restaurant => {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    
    // 별점 채우기
    const starHTML = '★ ' + restaurant.rating.toFixed(1);
    
    // 키워드 태그
    const keywordTags = restaurant.keywords
      .map(k => `<span class="card-tag">#${k}</span>`)
      .join('');

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <h3>${restaurant.name}</h3>
          <span class="card-category">${restaurant.category}</span>
        </div>
        <div class="card-rating">${starHTML}</div>
      </div>
      
      <p class="card-desc">${restaurant.description}</p>
      
      <div class="card-menu">
        <span class="card-menu-label">대표 메뉴</span>
        <span class="card-menu-items">${restaurant.bestMenu}</span>
      </div>

      <div class="card-tags">
        <span class="card-tag tag-location">📍 ${restaurant.location}</span>
        ${keywordTags}
      </div>

      <div class="card-footer">
        <button class="btn btn-map" data-url="${restaurant.mapUrl}">지도에서 길찾기</button>
      </div>
    `;

    // 지도 보기 클릭 이벤트
    card.querySelector('.btn-map').addEventListener('click', (e) => {
      e.stopPropagation();
      const url = e.target.getAttribute('data-url');
      if (window.electronAPI) {
        window.electronAPI.openExternal(url);
      } else {
        window.open(url, '_blank');
      }
    });

    restaurantsGrid.appendChild(card);
  });
}

// 필터링 로직 구현 (AND / OR 복합 매칭)
function applyFilters() {
  filteredRestaurants = RESTAURANT_DATA.filter(restaurant => {
    // 1. 위치 필터링
    if (selectedLocation !== '전체' && restaurant.location !== selectedLocation) {
      return false;
    }
    return true;
  });

  // 2. 키워드 필터링 (다중 필터 적용)
  if (selectedKeywords.length > 0) {
    // 1단계: AND 필터 - 선택된 키워드를 '모두' 포함하는 맛집
    let andMatched = filteredRestaurants.filter(restaurant => 
      selectedKeywords.every(kw => restaurant.keywords.includes(kw))
    );

    if (andMatched.length > 0) {
      filteredRestaurants = andMatched;
    } else {
      // 2단계: OR 필터 (만약 만족하는 AND 조건이 없다면 완화하여 매칭률이 높은 순서로 정렬해서 제공)
      // 선택된 키워드가 1개 이상 겹치는지 체크
      let orMatched = filteredRestaurants.filter(restaurant => 
        selectedKeywords.some(kw => restaurant.keywords.includes(kw))
      );

      // 겹치는 키워드 개수가 많은 순으로 정렬
      orMatched.sort((a, b) => {
        const countA = a.keywords.filter(kw => selectedKeywords.includes(kw)).length;
        const borderB = b.keywords.filter(kw => selectedKeywords.includes(kw)).length;
        return borderB - countA;
      });

      filteredRestaurants = orMatched;
    }
  }
}

// 필터 버튼 리스너 등록
function setupFilterEventListeners() {
  // 위치 필터 클릭
  locationFilters.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;

    // 활성화 스타일 이동
    locationFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    selectedLocation = e.target.getAttribute('data-location');
    renderRestaurants();
  });

  // 키워드 칩 다중 선택
  keywordFilters.addEventListener('click', (e) => {
    if (!e.target.classList.contains('chip')) return;

    const keyword = e.target.getAttribute('data-keyword');
    
    if (selectedKeywords.includes(keyword)) {
      selectedKeywords = selectedKeywords.filter(k => k !== keyword);
      e.target.classList.remove('active');
    } else {
      selectedKeywords.push(keyword);
      e.target.classList.add('active');
    }

    renderRestaurants();
  });

  // 초기화 버튼 클릭
  resetBtn.addEventListener('click', () => {
    selectedLocation = '전체';
    selectedKeywords = [];

    locationFilters.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-location') === '전체') {
        btn.classList.add('active');
      }
    });

    keywordFilters.querySelectorAll('.chip').forEach(chip => {
      chip.classList.remove('active');
    });

    renderRestaurants();
  });
}

// 룰렛 이벤트 핸들러
function setupRouletteEventListeners() {
  // 모달 열기
  rouletteTrigger.addEventListener('click', () => {
    rouletteModal.classList.add('show');
    resetRouletteUI();
  });

  // 모달 닫기
  modalClose.addEventListener('click', () => {
    if (isSpinning) return; // 돌고 있을 때는 닫지 못함
    rouletteModal.classList.remove('show');
  });

  // 모달 영역 바깥 클릭 시 닫기
  rouletteModal.addEventListener('click', (e) => {
    if (isSpinning) return;
    if (e.target === rouletteModal) {
      rouletteModal.classList.remove('show');
    }
  });

  // 룰렛 스핀 버튼 클릭
  spinBtn.addEventListener('click', () => {
    if (isSpinning) return;
    
    // 현재 필터링된 맛집 리스트 가져오기 (만약 매칭 맛집이 없으면 전체 데이터 기반으로 추천)
    const targetPool = filteredRestaurants.length > 0 ? filteredRestaurants : RESTAURANT_DATA;
    
    runRouletteAnimation(targetPool);
  });
}

// 룰렛 UI 초기화
function resetRouletteUI() {
  rouletteWheel.style.transform = 'rotate(0deg)';
  rouletteWheel.innerHTML = '<div class="roulette-placeholder">?</div>';
  rouletteStatus.textContent = '아래 버튼을 눌러 점심을 결정하세요!';
  rouletteResultCard.innerHTML = '';
  rouletteResultCard.classList.add('hide');
  spinBtn.disabled = false;
  spinBtn.textContent = '룰렛 돌리기!';
}

// 룰렛 롤링 애니메이션
function runRouletteAnimation(pool) {
  isSpinning = true;
  spinBtn.disabled = true;
  spinBtn.textContent = '선택 중...';
  rouletteStatus.textContent = '안암 맛집 엄선 중...';
  rouletteResultCard.classList.add('hide');

  // 룰렛 휠에 텍스트 롤러 효과 생성
  rouletteWheel.innerHTML = '<div class="roulette-text-spin"></div>';
  const textSpinner = rouletteWheel.querySelector('.roulette-text-spin');

  // 무작위 롤링 텍스트를 연출하기 위한 타이머
  let rollCount = 0;
  const rollInterval = setInterval(() => {
    const tempIndex = Math.floor(Math.random() * pool.length);
    textSpinner.textContent = pool[tempIndex].name;
    rollCount++;
  }, 100);

  // 무작위 회전 각도 계산 (최소 5바퀴 이상 돌도록)
  const spins = 5 + Math.floor(Math.random() * 5);
  const degrees = spins * 360 + Math.floor(Math.random() * 360);
  rouletteWheel.style.transform = `rotate(${degrees}deg)`;

  // 2.5초 뒤 롤링 멈추고 최종 결과 출력
  setTimeout(() => {
    clearInterval(rollInterval);
    
    // 최종 당첨 맛집 선정
    const winner = pool[Math.floor(Math.random() * pool.length)];
    
    // 결과 텍스트 고정 및 디자인
    rouletteWheel.innerHTML = `
      <div style="font-size: 20px; font-weight: 900; color: #fff; padding: 10px; text-shadow: 0 0 10px var(--primary-glow);">
        ${winner.name}
      </div>
    `;
    
    rouletteStatus.innerHTML = `🎉 축하합니다! 오늘의 선택은 <strong style="color:#fff; text-decoration: underline;">${winner.name}</strong> 입니다!`;
    
    // 결과 카드 노출
    renderWinnerCard(winner);

    isSpinning = false;
    spinBtn.disabled = false;
    spinBtn.textContent = '다시 돌리기!';
  }, 2500);
}

// 당첨된 맛집 결과 카드 렌더링
function renderWinnerCard(winner) {
  rouletteResultCard.innerHTML = '';
  rouletteResultCard.classList.remove('hide');

  const card = document.createElement('div');
  card.className = 'restaurant-card';
  card.style.margin = '0 auto';
  card.style.maxWidth = '400px';
  card.style.textAlign = 'left';
  card.style.border = '2px solid var(--primary-color)';
  card.style.boxShadow = '0 8px 30px var(--primary-glow)';

  const keywordTags = winner.keywords
    .map(k => `<span class="card-tag">#${k}</span>`)
    .join('');

  card.innerHTML = `
    <div class="card-header">
      <div class="card-title">
        <h3>${winner.name}</h3>
        <span class="card-category">${winner.category}</span>
      </div>
      <div class="card-rating">★ ${winner.rating.toFixed(1)}</div>
    </div>
    
    <p class="card-desc">${winner.description}</p>
    
    <div class="card-menu">
      <span class="card-menu-label">추천 대표 메뉴</span>
      <span class="card-menu-items">${winner.bestMenu}</span>
    </div>

    <div class="card-tags">
      <span class="card-tag tag-location">📍 ${winner.location}</span>
      ${keywordTags}
    </div>

    <div class="card-footer">
      <button class="btn btn-map" id="winner-map-btn" data-url="${winner.mapUrl}">이 식당으로 길찾기</button>
    </div>
  `;

  // 지도 연결
  card.querySelector('#winner-map-btn').addEventListener('click', () => {
    if (window.electronAPI) {
      window.electronAPI.openExternal(winner.mapUrl);
    } else {
      window.open(winner.mapUrl, '_blank');
    }
  });

  rouletteResultCard.appendChild(card);
}
