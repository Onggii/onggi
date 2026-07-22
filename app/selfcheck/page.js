"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import { evaluate, LEVEL_META } from "@/lib/selfcheck";
import { api, useAuth } from "@/lib/client";
import { useRouter } from "next/navigation";

function YesNo({ label, name, val, set }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="chip-group">
        {["no", "yes"].map((v) => (
          <span
            key={v}
            className={"chip" + (val === v ? " active" : "")}
            onClick={() => set(name, v)}
          >
            {v === "yes" ? "있다" : "없다"}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SelfCheckPage() {
  const router = useRouter();
  const { user, ready } = useAuth();

  useEffect(() => {
    if (ready && !user) {
      router.push("/login?next=/selfcheck");
    }
  }, [ready, user]);

  const [form, setForm] = useState({
    age: "",
    gender: "여",
    height: "",
    weight: "",
    breakfast_count: "0",
    avg_meals: "1",
    under_one_meal_days: "0",
    skip_reason: "시간 없음",
    fatigue: "no",
    dizziness: "no",
    concentration: "no",
    weight_loss: "no",
    menstrual_irregular: "no",
    eating_guilt: "no",
    body_image_restrict: "no",
    purge: "no",
    exercise_anxiety: "no",
  });
  const [result, setResult] = useState(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    const payload = {
      ...form,
      age: Number(form.age) || null,
      height: Number(form.height) || null,
      weight: Number(form.weight) || null,
      breakfast_count: Number(form.breakfast_count),
      avg_meals: Number(form.avg_meals),
      under_one_meal_days: Number(form.under_one_meal_days),
    };
    const r = evaluate(payload);
    const meta = LEVEL_META[r.level];
    setResult({
      level: r.level,
      color: meta.color,
      message: meta.message,
      bmi: r.bmi,
      reasons: r.reasons,
    });

    try {
      await api("/selfcheck", { method: "POST", body: payload });
    } catch (e) {
      if (e.message.includes("로그인")) {
        router.push("/login?next=/selfcheck");
        return;
      }
    }
  };

  const numField = (label, name, placeholder = "") => (
    <div className="field">
      <label>{label}</label>
      <input
        type="number"
        value={form[name]}
        placeholder={placeholder}
        onChange={(e) => set(name, e.target.value)}
      />
    </div>
  );

  if (!ready) return null;
  if (!user) {
    return (
      <>
        <TopBar />
        <div className="container">
          <div className="card" style={{ textAlign: "center", marginTop: 24 }}>
            <h2>로그인이 필요해요</h2>
            <p className="muted">자가 점검은 로그인한 회원만 이용할 수 있어요.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 260, margin: "16px auto 0" }}>
              <a className="btn" href="/login?next=/selfcheck">
                로그인
              </a>
              <a className="btn ghost" href="/register">
                회원가입
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar />
      <div className="container">
        <h1>성장 에너지 자가 점검</h1>
        <p className="muted">입력하신 내용은 점수가 아니라 안정·관심·주의·도움필요 4단계로 안내돼요.</p>

        <div className="card">
          <h2>기본 정보</h2>
          <div className="row">
            {numField("나이", "age", "예: 16")}
            <div className="field">
              <label>성별</label>
              <select
                value={form.gender}
                onChange={(e) => {
                  const g = e.target.value;
                  set("gender", g);
                  if (g === "남") set("menstrual_irregular", "no");
                }}
              >
                <option value="여">여</option>
                <option value="남">남</option>
              </select>
            </div>
          </div>
          <div className="row">
            {numField("키(cm)", "height", "예: 160")}
            {numField("몸무게(kg)", "weight", "예: 48")}
          </div>
        </div>

        <div className="card">
          <h2>식사 습관 (최근 7일 기준)</h2>
          <div className="field">
            <label>아침을 먹은 횟수</label>
            <select value={form.breakfast_count} onChange={(e) => set("breakfast_count", e.target.value)}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>{n}회</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>하루 평균 식사 횟수</label>
            <select value={form.avg_meals} onChange={(e) => set("avg_meals", e.target.value)}>
              {["0.5", "1", "1.5", "2", "2.5", "3"].map((n) => (
                <option key={n} value={n}>{n}끼</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>하루 한 끼 이하로 먹은 날(최근 7일)</label>
            <select
              value={form.under_one_meal_days}
              onChange={(e) => set("under_one_meal_days", e.target.value)}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>{n}일</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>식사를 거르는 가장 큰 이유</label>
            <select value={form.skip_reason} onChange={(e) => set("skip_reason", e.target.value)}>
              {["입맛 없음", "시간 없음", "다이어트", "돈 부족", "스트레스", "속 불편함"].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="card">
          <h2>몸의 신호</h2>
          <YesNo label="최근 피로감을 자주 느끼는지" name="fatigue" val={form.fatigue} set={set} />
          <YesNo label="어지러움 또는 실신 느낌이 있는지" name="dizziness" val={form.dizziness} set={set} />
          <YesNo label="집중력이 떨어졌는지" name="concentration" val={form.concentration} set={set} />
          <div className="field">
            <label>최근 한 달 사이 체중이 줄었는지</label>
            <div className="chip-group">
              {[
                ["no", "변화 없음"],
                ["slight", "조금 줄었음"],
                ["yes", "줄었음"],
                ["severe", "급격히 줄었음"],
              ].map(([v, t]) => (
                <span
                  key={v}
                  className={"chip" + (form.weight_loss === v ? " active" : "")}
                  onClick={() => set("weight_loss", v)}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          {form.gender === "여" && (
            <YesNo
              label="생리 불순이 있는지"
              name="menstrual_irregular"
              val={form.menstrual_irregular}
              set={set}
            />
          )}
        </div>

        <div className="card">
          <h2>식사 심리</h2>
          <div className="field">
            <label>먹는 것에 죄책감이 드는지</label>
            <div className="chip-group">
              {[
                ["no", "없다"],
                ["yes", "있다"],
                ["severe", "매우 크다"],
              ].map(([v, t]) => (
                <span
                  key={v}
                  className={"chip" + (form.eating_guilt === v ? " active" : "")}
                  onClick={() => set("eating_guilt", v)}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <YesNo
            label="체형 때문에 일부러 식사를 줄인 적이 있는지"
            name="body_image_restrict"
            val={form.body_image_restrict}
            set={set}
          />
          <YesNo label="먹고 나서 토하려 한 적이 있는지" name="purge" val={form.purge} set={set} />
          <YesNo label="운동을 하지 않으면 불안한지" name="exercise_anxiety" val={form.exercise_anxiety} set={set} />
        </div>

        <button className="btn" onClick={submit}>
          점검 결과 보기
        </button>

        {result && (
          <div className="level-card" style={{ background: result.color }}>
            <div className="level-badge" style={{ background: "rgba(0,0,0,0.18)" }}>
              {result.level}
            </div>
            <p style={{ fontWeight: 700, marginTop: 8 }}>{result.message}</p>
            {result.bmi != null && (
              <p style={{ fontSize: 14 }}>계산된 BMI: {result.bmi.toFixed(1)}</p>
            )}
            <ul className="list-reset" style={{ fontSize: 14, marginTop: 6 }}>
              {result.reasons.map((r, i) => (
                <li key={i}>• {r}</li>
              ))}
            </ul>
            <div style={{ marginTop: 12 }}>
              <a className="btn ghost" style={{ background: "#fff" }} href="/recommend">
                이 결과로 한 끼 추천받기
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
