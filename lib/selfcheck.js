// 성장 에너지 자가 점검 판정 로직 (클라이언트용)
// 입력값을 받아 4단계(안정/관심/주의/도움필요) 중 하나를 결정한다.
// 우선순위: 도움필요 > 주의 > 관심 > 안정

export function calcBmi(height, weight) {
  if (!height || !weight) return null;
  const h = height / 100;
  return weight / (h * h);
}

export function evaluate(input) {
  const {
    age,
    gender,
    height,
    weight,
    breakfast_count = 0,
    avg_meals = 0,
    under_one_meal_days = 0,
    skip_reason = "",
    fatigue = "no",
    dizziness = "no",
    concentration = "no",
    weight_loss = "no",
    menstrual_irregular = "no",
    eating_guilt = "no",
    body_image_restrict = "no",
    purge = "no",
    exercise_anxiety = "no",
  } = input;

  const bmi = calcBmi(height, weight);
  const underweight = bmi !== null && bmi < 18.5;

  // ---- 도움필요 (위험신호 1개만 있어도) ----
  if (
    weight_loss === "severe" ||
    under_one_meal_days >= 4 ||
    (fatigue === "severe" && dizziness === "yes") ||
    purge === "yes" ||
    eating_guilt === "severe" ||
    exercise_anxiety === "yes" ||
    (underweight && (menstrual_irregular === "yes" || dizziness === "yes")) ||
    skip_reason === "돈 부족" ||
    (body_image_restrict === "yes" && skip_reason === "다이어트")
  ) {
    return { level: "도움필요", bmi, reasons: buildHelpReasons(input, { bmi, underweight }) };
  }

  // ---- 주의 ----
  if (
    underweight ||
    breakfast_count <= 1 ||
    avg_meals < 2 ||
    under_one_meal_days >= 2 ||
    (fatigue === "yes" && (dizziness === "yes" || concentration === "yes")) ||
    body_image_restrict === "yes" ||
    menstrual_irregular === "yes" ||
    weight_loss === "yes"
  ) {
    return { level: "주의", bmi, reasons: buildCautionReasons(input, { bmi, underweight }) };
  }

  // ---- 관심 ----
  if (
    (breakfast_count >= 2 && breakfast_count <= 4) ||
    (avg_meals >= 2 && avg_meals < 3) ||
    under_one_meal_days === 1 ||
    fatigue === "yes" ||
    dizziness === "yes" ||
    concentration === "yes" ||
    weight_loss === "slight" ||
    skip_reason === "다이어트"
  ) {
    return { level: "관심", bmi, reasons: buildInterestReasons(input, { bmi, underweight }) };
  }

  // ---- 안정 ----
  return { level: "안정", bmi, reasons: ["식사 리듬이 비교적 안정적이에요."] };
}

function buildHelpReasons(input, { bmi, underweight }) {
  const r = [];
  if (input.weight_loss === "severe") r.push("최근 한 달 사이 체중이 급격히 줄었어요.");
  if (input.under_one_meal_days >= 4) r.push("하루 한 끼 이하로 먹은 날이 최근 7일 중 4일 이상이에요.");
  if (input.purge === "yes") r.push("먹고 나서 토하려 한 적이 있어요.");
  if (input.eating_guilt === "severe") r.push("먹는 것에 대한 죄책감이나 두려움이 커요.");
  if (input.exercise_anxiety === "yes") r.push("운동을 하지 않으면 불안해서 과도하게 운동해요.");
  if (underweight && (input.menstrual_irregular === "yes" || input.dizziness === "yes"))
    r.push("저체중 의심과 함께 어지러움 또는 생리 불순이 있어요.");
  if (input.skip_reason === "돈 부족") r.push("식사를 못 하는 이유가 경제적 어려움이에요.");
  if (input.body_image_restrict === "yes" && input.skip_reason === "다이어트")
    r.push("체형 때문에 일부러 굶는 행동이 반복돼요.");
  if (r.length === 0) r.push("혼자 관리하기 어려운 신호가 있어요.");
  return r;
}

function buildCautionReasons(input, { bmi, underweight }) {
  const r = [];
  if (underweight) r.push(`BMI가 ${bmi ? bmi.toFixed(1) : "?"}로 저체중 범위로 의심돼요.`);
  if (input.breakfast_count <= 1) r.push("최근 7일 중 아침을 0~1회만 먹었어요.");
  if (input.avg_meals < 2) r.push("하루 평균 식사 횟수가 2회 미만이에요.");
  if (input.under_one_meal_days >= 2) r.push("최근 7일 중 하루 한 끼 이하로 먹은 날이 2일 이상이에요.");
  if (input.fatigue === "yes" && (input.dizziness === "yes" || input.concentration === "yes"))
    r.push("피로감, 어지러움, 집중력 저하가 함께 있어요.");
  if (input.body_image_restrict === "yes") r.push("체형 때문에 식사를 줄인 적이 있어요.");
  if (input.menstrual_irregular === "yes") r.push("생리 불순이 있어요.");
  if (input.weight_loss === "yes") r.push("최근 한 달 사이 체중이 줄었어요.");
  return r;
}

function buildInterestReasons(input, { bmi, underweight }) {
  const r = [];
  if (input.breakfast_count >= 2 && input.breakfast_count <= 4)
    r.push("최근 7일 중 아침을 2~4회만 먹었어요.");
  if (input.avg_meals >= 2 && input.avg_meals < 3) r.push("하루 식사량이 들쭉날쭉해요.");
  if (input.under_one_meal_days === 1) r.push("최근 7일 중 하루 한 끼 이하로 먹은 날이 있었어요.");
  if (input.fatigue === "yes") r.push("가끔 피로감을 느껴요.");
  if (input.dizziness === "yes") r.push("가끔 어지러움이 있어요.");
  if (input.concentration === "yes") r.push("집중력이 떨어질 때가 있어요.");
  if (input.weight_loss === "slight") r.push("최근 체중이 조금 줄었다고 느껴요.");
  if (input.skip_reason === "다이어트") r.push("다이어트 압박감이 있어요.");
  return r;
}

export const LEVEL_META = {
  안정: {
    color: "#2e9e5b",
    message:
      "지금은 식사 리듬이 비교적 안정적이에요. 현재 습관을 유지하면서 성장 에너지를 꾸준히 채워보세요.",
  },
  관심: {
    color: "#e0a800",
    message:
      "식사를 거르거나 피로를 느끼는 날이 조금 있어요. 작은 한 끼부터 챙기며 식사 리듬을 회복해보세요.",
  },
  주의: {
    color: "#e8590c",
    message:
      "끼니 부족이나 몸의 신호가 반복되고 있어요. 몸이 필요한 에너지를 충분히 받지 못하고 있을 수 있어요.",
  },
  도움필요: {
    color: "#d6336c",
    message:
      "혼자 해결하기 어려운 신호가 보여요. 의지가 부족해서가 아니라 도움을 받아야 할 수 있는 몸의 신호예요. 보건실, 보호자, 상담기관과 함께 확인해보는 것을 권장해요.",
  },
};
