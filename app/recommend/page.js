"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import { recommendMeals } from "@/lib/foods";
import { evaluate, LEVEL_META } from "@/lib/selfcheck";
import { api } from "@/lib/client";

const PLACES = ["전체", "편의점", "집", "분식"];

export default function RecommendPage() {
  const [place, setPlace] = useState("편의점");
  const [budget, setBudget] = useState("5000");
  const [useMyCheck, setUseMyCheck] = useState(true);
  const [myCheck, setMyCheck] = useState(null);
  const [meals, setMeals] = useState(null);
  const [meta, setMeta] = useState(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    api("/selfcheck")
      .then((d) => {
        if (d.checks && d.checks.length > 0) setMyCheck(d.checks[0]);
      })
      .catch(() => {});
  }, []);

  const submit = () => {
    const selfcheck = useMyCheck && myCheck ? myCheck : null;
    let level = "관심";
    let bmi = null;
    if (selfcheck) {
      const r = evaluate(selfcheck);
      level = r.level;
      bmi = r.bmi;
    }
    const m = recommendMeals({ place, budget: Number(budget), level, bmi });
    const metaInfo = LEVEL_META[level];
    setMeta({ color: metaInfo.color, level, message: metaInfo.message });
    setMeals(m);
    setNote(
      m.length === 0
        ? "예산 안에서 추천 가능한 메뉴가 없어요. 예산을 조금 높이거나 '전체'로 바꿔보세요."
        : ""
    );
  };

  return (
    <>
      <TopBar />
      <div className="container">
        <h1>지금 가능한 한 끼</h1>
        <p className="muted">장소와 예산을 고르면, 영양을 최대한 챙길 수 있는 조합 3가지를 제안해요.</p>

        <div className="card">
          <div className="field">
            <label>장소</label>
            <div className="chip-group">
              {PLACES.map((p) => (
                <span
                  key={p}
                  className={"chip" + (place === p ? " active" : "")}
                  onClick={() => setPlace(p)}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="field">
            <label>예산 (원)</label>
            <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
            <div className="chip-group" style={{ marginTop: 8 }}>
              {["2000", "3500", "5000", "7000", "10000"].map((b) => (
                <span
                  key={b}
                  className={"chip" + (budget === b ? " active" : "")}
                  onClick={() => setBudget(b)}
                >
                  {Number(b).toLocaleString()}원
                </span>
              ))}
            </div>
          </div>

          {myCheck && (
            <div className="field">
              <label>내 자가점검 결과 반영</label>
              <div className="chip-group">
                <span
                  className={"chip" + (useMyCheck ? " active" : "")}
                  onClick={() => setUseMyCheck(true)}
                >
                  반영함 ({myCheck.level})
                </span>
                <span
                  className={"chip" + (!useMyCheck ? " active" : "")}
                  onClick={() => setUseMyCheck(false)}
                >
                  반영 안 함
                </span>
              </div>
            </div>
          )}

          <button className="btn" onClick={submit}>
            현실적인 한 끼 추천받기
          </button>
        </div>

        {meta && (
          <div className="level-card" style={{ background: meta.color }}>
            <span className="level-badge" style={{ background: "rgba(0,0,0,0.18)" }}>
              {meta.level} 단계 반영
            </span>
            <p style={{ marginTop: 6, fontSize: 14 }}>{meta.message}</p>
          </div>
        )}

        {meals &&
          meals.map((m, i) => (
            <div className="meal" key={i}>
              <h2 style={{ margin: 0 }}>추천 {i + 1}</h2>
              <div className="items">
                {m.items.map((it, j) => (
                  <div className="item" key={j}>
                    <span>
                      {it.name} <span className="muted">({it.place})</span>
                    </span>
                    <span>{it.price.toLocaleString()}원</span>
                  </div>
                ))}
              </div>
              <div className="totals">
                <span>합계 {m.totalPrice.toLocaleString()}원</span>
                <span>잔여 {m.budgetLeft.toLocaleString()}원</span>
                <span>{m.totalKcal} kcal</span>
                <span>단백질 {m.totalProtein}g</span>
              </div>
              {m.items.some((it) => it.note) && (
                <p className="muted" style={{ marginTop: 6 }}>
                  💡 {m.items.map((it) => it.note).filter(Boolean).join(" / ")}
                </p>
              )}
            </div>
          ))}

        {note && <p className="muted">{note}</p>}
      </div>
    </>
  );
}
