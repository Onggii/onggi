// 음식 메뉴 데이터 (장소별, 예산별 한 끼 추천용)
export const FOODS = [
  // 편의점
  { name: "삶은 계란", place: "편의점", price: 800, kcal: 78, protein: 6.3, note: "가장 저렴한 단백질원" },
  { name: "우유 200ml", place: "편의점", price: 1300, kcal: 124, protein: 6.0, note: "성장기 칼슘 보충" },
  { name: "참치마요 삼각김밥", place: "편의점", price: 1500, kcal: 250, protein: 7.0, note: "한 끼 대용" },
  { name: "소고기 육개장 사발면", place: "편의점", price: 1700, kcal: 500, protein: 14.0, note: "배가 고플 때" },
  { name: "요거트", place: "편의점", price: 1200, kcal: 90, protein: 3.5, note: "속이 불편할 때 부담 적음" },
  { name: "땅콩버터 베이글", place: "편의점", price: 2000, kcal: 320, protein: 10.0, note: "아침 대용" },
  { name: "두유 250ml", place: "편의점", price: 1500, kcal: 150, protein: 7.0, note: "우유 대신" },
  { name: "햄치즈 샌드위치", place: "편의점", price: 2800, kcal: 360, protein: 13.0, note: "제대로 된 한 끼" },
  { name: "견과류 봉지", place: "편의점", price: 1800, kcal: 200, protein: 6.0, note: "간식 대신 영양" },
  { name: "과일컵", place: "편의점", price: 1900, kcal: 80, protein: 1.0, note: "비타민 보충" },
  { name: "편의점 도시락(햄)", place: "편의점", price: 3800, kcal: 620, protein: 20.0, note: "딱 한 끼" },

  // 학교급식
  { name: "급식 기본식 (밥+국+반찬)", place: "학교급식", price: 0, kcal: 600, protein: 20.0, note: "가장 추천하는 한 끼" },
  { name: "급식 추가 우유", place: "학교급식", price: 0, kcal: 120, protein: 6.0, note: "급식과 함께" },
  { name: "방과후 간식(토스트)", place: "학교급식", price: 1000, kcal: 280, protein: 9.0, note: "아침 못 먹었을 때" },

  // 집
  { name: "공기밥 + 계란후라이", place: "집", price: 500, kcal: 350, protein: 10.0, note: "가장 빠른 한 끼" },
  { name: "라면", place: "집", price: 1200, kcal: 520, protein: 14.0, note: "집에 있는 재료" },
  { name: "김치찌개+밥", place: "집", price: 1500, kcal: 450, protein: 18.0, note: "영양 보충" },
  { name: "토스트(달걀+치즈)", place: "집", price: 1000, kcal: 330, protein: 12.0, note: "아침 만들기 좋음" },
  { name: "시리얼+우유", place: "집", price: 1300, kcal: 250, protein: 8.0, note: "설거지 거의 없음" },
  { name: "계란찜+밥", place: "집", price: 700, kcal: 300, protein: 14.0, note: "속이 불편할 때" },

  // 분식
  { name: "김밥 한 줄", place: "분식", price: 2500, kcal: 330, protein: 9.0, note: "국민 한 끼" },
  { name: "떡볶이(소)", place: "분식", price: 3000, kcal: 450, protein: 8.0, note: "반찬 필요" },
  { name: "라면+계란", place: "분식", price: 3500, kcal: 600, protein: 18.0, note: "가성비 한 끼" },
  { name: "순대국밥(소)", place: "분식", price: 4500, kcal: 550, protein: 22.0, note: "제대로 먹을 때" },
  { name: "비빔밥(소)", place: "분식", price: 5000, kcal: 600, protein: 18.0, note: "영양 균형 좋음" },
  { name: "땅콩빵/붕어빵", place: "분식", price: 1000, kcal: 200, protein: 4.0, note: "당장 배 채우기" },
  { name: "김치도시락", place: "분식", price: 4200, kcal: 650, protein: 22.0, note: "집밥 느낌" },
];

// 장소, 예산, 자가진단 결과(level/bmi)를 반영해 현실적인 한 끼 조합 3가지를 추천
export function recommendMeals({ place, budget, level, bmi }) {
  const foods = FOODS.filter((f) => (place === "전체" ? true : f.place === place) && f.price <= budget);
  if (foods.length === 0) return [];

  const combos = [];
  for (const f of foods) combos.push([f]);

  for (let i = 0; i < foods.length; i++) {
    for (let j = i + 1; j < foods.length; j++) {
      if (foods[i].price + foods[j].price <= budget) combos.push([foods[i], foods[j]]);
    }
  }

  if (budget >= 4000) {
    for (let i = 0; i < foods.length; i++) {
      for (let j = i + 1; j < foods.length; j++) {
        for (let k = j + 1; k < foods.length; k++) {
          if (foods[i].price + foods[j].price + foods[k].price <= budget) {
            combos.push([foods[i], foods[j], foods[k]]);
          }
        }
      }
    }
  }

  const scoreCombo = (combo) => {
    let protein = 0,
      kcal = 0,
      price = 0;
    for (const f of combo) {
      protein += f.protein;
      kcal += f.kcal;
      price += f.price;
    }
    let score = protein * 2;
    if (kcal >= 350 && kcal <= 700) score += 30;
    else if (kcal > 700) score -= (kcal - 700) * 0.05;
    else score -= (350 - kcal) * 0.1;

    if (level === "주의" || level === "도움필요") score += protein;
    if (bmi !== null && bmi < 18.5) score += (kcal - 450) * 0.05;
    return { score, protein, kcal, price };
  };

  const scored = combos.map((combo) => {
    const s = scoreCombo(combo);
    return { combo, ...s };
  });

  scored.sort((a, b) => b.score - a.score);

  const picked = [];
  const seen = new Set();
  for (const s of scored) {
    const key = s.combo.map((c) => c.name).sort().join("+");
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(s);
    if (picked.length >= 6) break;
  }

  // 예산 대비 가성비(영양/가격)로 재정렬 후 상위 3
  picked.sort((a, b) => b.protein / Math.max(b.price, 1) - a.protein / Math.max(a.price, 1));
  return picked.slice(0, 3).map((p) => ({
    items: p.combo.map((c) => ({
      name: c.name,
      price: c.price,
      kcal: c.kcal,
      protein: c.protein,
      place: c.place,
      note: c.note,
    })),
    totalPrice: p.price,
    totalKcal: Math.round(p.kcal),
    totalProtein: Math.round(p.protein * 10) / 10,
    budgetLeft: budget - p.price,
  }));
}
